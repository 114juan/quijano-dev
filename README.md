# quijano.dev

Personal portfolio of **Juan David Quijano Bustos**, Forward Deployed AI Engineer and Co-founder at **Bentho** (Premio Excelencia Tomasina 2025 & 2026).

Static HTML, CSS, and vanilla JS built for Cloudflare Pages (`#FAF9F6` warm ivory theme, floating interactive dock with no static header, interactive 62-cubie Three.js 3D Megaminx with random congruent scrambles on every reload and sequential mechanical solve turns, EN/ES toggle via `?lang=en` or `?lang=es`, 12 visual project cards, 1-page printable resume, and a 5-day WhatsApp/AI automation sprint section).

## Featured Work & Repositories

- **Production & Research (06)**:
  1. **[Bentho](https://bentho.ai)** (`Jun 2026 – Present`): Multi-tenant RAG (`Claris`), WhatsApp/CRM agents (Kommo, Tienda Nube), MCP servers, evals, local-GPU RAG-to-video pipeline, prompt caching, hybrid GPU/API routing, and adaptive (RSI) UIs.
  2. **Hospital San Rafael × Living Labs** (`Apr – Sep 2026`): Local GPU sync for private LLM inference, quantization (GGUF/FP16/int8), and fine-tuning.
  3. **Proyecto Everwood (Living Labs)** (`Apr – Sep 2026`): Tech Lead of a 16-student team on data cleaning and sales ML; built and delivered the final Microsoft LightGBM model.
  4. **Programa Delfín · Tecnológico de Monterrey** (`Jun – Jul 2026`): 6-person international team (`MindTrack Data Pipeline`); co-built TikTok, Instagram, and Facebook extraction pipelines for consented mental-health ML research.
  5. **Proyecto Tri (SYNTHESIS)** (`2025 – 2026`): 3D Wi-Fi CSI sensing (`triceraptor-Usta/tri-captura-csi`, `triceraptor-Usta/tri-localizacion-2d`).
  6. **SEEDIA Research** (`2025 – 2026`): Offline quantized Gemma 4 Socratic mobile tutor for rural schools.
- **Open-Source Tooling (06)**:
  [`headroom-windows-c`](https://github.com/114juan/headroom-windows-c), [`factcheck-lens`](https://github.com/114juan/factcheck-lens), [`cite-lens`](https://github.com/114juan/cite-lens), [`voxcube-stt`](https://github.com/114juan/voxcube-stt), [`Mosasaurus-FaceRec`](https://github.com/114juan/Mosasaurus-FaceRec), [`Bill-Analyst`](https://github.com/114juan/Bill-Analyst).

## Run Locally

```bash
python -m http.server 8000
# Open http://localhost:8000 (EN) or http://localhost:8000/?lang=es (ES)
```

## Deploy to Cloudflare Pages ($0/month)

See [DEPLOY-CLOUDFLARE.md](./DEPLOY-CLOUDFLARE.md) for the 3-minute setup for `quijano.dev`.
