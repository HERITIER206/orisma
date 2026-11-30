# ORISMA — copie du site déployé

Miroir des fichiers déployés sur le VPS Hostinger qui héberge https://orisma.online, et
scripts pour publier dessus. Tout est statique (HTML, CSS, JS, images) : aucun build.

## Contenu

- `site/` — miroir de `/var/www/orisma.online/` sur le VPS, un dossier par cible :
  - `portail/` → https://orisma.online
  - `fentes/` → https://fentes.orisma.online (anglais à la racine, français dans `fr/`)
  - `malnutrition/`, `kangourou/`, `drepanocytose/`, `ophtalmo/` → sous-domaines du même nom
- `docker/` — miroir de `/docker/orisma-site/` : `docker-compose.yml` (nginx:alpine derrière
  Traefik, un routeur Let's Encrypt par nom d'hôte) et `nginx/` (vhosts).
- `outils/deployer.sh` — publication vers le VPS, ou récupération depuis le VPS.

Le conteneur sert les fichiers en lecture seule depuis le volume : une mise à jour de `site/`
est visible immédiatement. Seule une modification de `docker/` demande un rechargement de nginx.

## Départements masqués (30 novembre 2026)

Dans `docker/nginx/orisma.online.conf`, les sous-domaines malnutrition, kangourou,
drépanocytose et ophtalmo renvoient provisoirement (302) vers le portail, et `/app` du portail
renvoie vers l'application Fentes. Les fichiers de ces départements restent dans `site/` et sur
le serveur ; pour les réafficher, suivre le commentaire dans le fichier de config.

## Configuration

```bash
cp .env.exemple .env
```

Puis renseigner `ORISMA_VPS` (adresse SSH du serveur, ex. `root@203.0.113.10`) dans `.env`,
qui est ignoré par git. La clé SSH doit déjà être acceptée par le serveur.

## Publier

```bash
outils/deployer.sh --simuler
```

Montre ce qui changerait, sans rien envoyer. Puis :

```bash
outils/deployer.sh
```

Publie toutes les cibles de `site/`, remet le propriétaire `www-data`, et vérifie chaque URL.
Variantes : `outils/deployer.sh fentes portail` (certaines cibles), `--docker` (publie aussi
`docker/` puis recharge nginx après `nginx -t`).

## Réaligner la copie locale sur le serveur

Le serveur peut avoir été modifié par ailleurs (le projet source d'origine a son propre
`outils/deployer.sh`, qui laisse des sauvegardes `*.precedent/` sur le serveur). Avant de
travailler, et toujours avant de publier :

```bash
outils/deployer.sh --recuperer
```

Copie le serveur dans `site/` et `docker/` (sans les sauvegardes serveur), puis affiche
`git status` pour voir ce qui a changé. Committer ce résultat garde l'historique du déployé.
