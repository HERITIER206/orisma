#!/usr/bin/env bash
# Publie le site ORISMA sur le VPS, ou réaligne la copie locale sur le serveur.
#
#   outils/deployer.sh                      → publie toutes les cibles de site/
#   outils/deployer.sh fentes portail       → publie seulement ces cibles
#   outils/deployer.sh --docker             → publie aussi docker/ (compose + nginx), puis recharge nginx
#   outils/deployer.sh --simuler [...]      → montre ce qui changerait, sans rien envoyer
#   outils/deployer.sh --recuperer          → sens inverse : copie le serveur dans site/ et docker/
#
# L'adresse du serveur vient de la variable ORISMA_VPS (ex. root@203.0.113.10),
# lue dans .env à la racine du dépôt si elle n'est pas déjà dans l'environnement.
set -euo pipefail

RACINE="$(cd "$(dirname "$0")/.." && pwd)"
DISTANT_SITE=/var/www/orisma.online
DISTANT_DOCKER=/docker/orisma-site
CIBLES_CONNUES="portail fentes malnutrition kangourou drepanocytose ophtalmo"

rouge() { printf '\033[31m%s\033[0m\n' "$*" >&2; }
vert()  { printf '\033[32m%s\033[0m\n' "$*"; }
titre() { printf '\n\033[1m%s\033[0m\n' "$*"; }

# bash 3.2 (macOS) : pas de tableau associatif, d'où cette fonction
url_de() {
  case "$1" in
    portail) echo https://orisma.online/ ;;
    *)       echo "https://$1.orisma.online/" ;;
  esac
}

# --- options -----------------------------------------------------------------
SIMULER=0; DOCKER=0; RECUPERER=0; CIBLES=""
for arg in "$@"; do
  case "$arg" in
    --simuler|-n) SIMULER=1 ;;
    --docker)     DOCKER=1 ;;
    --recuperer)  RECUPERER=1 ;;
    -h|--help)    sed -n '2,12p' "$0"; exit 0 ;;
    -*)           rouge "Option inconnue : $arg"; exit 2 ;;
    *)            CIBLES="$CIBLES $arg" ;;
  esac
done
[ -n "$CIBLES" ] || CIBLES="$CIBLES_CONNUES"

for c in $CIBLES; do
  case " $CIBLES_CONNUES " in
    *" $c "*) ;;
    *) rouge "Cible inconnue : $c (attendu : $CIBLES_CONNUES)"; exit 2 ;;
  esac
  [ -d "$RACINE/site/$c" ] || [ $RECUPERER -eq 1 ] || { rouge "Dossier absent : site/$c"; exit 2; }
done

# --- serveur -----------------------------------------------------------------
if [ -z "${ORISMA_VPS:-}" ] && [ -f "$RACINE/.env" ]; then
  # shellcheck disable=SC1091
  set -a; . "$RACINE/.env"; set +a
fi
[ -n "${ORISMA_VPS:-}" ] || { rouge "ORISMA_VPS non défini. Copiez .env.exemple en .env et renseignez l'adresse du serveur."; exit 2; }

SSH=(ssh -o BatchMode=yes -o ConnectTimeout=10)
"${SSH[@]}" "$ORISMA_VPS" true 2>/dev/null || { rouge "Connexion SSH impossible vers $ORISMA_VPS"; exit 1; }

# -rlptDz : comme -a mais sans propriétaire/groupe (le serveur les remet à www-data ensuite).
# Les dossiers *.precedent et nginx.avant-masquage sont des sauvegardes faites côté serveur : on ne les touche pas.
RSYNC=(rsync -rlptDz --itemize-changes --exclude .DS_Store --exclude '*.precedent' --exclude nginx.avant-masquage -e "${SSH[*]}")
[ $SIMULER -eq 1 ] && RSYNC+=(--dry-run) && titre "Mode simulation : rien ne sera transféré."

# sync [options rsync...] SOURCE DESTINATION : affiche les changements, s'arrête si rsync échoue
sync() {
  local sortie
  if sortie=$("${RSYNC[@]}" "$@"); then
    if [ -n "$sortie" ]; then printf '%s\n' "$sortie"; else echo "(déjà à jour)"; fi
  else
    rouge "Échec de rsync (code $?)"; exit 1
  fi
}

# --- récupération : serveur → local ------------------------------------------
if [ $RECUPERER -eq 1 ]; then
  for c in $CIBLES; do
    titre "$ORISMA_VPS:$DISTANT_SITE/$c → site/$c"
    mkdir -p "$RACINE/site/$c"
    sync --delete "$ORISMA_VPS:$DISTANT_SITE/$c/" "$RACINE/site/$c/"
  done
  titre "$ORISMA_VPS:$DISTANT_DOCKER → docker/"
  sync --delete "$ORISMA_VPS:$DISTANT_DOCKER/" "$RACINE/docker/"
  if git -C "$RACINE" rev-parse --is-inside-work-tree >/dev/null 2>&1; then
    titre "État git"; git -C "$RACINE" status --short -- site docker | head -40
  fi
  exit 0
fi

# --- publication : local → serveur -------------------------------------------
if git -C "$RACINE" rev-parse --is-inside-work-tree >/dev/null 2>&1 \
   && [ -n "$(git -C "$RACINE" status --porcelain -- site docker)" ]; then
  rouge "Attention : site/ ou docker/ contient des changements non commités."
fi

for c in $CIBLES; do
  titre "site/$c → $ORISMA_VPS:$DISTANT_SITE/$c"
  sync --delete "$RACINE/site/$c/" "$ORISMA_VPS:$DISTANT_SITE/$c/"
done
[ $SIMULER -eq 0 ] && "${SSH[@]}" "$ORISMA_VPS" "chown -R www-data:www-data $DISTANT_SITE"

if [ $DOCKER -eq 1 ]; then
  titre "docker/ → $ORISMA_VPS:$DISTANT_DOCKER"
  # sans --delete : le serveur peut garder des sauvegardes à côté de la config
  sync "$RACINE/docker/" "$ORISMA_VPS:$DISTANT_DOCKER/"
  if [ $SIMULER -eq 0 ]; then
    titre "Vérification et rechargement de nginx"
    "${SSH[@]}" "$ORISMA_VPS" "cd $DISTANT_DOCKER && docker compose up -d --quiet-pull 2>&1 | tail -2; docker exec orisma-site nginx -t && docker exec orisma-site nginx -s reload"
  fi
fi

# --- vérification en ligne ---------------------------------------------------
[ $SIMULER -eq 1 ] && exit 0
titre "Vérification"
echec=0
for c in $CIBLES; do
  u=$(url_de "$c")
  code=$(curl -s -o /dev/null -m 15 -w '%{http_code}' "$u")
  case "$code" in
    200)     vert  "  $code       $u" ;;
    301|302) vert  "  $code       $u  (redirigé : département masqué ?)" ;;
    *)       rouge "  $code       $u"; echec=1 ;;
  esac
done
exit $echec
