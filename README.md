# quijano.dev

Personal engineering portfolio of **Juan David Quijano Bustos** — Forward Deployed AI Engineer & Co-founder at **Bentho**.

Built with a **Cloudflare Ivory Editorial** design system: warm ivory canvas (`#FAF9F6`), 1px architectural hairlines, `IBM Plex Sans` + `IBM Plex Mono`, Cloudflare Orange (`#F38020`) structural accents, an abstract 3×3 modular state-matrix navigator (representing permutations, pattern recognition, and disciplined indexing), instant **EN / ES** switching (`?lang=en` / `?lang=es`), a printable 1-page ATS resume view, and a **5-Day AI & WhatsApp Automation Sprint** section.

## Featured Work & Open-Source Repositories

- **Production & Research**: Bentho (multi-tenant RAG `Claris`, WhatsApp Salesbots, Kommo CRM / Tienda Nube, evals, MCP), Proyecto Tri (SYNTHESIS 3D Wi-Fi CSI sensing), Proyecto Everwood (LightGBM), Hospital San Rafael × Living Labs, SEEDIA (offline Gemma 4 rural tutor).
- **Open-Source**: [`headroom-windows-c`](https://github.com/114juan/headroom-windows-c), [`factcheck-lens`](https://github.com/114juan/factcheck-lens), [`cite-lens`](https://github.com/114juan/cite-lens), [`voxcube-stt`](https://github.com/114juan/voxcube-stt), [`Mosasaurus-FaceRec`](https://github.com/114juan/Mosasaurus-FaceRec), [`Bill-Analyst`](https://github.com/114juan/Bill-Analyst).

## Stack

- **HTML5** (`index.html`) — semantic markup, OpenGraph/Twitter tags, Schema.org `Person` JSON-LD.
- **CSS3** (`styles.css`) — warm ivory light default + charcoal dark mode, shared-hairline datasheet grids, `@media print` 1-page resume.
- **Vanilla ES6 JS** (`app.js`) — full EN/ES i18n, 3×3 state-matrix permutation & jump navigation, domain filter, copy email, print trigger.
- **SVG Assets** (`assets/favicon.svg`, `assets/og-image.svg`) — editorial ivory vector assets.

## Run Locally

```bash
python -m http.server 8000
# Open http://localhost:8000 (EN) or http://localhost:8000/?lang=es (ES)
```

## Deploy to Cloudflare Pages ($0/month)

See [DEPLOY-CLOUDFLARE.md](./DEPLOY-CLOUDFLARE.md) for the 3-minute setup for `quijano.dev`.
