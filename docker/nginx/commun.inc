# Réglages communs aux sites ORISMA (équivalent des fichiers _headers et du service d'adresses sans .html de Cloudflare Pages)
index index.html;
charset utf-8;
server_tokens off;

# Traefik est devant : redirections relatives (pas de port interne)
absolute_redirect off;
port_in_redirect off;

error_page 404 /404.html;

gzip on;
gzip_vary on;
gzip_min_length 512;
gzip_types text/plain text/css text/xml application/xml application/json application/javascript image/svg+xml;

add_header X-Content-Type-Options "nosniff" always;
add_header Referrer-Policy "strict-origin-when-cross-origin" always;
add_header X-Frame-Options "SAMEORIGIN" always;
add_header Permissions-Policy "camera=(), microphone=(), geolocation=()" always;

# Polices : noms stables, cache d'un an
location ^~ /fonts/ {
    expires 1y;
}

# Fichiers cachés et fichiers de configuration Cloudflare : jamais servis
location ~ /(\.|_headers$|_redirects$) {
    return 404;
}

# Pages et fichiers : toujours revalidés, une mise à jour est visible tout de suite ; /comprendre sert comprendre.html
location / {
    expires -1;
    try_files $uri $uri.html $uri/ =404;
}
