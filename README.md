# quijano.dev

Personal engineering portfolio of **Juan David Quijano Bustos** — Forward Deployed AI Engineer & Co-founder at **Bentho**.

Built with a **minimalist Cloudflare Ivory** editorial design: generous warm ivory whitespace (`#FAF9F6`), whisper-soft borders, `IBM Plex Sans` + `IBM Plex Mono`, Cloudflare Orange (`#F38020`) focal accents, an interactive sculptural 3D-projected **Megaminx** mapped 1-to-1 to 12 engineering systems, instant **EN / ES** switching (`?lang=en` / `?lang=es`), a printable 1-page ATS resume view, and a **5-Day AI & WhatsApp Automation Sprint** section.

## 12 Featured Systems & Open-Source Repositories

- **Production & Research (06)**:
  1. **[Bentho](https://bentho.ai)** *(Jun 2026 – Present)* — Multi-tenant RAG (`Claris`), WhatsApp Salesbots, Kommo CRM / Tienda Nube, evals, MCP servers, autonomous **RAG-to-Video agentic pipeline** (image, video & voice synthesis) on self-hosted GPUs, custom prompt-cache & agent-loop cost optimization (hybrid local-GPU vs. frontier-API routing), and self-configurable (RSI) interactive interfaces.
  2. **Hospital San Rafael × Living Labs** *(Apr – Sep 2026)* — AI hardware infrastructure & GPU orchestration (local inference, GGUF/FP16/int8 quantization, fine-tuning).
  3. **Proyecto Everwood (Living Labs)** *(Apr – Sep 2026)* — Technical Lead of a 16-student team for data cleaning & sales-optimization ML; delivered final Microsoft LightGBM model.
  4. **Programa Delfín · Tecnológico de Monterrey** *(Jun – Jul 2026)* — 31st Research Summer Fellow (`MindTrack Data Pipeline`): 6-person international research team (Tec de Monterrey, Universidad de Colima, USTA Colombia, and a Data Science PhD candidate from China); co-engineered large-scale TikTok, Instagram, and Facebook extraction pipelines for patient-consented mental-health ML research.
  5. **Proyecto Tri (SYNTHESIS)** *(2025 – 2026)* — 3D Wi-Fi CSI volumetric sensing (`triceraptor-Usta/tri-captura-csi`, `triceraptor-Usta/tri-localizacion-2d`).
  6. **SEEDIA Research** *(2025 – 2026)* — Offline quantized Gemma 4 Socratic tutoring mobile app for rural schools.
- **Open-Source Tooling (06)**:
  [`headroom-windows-c`](https://github.com/114juan/headroom-windows-c), [`factcheck-lens`](https://github.com/114juan/factcheck-lens), [`cite-lens`](https://github.com/114juan/cite-lens), [`voxcube-stt`](https://github.com/114juan/voxcube-stt), [`Mosasaurus-FaceRec`](https://github.com/114juan/Mosasaurus-FaceRec), [`Bill-Analyst`](https://github.com/114juan/Bill-Analyst).

## Run Locally

```bash
python -m http.server 8000
# Open http://localhost:8000 (EN) or http://localhost:8000/?lang=es (ES)
```

## Deploy to Cloudflare Pages ($0/month)

See [DEPLOY-CLOUDFLARE.md](./DEPLOY-CLOUDFLARE.md) for the 3-minute setup for `quijano.dev`.
