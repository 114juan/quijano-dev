# quijano.dev

Personal portfolio of **Juan David Quijano Bustos**, Forward Deployed AI Engineer and Co-founder at [Bentho](https://bentho.ai), recipient of **Premio Excelencia Tomasina (2025 & 2026)**.

Built as a full-viewport (`100dvh`) interactive 62-cubie Three.js 3D Megaminx studio gallery with Cloudflare Ivory editorial branding (`#FAF9F6`, `#141413`, `#F38020`, `IBM Plex Sans`, `IBM Plex Mono`), instant **EN / ES** switching, light/dark modes, and a minimal bottom floating dock.

## Structure

- `index.html`: Full-viewport split studio stage, bottom floating dock, `Index (12)` slide-over drawer, and print-only 1-page CV sheet.
- `styles.css`: Cloudflare Ivory design tokens, `100dvh` responsive layout, floating dock, slide-over drawer, and `@media print` resume styles.
- `megaminx.js`: 62-cubie Three.js dodecahedron engine (zero face monograms, `crypto.getRandomValues` congruent 26-move scramble on every reload, pure mechanical ±72° / ±144° turns across 14 stages).
- `app.js`: EN / ES translations, 12 verified project records (`Problem` / `Build` / `Result` tabs + thumbnails), wheel/keyboard/dock/drawer navigation.
- `vendor/three.min.js`: Vendored Three.js r128 build for zero third-party CDN runtime dependency.
- `assets/`: `favicon.svg`, `og-image.svg`, and 12 project visual thumbnails in `assets/cards/`.
- `DEPLOY-CLOUDFLARE.md`: Cloudflare Registrar and Cloudflare Pages deployment steps.

## Local Preview

```bash
python -m http.server 8765
```

Open `http://127.0.0.1:8765/`.
