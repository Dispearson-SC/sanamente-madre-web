# Sanamente Madre · sitio web

Página de marca estática (HTML + CSS, sin build). Cloudflare la publica en cada push a `main`.

- `index.html`: la página.
- `img/`: logo, portada y escenas ilustradas.
- `tools/scenes.mjs`: regenera `img/scene-*.svg` desde `08-identidad/personajes/art.mjs` (correr desde el proyecto completo).

## Cloudflare (Workers Static Assets)

`wrangler.jsonc` sirve la carpeta como sitio estático; `.assetsignore` deja fuera lo que no se publica.
En Cloudflare: Deploy command `npx wrangler deploy`, Build command vacío. Cada push a `main` publica.
