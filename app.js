'use strict';

(function () {
  // =========================================================================
  // 1. EN / ES Translations (Plain B1-High English + Direct Colombian Spanish)
  // =========================================================================
  const TRANSLATIONS = {
    en: {
      pageTitle: 'Juan David Quijano Bustos | Forward Deployed AI Engineer',
      skip: 'Skip to main content',
      'nav.systems': 'Systems',
      'nav.architecture': 'Architecture',
      'nav.resume': 'Resume',
      'nav.sprint': '5-Day Sprint',
      'nav.contact': 'Contact',

      'hero.badge': 'Open to FDE / Applied AI Roles & Dec Automation Sprints',
      'hero.role': 'Forward Deployed AI Engineer & Co-founder at Bentho.',
      'hero.lead':
        'Co-founder at <a href="https://bentho.ai" target="_blank" rel="noopener noreferrer" class="card-link">Bentho</a> and two-time Premio Excelencia Tomasina winner (2025 &amp; 2026). I build practical AI systems: multi-tenant RAG, local GPU pipelines, WhatsApp/CRM agents, LightGBM models, and Wi-Fi CSI sensing.',
      'hero.ctaHiring': 'Resume & Hiring Info',
      'hero.ctaClient': '5-Day Automation Sprint',

      'metrics.award': 'Excelencia Tomasina',
      'metrics.lead': 'Everwood Sales ML',
      'metrics.delfin': 'Delfín Research Fellow',
      'metrics.tz': 'Tunja, Boyacá',

      'sculpt.open': 'View →',
      'sculpt.next': 'Next face',
      'sculpt.pause': 'Pause',
      'sculpt.resume': 'Rotate',

      'systems.eyebrow': 'Selected Work',
      'systems.title': '12 Systems & Open-Source Repos',
      'systems.subtitle':
        'Six production and research builds plus six public repos in AI backends, local GPUs, tabular ML, NLP, and edge sensing.',

      'filter.all': 'All (12)',
      'filter.rag': 'AI & RAG',
      'filter.infra': 'GPU & Edge',
      'filter.ml': 'ML & Research',
      'filter.oss': 'Open Source',

      'group.prod': 'Production & Research',
      'group.oss': 'Open-Source Repos & Tools',

      'p1.tag': 'Co-founder & FDE',
      'p1.date': 'Jun 2026 – Present',
      'p1.title': 'Bentho: RAG, Agents & RAG-to-Video',
      'p1.desc':
        'Multi-tenant RAG (Claris), WhatsApp/CRM bots, local-GPU <strong>RAG-to-Video</strong> synthesis, prompt caching, hybrid GPU/API routing, and adaptive RSI UIs.',
      'p1.clientsLabel': 'Sectors:',
      'p1.sectors': 'Healthcare · Legal · Fintech · E-commerce · EdTech',
      'p1.cta': 'Scope a 5-day build →',

      'p4.tag': 'GPU Infra · Living Labs',
      'p4.date': 'Apr – Sep 2026',
      'p4.title': 'Hospital San Rafael × Living Labs',
      'p4.desc':
        'Synced local GPUs for private LLM inference, <strong>GGUF / FP16 / int8</strong> quantization, and on-prem fine-tuning jobs.',
      'p4.note': 'Boyacá, Colombia · Healthcare AI',

      'p3.tag': 'Technical Lead (16 Devs)',
      'p3.date': 'Apr – Sep 2026',
      'p3.title': 'Proyecto Everwood: Sales ML',
      'p3.desc':
        'Led a <strong>16-student team</strong> on data cleaning and sales ML via Living Labs, then trained and delivered the final LightGBM messaging-window model.',
      'p3.note': 'Private research · Walkthrough in interview',

      'p12.tag': '31st Research Summer Fellow',
      'p12.date': 'Jun – Jul 2026',
      'p12.title': 'Tec de Monterrey: MindTrack',
      'p12.desc':
        '6-person international team (Tec de Monterrey, Colima, USTA, China PhD). Co-built <strong>TikTok, Instagram, and Facebook</strong> pipelines for consented mental-health ML.',
      'p12.note': 'Programa Delfín · Research Fellowship',

      'p2.tag': 'Research Leader · SYNTHESIS',
      'p2.title': 'Proyecto Tri: 3D Wi-Fi CSI',
      'p2.desc':
        'Camera-free 3D object tracking inside a Faraday cavity using <strong>4× ESP32-S3</strong> boards, a Raspberry Pi hub, and 3D Voxel Cross-Attention.',

      'p5.tag': 'Researcher · SEEDIA',
      'p5.title': 'SEEDIA: Offline Gemma 4 Tutor',
      'p5.desc':
        'On-device quantized <strong>Gemma 4</strong> Socratic mobile tutor built for rural high schools with unstable or no internet.',
      'p5.note': 'University research · Rural STEM',

      'p10.tag': 'Windows Port & AI CLI',
      'p10.desc':
        'Windows port of <code>headroom</code> (<code>msvcrt.locking</code>, Keyring, PowerShell) with <strong>Grok &amp; Antigravity</strong> tracking, <code>share-history</code> rotation, and live dashboard.',

      'p11.tag': 'News Verification',
      'p11.desc':
        'FastAPI service that checks news claims against live URLs, filters sources by geography and LLM stance, and returns EN/ES verdicts with cited fallacies.',

      'p6.tag': 'Citation Evals',
      'p6.desc':
        'Zero-dependency Python library that verifies literal quotes, snaps matches to <code>[start–end s]</code> transcript timestamps, and checks closed JSON schemas.',

      'p7.tag': 'Audio Microservice',
      'p7.desc':
        'CPU FastAPI + Docker STT service running <strong>ONNX Parakeet</strong> and Silero VAD without PyTorch, with ffmpeg pipes and <code>/metrics</code>.',

      'p8.tag': 'Edge-Cloud Vision',
      'p8.desc':
        'Real-time face tracking on <strong>YOLOv8 / DeepFace</strong> with Docker workers, Redis state, and low-latency MQTT actuator control.',

      'p9.tag': 'Document OCR',
      'p9.desc':
        'Invoice OCR scripts that parse PDFs and photos into clean tables ready for accounting and ETL jobs.',

      'arch.eyebrow': 'Architecture',
      'arch.title': 'Six-Domain Engineering Stack',
      'arch.subtitle':
        'Six areas I work in regularly: Python backends, local GPUs, tabular ML, automations, and embedded hardware.',

      'face.blue.title': 'AI Agents, RAG & Verification',
      'face.blue.desc':
        'Multi-tenant retrieval, prompt/context tuning, custom cache-hit layers, shorter agent loops, source checks, MCP, and pytest evals.',
      'face.red.title': 'GPU Orchestration & Local LLMs',
      'face.red.desc':
        'Running self-hosted GPUs for local inference, RAG-to-Video synthesis, GGUF/FP16/int8 quantization, fine-tuning, and GPU vs. API routing.',
      'face.green.title': 'Data Engineering & Tabular ML',
      'face.green.desc':
        'Social extraction pipelines (TikTok/Instagram/Facebook), 16-dev data cleaning, LightGBM sales models, SQL, and Power BI.',
      'face.orange.title': 'Forward Deployed Automation',
      'face.orange.desc':
        'WhatsApp/Kommo bots, webhook automations, and adaptive (RSI) dashboards built so teams do not have to fight raw spreadsheets.',
      'face.yellow.title': 'Edge AI & Signal Processing',
      'face.yellow.desc':
        'ESP32-S3 nodes, RF Wi-Fi CSI capture, CPU ONNX speech services without PyTorch, and MQTT vision loops.',
      'face.slate.title': 'Systems Porting & Leadership',
      'face.slate.desc':
        'Windows/Unix CLI porting, leading 16-student ML work (Everwood), running SYNTHESIS lab builds, and shipping on tight deadlines.',

      'resume.eyebrow': 'For Hiring Managers',
      'resume.title': 'Resume Summary',
      'resume.subtitle':
        'Quick summary for engineering managers and recruiters. Print or save as a 1-page PDF from your browser.',
      'resume.print': 'Print / Save PDF',
      'resume.emailCta': 'Email for Interview',
      'resume.expTitle': 'Experience & Research',
      'resume.exp1Role': 'Co-founder & Forward Deployed AI Engineer',
      'resume.exp1b1':
        'Built multi-tenant RAG (Claris), WhatsApp/Kommo/Tienda Nube bots, MCP servers, evals, and an autonomous <strong>RAG-to-Video</strong> pipeline on self-hosted GPUs with local quantization.',
      'resume.exp1b2':
        'Added custom <strong>cache-hit</strong> layers, shorter context/agent loops, local-GPU vs. API routing, and self-configurable (RSI) UIs for non-technical teams.',
      'resume.expDelfinRole': '31st Research Summer Fellow',
      'resume.expDelfinb1':
        '6-person international team (Tec de Monterrey, Colima, USTA, China PhD) on hospital-authorized mental-health research; co-built <strong>TikTok, Instagram, and Facebook</strong> pipelines for MindTrack.',
      'resume.expEverRole': 'Technical Lead (16-Student Team)',
      'resume.expEverb1':
        'Led 16 students in data cleaning and sales ML; trained and delivered the final Microsoft LightGBM model for optimal messaging windows.',
      'resume.expGpuRole': 'AI Hardware & GPU Developer',
      'resume.expGpub1':
        'Synced local GPUs for private LLM inference, model quantization (GGUF/FP16/int8), and fine-tuning in healthcare AI workflows.',
      'resume.exp2Role': 'Research Leader & ML Researcher',
      'resume.exp2b1':
        'Lead Proyecto Tri 3D Wi-Fi CSI sensing (4× ESP32-S3, Raspberry Pi, 3D Voxel Cross-Attention; <code>triceraptor-Usta</code>) and build SEEDIA\'s offline quantized Gemma 4 tutor.',

      'resume.eduTitle': 'Education & Honors',
      'resume.edu1Title': 'B.S. in Data & AI Engineering',
      'resume.edu1Date': 'Jan 2025 – Nov 2028',
      'resume.honorAward': 'Premio Excelencia Tomasina (2025 & 2026)',
      'resume.edu2Title': 'Systems Technician (Técnico Laboral en Sistemas)',
      'resume.edu2Date': 'Jul 2023 – Dec 2024',
      'resume.edu2Desc': 'Instituto Cenis de Colombia · Capstone: built the institution\'s official website.',
      'resume.compTitle': 'Competitions, Community & Languages',
      'resume.hack1':
        '<strong>Data Cleaning Hackathon</strong>: dataset repair and quality checks under time pressure.',
      'resume.hack2':
        '<strong>Programming Hackathon</strong>: algorithms and runtime speed.',
      'resume.comm1':
        '<strong>Community</strong>: PlatziConf Bogotá (Aug 2026), USTA AI Safety talk (Nov 2026), Python tutoring, IEEE WIE.',
      'resume.langLine':
        '<strong>Languages</strong>: Spanish (Native) · English (B1-High, clear written and technical collaboration).',

      'sprint.eyebrow': 'For Businesses & Founders',
      'sprint.title': '5-Day AI & WhatsApp Automation Sprint',
      'sprint.lead':
        'Fixed-scope AI and WhatsApp workflows shipped in 5 business days. You get working code, basic docs, and full repo ownership.',
      'sprint.d1':
        '<strong>WhatsApp Sales &amp; Support Bots</strong> connected to Kommo CRM, Google Sheets, or Tienda Nube.',
      'sprint.d2':
        '<strong>Cited RAG Assistants</strong> over your PDFs, catalogs, and internal policies.',
      'sprint.d3':
        '<strong>Invoice &amp; Document OCR</strong> extracting clean fields straight into accounting or CRM tools.',
      'sprint.s1Title': 'Audit & Scope',
      'sprint.s1Desc': 'Map the bottleneck, agree on outputs, and lock the 5-day spec.',
      'sprint.s2Title': 'Build & Test',
      'sprint.s2Desc': 'Write the bot or pipeline, connect WhatsApp/CRM webhooks, and test edge cases.',
      'sprint.s3Title': 'Deploy & Handoff',
      'sprint.s3Desc': 'Go live with logs, simple docs, and full repo ownership.',
      'sprint.waCta': 'Message on WhatsApp ↗',
      'sprint.emailCta': 'Book via Email',
      'sprint.footnote': 'Direct engineering · EN / ES · December slots open',

      'contact.eyebrow': 'Direct Contact',
      'contact.title': 'Get in Touch',
      'contact.subtitle':
        'Hiring for a Junior FDE / Applied AI role, or need a concrete automation built? Reach out directly.',
      'contact.emailLabel': 'EMAIL',
      'contact.copy': 'Copy address',
      'contact.copied': 'Copied',
      'contact.ghHint': 'Open-source repos & lab code',
      'contact.liValue': 'linkedin.com/in/juandavidquijano ↗',
      'contact.liHint': 'Background, honors & DMs',
      'contact.waHint': 'Fastest channel for 5-day sprints',

      'footer.note': 'Static HTML, CSS & JS · Cloudflare Pages',
      'footer.source': 'Source on GitHub ↗'
    },

    es: {
      pageTitle: 'Juan David Quijano Bustos | Forward Deployed AI Engineer',
      skip: 'Saltar al contenido principal',
      'nav.systems': 'Sistemas',
      'nav.architecture': 'Arquitectura',
      'nav.resume': 'Hoja de vida',
      'nav.sprint': 'Sprint 5 días',
      'nav.contact': 'Contacto',

      'hero.badge': 'Disponible para roles FDE / IA Aplicada y sprints de automatización',
      'hero.role': 'Forward Deployed AI Engineer y cofundador en Bentho.',
      'hero.lead':
        'Cofundador en <a href="https://bentho.ai" target="_blank" rel="noopener noreferrer" class="card-link">Bentho</a> y Premio Excelencia Tomasina (2025 y 2026). Construyo sistemas de IA aplicados: RAG multi-tenant, pipelines en GPUs locales, bots de WhatsApp/CRM, modelos LightGBM y sensado Wi-Fi CSI.',
      'hero.ctaHiring': 'Hoja de vida y perfil',
      'hero.ctaClient': 'Sprint de automatización (5 días)',

      'metrics.award': 'Excelencia Tomasina',
      'metrics.lead': 'Líder ML Everwood',
      'metrics.delfin': 'Verano Delfín Tec MTY',
      'metrics.tz': 'Tunja, Boyacá',

      'sculpt.open': 'Ver →',
      'sculpt.next': 'Siguiente cara',
      'sculpt.pause': 'Pausar',
      'sculpt.resume': 'Rotar',

      'systems.eyebrow': 'Trabajo seleccionado',
      'systems.title': '12 sistemas y repos open source',
      'systems.subtitle':
        'Seis proyectos en producción e investigación y seis repos públicos en backends IA, GPUs locales, ML tabular, NLP y edge.',

      'filter.all': 'Todos (12)',
      'filter.rag': 'IA y RAG',
      'filter.infra': 'GPU y Edge',
      'filter.ml': 'ML e Inv.',
      'filter.oss': 'Open Source',

      'group.prod': 'Despliegues en producción e investigación',
      'group.oss': 'Repositorios open source y herramientas',

      'p1.tag': 'Cofundador y FDE',
      'p1.date': 'Jun 2026 – Actualidad',
      'p1.title': 'Bentho: RAG, agentes y RAG-to-Video',
      'p1.desc':
        'RAG multi-tenant (Claris), bots de WhatsApp/CRM, pipeline autónomo <strong>RAG-to-Video</strong> en GPUs propios, prompt caching, ruteo GPU/API e interfaces RSI.',
      'p1.clientsLabel': 'Sectores:',
      'p1.sectors': 'Salud · Legal · Fintech · E-commerce · EdTech',
      'p1.cta': 'Cotizar sprint de 5 días →',

      'p4.tag': 'Infra GPU · Living Labs',
      'p4.date': 'Abr – Sep 2026',
      'p4.title': 'Hospital San Rafael × Living Labs',
      'p4.desc':
        'Sincronización de GPUs locales para inferencia privada, cuantización <strong>GGUF / FP16 / int8</strong> y fine-tuning local.',
      'p4.note': 'Boyacá, Colombia · IA en salud',

      'p3.tag': 'Líder técnico (16 devs)',
      'p3.date': 'Abr – Sep 2026',
      'p3.title': 'Proyecto Everwood: ML de ventas',
      'p3.desc':
        'Lideré a <strong>16 estudiantes</strong> en limpieza de datos y ML de ventas vía Living Labs, y entrené el modelo final en LightGBM de horarios óptimos.',
      'p3.note': 'Investigación privada · Detalle en entrevista',

      'p12.tag': 'XXXI Verano de Investigación',
      'p12.date': 'Jun – Jul 2026',
      'p12.title': 'Tec de Monterrey: MindTrack',
      'p12.desc':
        'Equipo internacional de 6 personas (Tec de Monterrey, Colima, USTA, PhD China). Co-construí pipelines de <strong>TikTok, Instagram y Facebook</strong> para ML en salud mental.',
      'p12.note': 'Programa Delfín · Estancia científica',

      'p2.tag': 'Líder · SYNTHESIS',
      'p2.title': 'Proyecto Tri: Wi-Fi CSI 3D',
      'p2.desc':
        'Localización 3D sin cámaras en cavidad de Faraday con <strong>4× ESP32-S3</strong>, Raspberry Pi y 3D Voxel Cross-Attention.',

      'p5.tag': 'Investigador · SEEDIA',
      'p5.title': 'SEEDIA: tutor offline Gemma 4',
      'p5.desc':
        'App móvil con <strong>Gemma 4</strong> cuantizado en dispositivo para colegios rurales sin internet estable.',
      'p5.note': 'Investigación universitaria · STEM rural',

      'p10.tag': 'Port a Windows y CLI IA',
      'p10.desc':
        'Port a Windows de <code>headroom</code> (<code>msvcrt.locking</code>, Keyring, PowerShell) con soporte <strong>Grok y Antigravity</strong>, rotación <code>share-history</code> y dashboard en vivo.',

      'p11.tag': 'Verificador de noticias',
      'p11.desc':
        'API en FastAPI que valida afirmaciones contra URLs vivas, filtra fuentes por geografía y postura LLM, y entrega veredictos EN/ES con falacias citadas.',

      'p6.tag': 'Evals de citas',
      'p6.desc':
        'Librería Python sin dependencias que valida citas literales, alinea marcas <code>[inicio–fin s]</code> y revisa esquemas JSON cerrados.',

      'p7.tag': 'Microservicio de audio',
      'p7.desc':
        'Servicio STT en FastAPI + Docker con <strong>ONNX Parakeet</strong> y Silero VAD en CPU sin PyTorch, con ffmpeg en memoria y <code>/metrics</code>.',

      'p8.tag': 'Visión Edge-Cloud',
      'p8.desc':
        'Seguimiento facial en tiempo real con <strong>YOLOv8 / DeepFace</strong>, workers Docker, Redis y control MQTT de baja latencia.',

      'p9.tag': 'OCR documental',
      'p9.desc':
        'Scripts OCR que convierten facturas en PDF y fotos a tablas limpias listas para contabilidad y ETL.',

      'arch.eyebrow': 'Arquitectura',
      'arch.title': 'Stack en seis frentes',
      'arch.subtitle':
        'Seis frentes en los que trabajo seguido, entre backends en Python, GPUs locales y hardware embebido.',

      'face.blue.title': 'Agentes IA, RAG y verificación',
      'face.blue.desc':
        'Recuperación multi-tenant, ajuste de contexto y prompts, cache-hit, loops más cortos, verificación con fuentes, MCP y evals.',
      'face.red.title': 'GPUs locales y LLMs',
      'face.red.desc':
        'GPUs propios para inferencia privada, síntesis RAG-to-Video, cuantización GGUF/FP16/int8, fine-tuning y ruteo GPU vs. API.',
      'face.green.title': 'Datos y ML tabular',
      'face.green.desc':
        'Extracción social (TikTok/Instagram/Facebook), limpieza de datos con 16 devs, LightGBM en ventas, SQL y Power BI.',
      'face.orange.title': 'Automatización Forward Deployed',
      'face.orange.desc':
        'Bots de WhatsApp/Kommo, webhooks e interfaces adaptativas (RSI) para que el equipo opere directo en vez de pelear con Excels.',
      'face.yellow.title': 'Edge AI y señales',
      'face.yellow.desc':
        'Nodos ESP32-S3, captura RF Wi-Fi CSI, servicios STT en ONNX sin PyTorch y lazos de visión por MQTT.',
      'face.slate.title': 'Portabilidad y liderazgo',
      'face.slate.desc':
        'Portabilidad Windows/Unix, liderazgo ML de 16 estudiantes (Everwood), dirección de SYNTHESIS y entregas en plazos cortos.',

      'resume.eyebrow': 'Para hiring managers',
      'resume.title': 'Resumen de hoja de vida',
      'resume.subtitle':
        'Resumen rápido para líderes de ingeniería y reclutadores. Imprime o guarda como PDF de 1 página desde el navegador.',
      'resume.print': 'Imprimir / Guardar PDF',
      'resume.emailCta': 'Escribir para entrevista',
      'resume.expTitle': 'Experiencia e investigación',
      'resume.exp1Role': 'Cofundador y Forward Deployed AI Engineer',
      'resume.exp1b1':
        'Monté RAG multi-tenant (Claris), bots en WhatsApp/Kommo/Tienda Nube, MCP, evals y un pipeline autónomo <strong>RAG-to-Video</strong> en GPUs propios con cuantización local.',
      'resume.exp1b2':
        'Agregué capas de <strong>cache-hit</strong>, ajuste de contexto/loops, ruteo GPU local vs. API e interfaces RSI para equipos no técnicos.',
      'resume.expDelfinRole': 'Investigador XXXI Verano Científico',
      'resume.expDelfinb1':
        'Equipo internacional de 6 personas (Tec de Monterrey, Colima, USTA, PhD China) en salud mental autorizada; co-construí pipelines de <strong>TikTok, Instagram y Facebook</strong> para MindTrack.',
      'resume.expEverRole': 'Líder técnico (16 estudiantes)',
      'resume.expEverb1':
        'Lideré a 16 estudiantes en limpieza de datos y ML de ventas; entrené y entregué el modelo final en Microsoft LightGBM para horarios óptimos.',
      'resume.expGpuRole': 'Desarrollador de hardware IA y GPUs',
      'resume.expGpub1':
        'Sincronicé GPUs locales para inferencia privada, cuantización (GGUF/FP16/int8) y fine-tuning en flujos de IA para salud.',
      'resume.exp2Role': 'Líder e investigador ML',
      'resume.exp2b1':
        'Lidero Proyecto Tri 3D Wi-Fi CSI (4× ESP32-S3, Raspberry Pi, 3D Voxel Cross-Attention; <code>triceraptor-Usta</code>) y construyo el tutor offline Gemma 4 en SEEDIA.',

      'resume.eduTitle': 'Educación y distinciones',
      'resume.edu1Title': 'Ingeniería de Datos e Inteligencia Artificial',
      'resume.edu1Date': 'Ene 2025 – Nov 2028',
      'resume.honorAward': 'Premio Excelencia Tomasina (2025 y 2026)',
      'resume.edu2Title': 'Técnico Laboral en Sistemas',
      'resume.edu2Date': 'Jul 2023 – Dic 2024',
      'resume.edu2Desc': 'Instituto Cenis de Colombia · Proyecto final: desarrollo del sitio web oficial de la institución.',
      'resume.compTitle': 'Competencias, comunidad e idiomas',
      'resume.hack1':
        '<strong>Hackathon de Limpieza de Datos</strong>: reparación de datasets y calidad bajo presión.',
      'resume.hack2':
        '<strong>Hackathon de Programación</strong>: algoritmos y velocidad de ejecución.',
      'resume.comm1':
        '<strong>Comunidad</strong>: PlatziConf Bogotá (ago 2026), ponencia AI Safety USTA (nov 2026), tutorías Python, IEEE WIE.',
      'resume.langLine':
        '<strong>Idiomas</strong>: Español (nativo) · Inglés (B1-alto, colaboración escrita y técnica).',

      'sprint.eyebrow': 'Para empresas y fundadores',
      'sprint.title': 'Sprint de 5 días: automatización IA y WhatsApp',
      'sprint.lead':
        'Flujos de IA y WhatsApp con alcance cerrado en 5 días hábiles. Te entrego código funcionando, guía breve y propiedad total del repo.',
      'sprint.d1':
        '<strong>Bots de ventas y soporte en WhatsApp</strong> conectados a Kommo CRM, Google Sheets o Tienda Nube.',
      'sprint.d2':
        '<strong>Asistentes RAG con citas</strong> sobre tus PDFs, catálogos y políticas internas.',
      'sprint.d3':
        '<strong>OCR de facturas y documentos</strong> sacando campos limpios directo a contabilidad o CRM.',
      'sprint.s1Title': 'Auditoría y alcance',
      'sprint.s1Desc': 'Ubicamos el cuello de botella, definimos entregables y cerramos el plan de 5 días.',
      'sprint.s2Title': 'Construcción y pruebas',
      'sprint.s2Desc': 'Programo el bot o pipeline, conecto webhooks de WhatsApp/CRM y pruebo casos borde.',
      'sprint.s3Title': 'Despliegue y entrega',
      'sprint.s3Desc': 'Salida en vivo con logs, guía simple y propiedad total del repositorio.',
      'sprint.waCta': 'Escribir por WhatsApp ↗',
      'sprint.emailCta': 'Agendar por correo',
      'sprint.footnote': 'Ingeniería directa · ES / EN · Cupos abiertos en diciembre',

      'contact.eyebrow': 'Contacto directo',
      'contact.title': 'Hablemos',
      'contact.subtitle':
        '¿Buscas un Junior FDE / Applied AI Engineer o necesitas automatizar un proceso concreto? Escríbeme directo.',
      'contact.emailLabel': 'CORREO',
      'contact.copy': 'Copiar correo',
      'contact.copied': 'Copiado',
      'contact.ghHint': 'Repos open source y código de laboratorio',
      'contact.liValue': 'linkedin.com/in/juandavidquijano ↗',
      'contact.liHint': 'Trayectoria, premios y mensajes',
      'contact.waHint': 'Canal más rápido para sprints de 5 días',

      'footer.note': 'HTML, CSS y JS estático · Cloudflare Pages',
      'footer.source': 'Código en GitHub ↗'
    }
  };

  // 12 Megaminx Faces -> Exact 1-to-1 Mapping to All 12 Engineering Systems
  const FACE_DOMAINS = [
    { code: 'RAG', color: '#F38020', target: 'proj-bentho',    en: 'Bentho: RAG, Agents & RAG-to-Video',   es: 'Bentho: RAG, agentes y RAG-to-Video' },
    { code: 'GPU', color: '#D93832', target: 'proj-hospital',  en: 'Hospital San Rafael: Local GPU Sync',  es: 'Hospital San Rafael: GPUs locales' },
    { code: 'ML',  color: '#2F8F46', target: 'proj-everwood',  en: 'Everwood: 16-Dev Lead & LightGBM',     es: 'Everwood: líder 16 devs y LightGBM' },
    { code: 'TEC', color: '#1E88E5', target: 'proj-delfin',    en: 'Tec de Monterrey: MindTrack Pipeline', es: 'Tec de Monterrey: MindTrack Pipeline' },
    { code: 'CSI', color: '#EA580C', target: 'proj-tri',       en: 'Proyecto Tri: 3D Wi-Fi CSI',           es: 'Proyecto Tri: Wi-Fi CSI 3D' },
    { code: 'LLM', color: '#CA8A04', target: 'proj-seedia',    en: 'SEEDIA: Offline Gemma 4 Tutor',        es: 'SEEDIA: tutor offline Gemma 4' },
    { code: 'CLI', color: '#18181B', target: 'proj-headroom',  en: 'headroom-windows-c: Windows Port',     es: 'headroom-windows-c: port Windows' },
    { code: 'VER', color: '#BE123C', target: 'proj-factcheck', en: 'factcheck-lens: News Verification',    es: 'factcheck-lens: verificador noticias' },
    { code: 'EVL', color: '#2563EB', target: 'proj-citelens',  en: 'cite-lens: Citation Evals',            es: 'cite-lens: evals de citas' },
    { code: 'STT', color: '#D97706', target: 'proj-voxcube',   en: 'voxcube-stt: ONNX Speech Service',     es: 'voxcube-stt: servicio STT ONNX' },
    { code: 'CV',  color: '#15803D', target: 'proj-mos',       en: 'Mosasaurus-FaceRec: Edge Vision',      es: 'Mosasaurus-FaceRec: visión edge' },
    { code: 'OCR', color: '#A16207', target: 'proj-bill',      en: 'Bill-Analyst: Invoice OCR',            es: 'Bill-Analyst: OCR de facturas' }
  ];

  let currentLang = 'en';
  let activeFaceIdx = 0;
  let autoSpin = !(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);

  function detectInitialLang() {
    const params = new URLSearchParams(window.location.search);
    const qLang = (params.get('lang') || '').toLowerCase();
    if (qLang === 'es' || qLang === 'en') return qLang;
    try {
      const saved = localStorage.getItem('quijano_lang');
      if (saved === 'es' || saved === 'en') return saved;
    } catch (e) {}
    return 'en';
  }

  function updateSculptureCaption(idx) {
    const meta = FACE_DOMAINS[idx] || FACE_DOMAINS[0];
    const labelEl = document.getElementById('sculpt-label');
    const swatchEl = document.getElementById('sculpt-swatch');
    if (labelEl) labelEl.textContent = meta[currentLang] || meta.en;
    if (swatchEl) swatchEl.style.background = meta.color;
  }

  function syncAutoBtnLabel() {
    const autoBtn = document.getElementById('sculpt-auto');
    if (!autoBtn) return;
    const dict = TRANSLATIONS[currentLang] || TRANSLATIONS.en;
    autoBtn.textContent = autoSpin ? dict['sculpt.pause'] : dict['sculpt.resume'];
    autoBtn.setAttribute('aria-pressed', String(autoSpin));
  }

  function applyLanguage(lang) {
    const dict = TRANSLATIONS[lang] || TRANSLATIONS.en;
    currentLang = lang;
    document.documentElement.setAttribute('lang', lang);
    document.title = dict.pageTitle;

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (Object.prototype.hasOwnProperty.call(dict, key)) {
        el.innerHTML = dict[key];
      }
    });

    document.querySelectorAll('.lang-btn').forEach((btn) => {
      const active = btn.getAttribute('data-lang') === lang;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-pressed', String(active));
    });

    updateSculptureCaption(activeFaceIdx);
    syncAutoBtnLabel();

    try {
      localStorage.setItem('quijano_lang', lang);
    } catch (e) {}
  }

  // =========================================================================
  // 2. Theme Toggle (Warm Ivory Light / Charcoal Dark)
  // =========================================================================
  const themeBtn = document.getElementById('theme-toggle');
  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      const current = document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
      const next = current === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      try {
        localStorage.setItem('quijano_theme', next);
      } catch (e) {}
    });
  }

  // =========================================================================
  // 3. Language Switcher
  // =========================================================================
  document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const lang = btn.getAttribute('data-lang');
      if (lang && lang !== currentLang) {
        applyLanguage(lang);
      }
    });
  });

  // =========================================================================
  // 4. Domain Filter Tabs
  // =========================================================================
  const filterTabs = Array.from(document.querySelectorAll('.filter-tab'));
  const workCards = Array.from(document.querySelectorAll('.work-card'));
  const groupProdLabel = document.getElementById('group-prod');
  const gridProd = document.getElementById('grid-prod');
  const groupOssLabel = document.getElementById('group-oss');
  const gridOss = document.getElementById('grid-oss');

  function setFilter(category) {
    filterTabs.forEach((tab) => {
      const active = tab.getAttribute('data-filter') === category;
      tab.classList.toggle('active', active);
      tab.setAttribute('aria-selected', String(active));
    });

    workCards.forEach((card) => {
      const cats = (card.getAttribute('data-categories') || '').split(/\s+/);
      const match = category === 'all' || cats.includes(category);
      card.classList.toggle('is-hidden', !match);
      card.classList.remove('is-highlighted');
    });

    if (gridProd && groupProdLabel) {
      const visibleProd = gridProd.querySelectorAll('.work-card:not(.is-hidden)').length;
      groupProdLabel.style.display = visibleProd ? '' : 'none';
      gridProd.style.display = visibleProd ? '' : 'none';
    }
    if (gridOss && groupOssLabel) {
      const visibleOss = gridOss.querySelectorAll('.work-card:not(.is-hidden)').length;
      groupOssLabel.style.display = visibleOss ? '' : 'none';
      gridOss.style.display = visibleOss ? '' : 'none';
    }
  }

  filterTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      setFilter(tab.getAttribute('data-filter') || 'all');
    });
  });

  function jumpToTarget(targetId) {
    setFilter('all');
    if (!targetId) return;
    const targetEl = document.getElementById(targetId);
    if (targetEl) {
      targetEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
      if (targetEl.classList.contains('work-card')) {
        targetEl.classList.add('is-highlighted');
        setTimeout(() => targetEl.classList.remove('is-highlighted'), 1700);
      }
    }
  }

  // =========================================================================
  // 5. Floating 3D Megaminx (Exact Regular Dodecahedron)
  // =========================================================================
  const svgEl = document.getElementById('megaminx-svg');
  const viewportEl = document.getElementById('megaminx-viewport');
  const autoBtn = document.getElementById('sculpt-auto');
  const nextBtn = document.getElementById('sculpt-next');
  const jumpBtn = document.getElementById('sculpt-jump');

  if (svgEl && viewportEl) {
    const SVG_NS = 'http://www.w3.org/2000/svg';
    const PHI = (1 + Math.sqrt(5)) / 2;
    const INV_PHI = 1 / PHI;

    const norm3 = (v) => {
      const l = Math.hypot(v[0], v[1], v[2]) || 1;
      return [v[0] / l, v[1] / l, v[2] / l];
    };
    const dot3 = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
    const sub3 = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
    const cross3 = (a, b) => [
      a[1] * b[2] - a[2] * b[1],
      a[2] * b[0] - a[0] * b[2],
      a[0] * b[1] - a[1] * b[0]
    ];
    const lerp3 = (a, b, t) => [
      a[0] + (b[0] - a[0]) * t,
      a[1] + (b[1] - a[1]) * t,
      a[2] + (b[2] - a[2]) * t
    ];

    // Exact 20 regular dodecahedron vertices
    const rawVerts = [];
    [-1, 1].forEach((sx) => [-1, 1].forEach((sy) => [-1, 1].forEach((sz) => rawVerts.push([sx, sy, sz]))));
    [-1, 1].forEach((s1) =>
      [-1, 1].forEach((s2) => {
        rawVerts.push([0, s1 * INV_PHI, s2 * PHI]);
        rawVerts.push([s1 * INV_PHI, s2 * PHI, 0]);
        rawVerts.push([s2 * PHI, 0, s1 * INV_PHI]);
      })
    );
    const VERTS = rawVerts.map(norm3);

    // Exact 12 dual face normals: (0, ±φ, ±1), (±φ, ±1, 0), (±1, 0, ±φ)
    const rawNormals = [
      [1, 0, PHI], [-1, 0, PHI], [0, PHI, 1], [0, -PHI, 1],
      [PHI, 1, 0], [PHI, -1, 0], [-PHI, 1, 0], [-PHI, -1, 0],
      [0, PHI, -1], [0, -PHI, -1], [1, 0, -PHI], [-1, 0, -PHI]
    ];

    const DODECA_FACES = rawNormals.map((rn, idx) => {
      const n = norm3(rn);
      const ring = VERTS.slice()
        .sort((a, b) => dot3(b, n) - dot3(a, n))
        .slice(0, 5);
      const center = [
        ring.reduce((s, p) => s + p[0], 0) / 5,
        ring.reduce((s, p) => s + p[1], 0) / 5,
        ring.reduce((s, p) => s + p[2], 0) / 5
      ];
      const refProj = sub3(ring[0], [n[0] * dot3(ring[0], n), n[1] * dot3(ring[0], n), n[2] * dot3(ring[0], n)]);
      const u = norm3(refProj);
      const w = cross3(n, u);
      ring.sort((a, b) => {
        const da = sub3(a, center);
        const db = sub3(b, center);
        return Math.atan2(dot3(da, w), dot3(da, u)) - Math.atan2(dot3(db, w), dot3(db, u));
      });
      return { idx, normal: n, ring, center, meta: FACE_DOMAINS[idx] };
    });

    function rot3(v, rx, ry) {
      const cy = Math.cos(ry);
      const sy = Math.sin(ry);
      const x1 = v[0] * cy + v[2] * sy;
      const z1 = -v[0] * sy + v[2] * cy;
      const cx = Math.cos(rx);
      const sx = Math.sin(rx);
      const y2 = v[1] * cx - z1 * sx;
      const z2 = v[1] * sx + z1 * cx;
      return [x1, y2, z2];
    }

    const CX = 180;
    const CY = 160;
    const RADIUS = 122;
    const PERSP = 4.4;

    function proj2(v) {
      const d = PERSP / (PERSP - v[2]);
      return [CX + v[0] * RADIUS * d, CY - v[1] * RADIUS * d];
    }

    const fmtPts = (pts) => pts.map((p) => p[0].toFixed(1) + ',' + p[1].toFixed(1)).join(' ');

    function el(tag, attrs) {
      const node = document.createElementNS(SVG_NS, tag);
      for (const k in attrs) {
        node.setAttribute(k, attrs[k]);
      }
      return node;
    }

    const frontLayer = el('g', {});
    svgEl.appendChild(frontLayer);

    let rx = 0.40;
    let ry = -0.36;
    let vx = 0;
    let vy = 0;
    let targetRx = null;
    let targetRy = null;
    let hoveredFaceIdx = null;
    let isDragging = false;
    let dragMoved = false;
    let lastX = 0;
    let lastY = 0;

    function faceTargetAngles(normal) {
      const targetY = -Math.atan2(normal[0], normal[2]);
      const zAfterY = Math.hypot(normal[0], normal[2]);
      const targetX = Math.atan2(normal[1], zAfterY);
      return { rx: targetX, ry: targetY };
    }

    function shortestAngleDelta(from, to) {
      let d = (to - from) % (Math.PI * 2);
      if (d > Math.PI) d -= Math.PI * 2;
      if (d < -Math.PI) d += Math.PI * 2;
      return d;
    }

    function renderMegaminx() {
      frontLayer.textContent = '';

      const frontFaces = [];
      DODECA_FACES.forEach((f) => {
        const rn = rot3(f.normal, rx, ry);
        if (rn[2] <= 0.04) return;
        const rRing = f.ring.map((p) => rot3(p, rx, ry));
        const rCenter = rot3(f.center, rx, ry);
        frontFaces.push({ face: f, rn, rRing, rCenter, pts2: rRing.map(proj2) });
      });

      frontFaces.sort((a, b) => a.rCenter[2] - b.rCenter[2]);

      const frontMostIdx = frontFaces.length ? frontFaces[frontFaces.length - 1].face.idx : 0;
      const focusIdx = hoveredFaceIdx !== null ? hoveredFaceIdx : frontMostIdx;

      if (focusIdx !== activeFaceIdx) {
        activeFaceIdx = focusIdx;
        updateSculptureCaption(activeFaceIdx);
      }

      frontFaces.forEach(({ face, rn, rRing, rCenter, pts2 }) => {
        const isFocus = face.idx === focusIdx;
        const g = el('g', { class: 'sculpt-face', 'data-face': String(face.idx) });

        const baseFill = isFocus
          ? 'var(--poly-face-active)'
          : rn[2] > 0.62
          ? 'var(--poly-face-hi)'
          : rn[2] > 0.30
          ? 'var(--poly-face-mid)'
          : 'var(--poly-face-lo)';

        g.appendChild(
          el('polygon', {
            points: fmtPts(pts2),
            fill: baseFill,
            stroke: isFocus ? '#F38020' : 'var(--poly-stroke)',
            'stroke-width': isFocus ? '1.55' : '1.0',
            'stroke-linejoin': 'round'
          })
        );

        // Clean 11-facet Megaminx cut lines
        const inner3 = rRing.map((p) => lerp3(rCenter, p, 0.44));
        const inner2 = inner3.map(proj2);

        for (let k = 0; k < 5; k++) {
          const p0 = rRing[k];
          const p1 = rRing[(k + 1) % 5];
          const eA = proj2(lerp3(p0, p1, 0.28));
          const eB = proj2(lerp3(p0, p1, 0.72));
          const i0 = inner2[k];
          const i1 = inner2[(k + 1) % 5];
          const seamStroke = isFocus ? 'rgba(243, 128, 32, 0.32)' : 'var(--poly-cut)';

          g.appendChild(el('line', { x1: eA[0].toFixed(1), y1: eA[1].toFixed(1), x2: i0[0].toFixed(1), y2: i0[1].toFixed(1), stroke: seamStroke, 'stroke-width': '0.65' }));
          g.appendChild(el('line', { x1: eB[0].toFixed(1), y1: eB[1].toFixed(1), x2: i1[0].toFixed(1), y2: i1[1].toFixed(1), stroke: seamStroke, 'stroke-width': '0.65' }));
        }

        g.appendChild(
          el('polygon', {
            points: fmtPts(inner2),
            fill: isFocus ? '#F38020' : face.meta.color,
            'fill-opacity': isFocus ? '0.20' : '0.12',
            stroke: isFocus ? '#F38020' : 'var(--poly-stroke)',
            'stroke-width': isFocus ? '0.95' : '0.65',
            'stroke-opacity': isFocus ? '0.9' : '0.45',
            'stroke-linejoin': 'round'
          })
        );

        if (rn[2] > 0.36) {
          const c2 = proj2(rCenter);
          const txt = el('text', {
            x: c2[0].toFixed(1),
            y: (c2[1] + 3.4).toFixed(1),
            'text-anchor': 'middle',
            'font-family': 'IBM Plex Mono, ui-monospace, monospace',
            'font-size': isFocus ? '10.5' : '9',
            'font-weight': isFocus ? '600' : '500',
            fill: isFocus ? 'var(--accent-ink)' : 'var(--ink-2)',
            'pointer-events': 'none'
          });
          txt.textContent = face.meta.code;
          g.appendChild(txt);
        }

        g.addEventListener('pointerenter', () => {
          hoveredFaceIdx = face.idx;
        });
        g.addEventListener('pointerleave', () => {
          if (hoveredFaceIdx === face.idx) hoveredFaceIdx = null;
        });
        g.addEventListener('click', () => {
          if (dragMoved) return;
          jumpToTarget(face.meta.target);
        });

        frontLayer.appendChild(g);
      });
    }

    function tick() {
      if (targetRx !== null && targetRy !== null) {
        const dx = shortestAngleDelta(rx, targetRx);
        const dy = shortestAngleDelta(ry, targetRy);
        rx += dx * 0.14;
        ry += dy * 0.14;
        if (Math.abs(dx) < 0.004 && Math.abs(dy) < 0.004) {
          rx = targetRx;
          ry = targetRy;
          targetRx = null;
          targetRy = null;
        }
      } else if (!isDragging) {
        rx += vx;
        ry += vy;
        vx *= 0.92;
        vy *= 0.92;
        if (autoSpin && hoveredFaceIdx === null) {
          ry += 0.0034;
          rx += Math.sin(ry * 0.5) * 0.00045;
        }
      }

      rx = Math.max(-1.45, Math.min(1.45, rx));
      renderMegaminx();
      window.requestAnimationFrame(tick);
    }

    viewportEl.addEventListener('pointerdown', (e) => {
      isDragging = true;
      dragMoved = false;
      targetRx = null;
      targetRy = null;
      lastX = e.clientX;
      lastY = e.clientY;
      vx = 0;
      vy = 0;
      if (viewportEl.setPointerCapture) {
        try {
          viewportEl.setPointerCapture(e.pointerId);
        } catch (err) {}
      }
    });

    viewportEl.addEventListener('pointermove', (e) => {
      if (!isDragging) return;
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      if (Math.hypot(dx, dy) > 3) dragMoved = true;
      vy = dx * 0.0085;
      vx = dy * 0.0085;
      ry += vy;
      rx = Math.max(-1.45, Math.min(1.45, rx + vx));
      lastX = e.clientX;
      lastY = e.clientY;
    });

    const endDrag = () => {
      isDragging = false;
      setTimeout(() => {
        dragMoved = false;
      }, 40);
    };
    viewportEl.addEventListener('pointerup', endDrag);
    viewportEl.addEventListener('pointercancel', endDrag);

    if (autoBtn) {
      autoBtn.addEventListener('click', () => {
        autoSpin = !autoSpin;
        syncAutoBtnLabel();
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        const nextIdx = (activeFaceIdx + 1) % DODECA_FACES.length;
        const angles = faceTargetAngles(DODECA_FACES[nextIdx].normal);
        targetRx = angles.rx;
        targetRy = angles.ry;
        hoveredFaceIdx = null;
        autoSpin = false;
        syncAutoBtnLabel();
        activeFaceIdx = nextIdx;
        updateSculptureCaption(nextIdx);
      });
    }

    if (jumpBtn) {
      jumpBtn.addEventListener('click', () => {
        const meta = FACE_DOMAINS[activeFaceIdx] || FACE_DOMAINS[0];
        jumpToTarget(meta.target);
      });
    }

    renderMegaminx();
    window.requestAnimationFrame(tick);
  }

  // =========================================================================
  // 6. Copy Email + Print Resume + Mobile Menu
  // =========================================================================
  const copyEmailBtn = document.getElementById('copy-email-btn');
  if (copyEmailBtn) {
    copyEmailBtn.addEventListener('click', () => {
      const email = copyEmailBtn.getAttribute('data-email') || 'juandavidquijanobustos@gmail.com';
      const showCopied = () => {
        copyEmailBtn.textContent = TRANSLATIONS[currentLang]['contact.copied'];
        setTimeout(() => {
          copyEmailBtn.textContent = TRANSLATIONS[currentLang]['contact.copy'];
        }, 1600);
      };

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(email).then(showCopied).catch(() => {
          window.location.href = 'mailto:' + email;
        });
      } else {
        window.location.href = 'mailto:' + email;
      }
    });
  }

  const printBtn = document.getElementById('print-resume-btn');
  if (printBtn) {
    printBtn.addEventListener('click', () => window.print());
  }

  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const siteNav = document.getElementById('site-nav');
  if (mobileMenuBtn && siteNav) {
    mobileMenuBtn.addEventListener('click', () => {
      const isOpen = siteNav.classList.toggle('open');
      mobileMenuBtn.setAttribute('aria-expanded', String(isOpen));
    });
    siteNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        siteNav.classList.remove('open');
        mobileMenuBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  applyLanguage(detectInitialLang());
})();
