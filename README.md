# ORISMA — copie locale du site

Copie des fichiers déployés sur le VPS Hostinger qui héberge le site (remplacer `VPS`
par l'adresse du serveur dans les commandes ci-dessous),
rapatriée le 30 novembre 2026 par `rsync` depuis le serveur.

## Contenu

- `site/` — miroir de `/var/www/orisma.online/` sur le VPS. Un dossier par cible :
  - `portail/` → https://orisma.online
  - `fentes/` → https://fentes.orisma.online (FR dans `fr/`, EN à la racine)
  - `malnutrition/`, `kangourou/`, `drepanocytose/`, `ophtalmo/` → sous-domaines du même nom
- `docker/` — miroir de `/docker/orisma-site/` : `docker-compose.yml` (nginx:alpine derrière Traefik,
  un routeur Let's Encrypt par nom d'hôte) et `nginx/` (config des vhosts).

Tout est statique (HTML, CSS, JS, images). Aucun build n'est nécessaire.

## Déployer une modification

Le projet source d'origine (avec `outils/deployer.sh`) n'était pas sur ce Mac ; cette copie
sert désormais de source. Pour publier :

```bash
rsync -az --delete site/ root@VPS:/var/www/orisma.online/
```

Pour une modification de la config nginx ou du compose :

```bash
rsync -az docker/ root@VPS:/docker/orisma-site/
ssh root@VPS 'cd /docker/orisma-site && docker compose up -d'
```

Le conteneur sert les fichiers en lecture seule depuis le volume ; une mise à jour des fichiers
dans `site/` est visible immédiatement, sans redémarrage.
