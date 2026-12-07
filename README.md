# quijano.dev

Personal portfolio of **Juan David Quijano Bustos** — Forward Deployed AI Engineer & Co-founder at **Bentho**.

Designed with a **Rubik's Cube architectural minimalism** system: crisp light/dark themes, an interactive 3×3 Rubik's Cube domain navigator, a 3×3 modular Bento Grid of production & research work, instant **EN / ES** bilingual switching (`?lang=en` / `?lang=es`), a printable 1-page ATS-friendly resume view, and a dedicated **5-Day AI & WhatsApp Automation Sprint** conversion track.

## Stack

- **Semantic HTML5** (`index.html`) — zero frameworks, OpenGraph/Twitter meta tags, Schema.org `Person` JSON-LD.
- **Modular CSS3** (`styles.css`) — custom properties, light/dark themes, responsive 3×3 Bento Grid, and `@media print` 1-page resume stylesheet.
- **Vanilla ES6 JS** (`app.js`) — full EN/ES i18n, interactive 3×3 Rubik Scramble/Solve navigator, domain filtering, clipboard copy, and print trigger.
- **SVG Assets** (`assets/favicon.svg`, `assets/og-image.svg`) — sharp vector icon and 1200×630 social preview card.

## Run Locally

```bash
python -m http.server 8000
# Open http://localhost:8000 (EN) or http://localhost:8000/?lang=es (ES)
```

## Deploy to Cloudflare Pages ($0/month)

See [DEPLOY-CLOUDFLARE.md](./DEPLOY-CLOUDFLARE.md) for the complete 3-minute setup for `quijano.dev`.
