# quijano.dev

Personal engineering portfolio of **Juan David Quijano Bustos** — Forward Deployed AI Engineer & Co-founder at **Bentho**.

Built with a **Cloudflare Ivory Editorial** design system: warm ivory canvas (`#FAF9F6`), 1px architectural hairlines, `IBM Plex Sans` + `IBM Plex Mono`, Cloudflare Orange (`#F38020`) structural accents, an interactive 3D-projected **Megaminx (regular dodecahedron — 12 faces × 11 facets) CAD blueprint** mapped 1-to-1 to 12 engineering systems, instant **EN / ES** switching (`?lang=en` / `?lang=es`), a printable 1-page ATS resume view, and a **5-Day AI & WhatsApp Automation Sprint** section.

## 12 Featured Systems & Open-Source Repositories

- **Production & Research (06)**:
  1. **Bentho** — Multi-tenant RAG (`Claris`), WhatsApp Salesbots, Kommo CRM / Tienda Nube, evals, MCP servers, on-prem GPU inference.
  2. **Hospital San Rafael × Living Labs** — AI hardware infrastructure & GPU orchestration (local inference, GGUF/FP16/int8 quantization, fine-tuning).
  3. **Proyecto Everwood** — Technical Lead of a 16-student team for data cleaning & sales-optimization ML; delivered final Microsoft LightGBM model.
  4. **Programa Delfín · Tecnológico de Monterrey (Jun–Jul 2026)** — 31st Research Summer Fellow, `MindTrack Data Pipeline` (NLP & mental-health data engineering).
  5. **Proyecto Tri (SYNTHESIS)** — 3D Wi-Fi CSI volumetric sensing (`triceraptor-Usta/tri-captura-csi`, `triceraptor-Usta/tri-localizacion-2d`).
  6. **SEEDIA Research** — Offline quantized Gemma 4 Socratic tutoring mobile app for rural schools.
- **Open-Source Tooling (06)**:
  [`headroom-windows-c`](https://github.com/114juan/headroom-windows-c), [`factcheck-lens`](https://github.com/114juan/factcheck-lens), [`cite-lens`](https://github.com/114juan/cite-lens), [`voxcube-stt`](https://github.com/114juan/voxcube-stt), [`Mosasaurus-FaceRec`](https://github.com/114juan/Mosasaurus-FaceRec), [`Bill-Analyst`](https://github.com/114juan/Bill-Analyst).

## Run Locally

```bash
python -m http.server 8000
# Open http://localhost:8000 (EN) or http://localhost:8000/?lang=es (ES)
```

## Deploy to Cloudflare Pages ($0/month)

See [DEPLOY-CLOUDFLARE.md](./DEPLOY-CLOUDFLARE.md) for the 3-minute setup for `quijano.dev`.
