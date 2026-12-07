'use strict';

(function () {
  // =========================================================================
  // 1. Complete EN / ES Localization Dictionary
  // =========================================================================
  const TRANSLATIONS = {
    en: {
      pageTitle: 'Juan David Quijano Bustos — Forward Deployed AI Engineer | quijano.dev',
      skip: 'Skip to main content',
      'nav.systems': '01 / Systems',
      'nav.architecture': '02 / Architecture',
      'nav.resume': '03 / Resume',
      'nav.sprint': '04 / Sprint',
      'nav.contact': '05 / Contact',

      'hero.badge': 'AVAILABLE · REMOTE FDE / APPLIED AI ROLES & DEC AUTOMATION SPRINTS (EST)',
      'hero.role': 'Forward Deployed AI Engineer & Co-founder at Bentho.',
      'hero.lead':
        'Final-semester Data &amp; AI Engineering student in Tunja, Colombia (4.792/5.0 GPA, Premio Excelencia Tomasina 2025). I build multi-tenant RAG systems, on-prem GPU inference &amp; quantization pipelines, WhatsApp/CRM agents, LightGBM forecasting models, 3D Wi-Fi CSI edge sensing, and open-source AI verification tools — approaching high-dimensional engineering states with the structural discipline of a Megaminx.',
      'hero.ctaHiring': 'Resume & Hiring Info',
      'hero.ctaClient': '5-Day Automation Sprint',

      'metrics.gpa': 'GPA · 100% Scholarship',
      'metrics.lead': 'Everwood Sales ML',
      'metrics.delfin': 'Delfín Research Fellow',
      'metrics.tz': 'Tunja, CO · Remote Ready',

      'cad.title': 'MEGAMINX CAD // 12 FACES × 11',
      'cad.auto': 'Auto',
      'cad.next': 'Next',
      'cad.reset': 'Reset',
      'cad.hint': 'DRAG TO ORBIT · CLICK FACE TO OPEN',
      'cad.open': 'Open →',

      'systems.eyebrow': '01 / PRODUCTION, RESEARCH & OPEN SOURCE',
      'systems.title': '12 Systems Mapped to the Dodecahedron',
      'systems.subtitle':
        'Six production and research programs plus six standalone open-source repositories — covering Forward Deployed AI, GPU orchestration, tabular ML, NLP fellowships, wireless sensing, and developer tools.',

      'filter.all': 'All (12)',
      'filter.rag': 'AI & RAG',
      'filter.infra': 'GPU & Edge',
      'filter.ml': 'ML & Research',
      'filter.oss': 'Open Source',

      'group.prod': 'Production Deployments & Research Programs',
      'group.oss': 'Open-Source Repositories & Developer Tools',

      'p1.tag': 'F01 · Co-founder & FDE',
      'p1.title': 'Bentho — Multi-Tenant RAG & Salesbots',
      'p1.desc':
        'Co-founded and deployed end-to-end AI systems: multi-tenant RAG (<strong>Claris</strong>), WhatsApp Salesbots wired into <strong>Kommo CRM</strong> and <strong>Tienda Nube</strong>, eval suites, MCP servers, and on-prem GPU inference infrastructure.',
      'p1.clientsLabel': 'Deployed:',
      'p1.cta': 'Scope a 5-day build →',

      'p4.tag': 'F02 · GPU Infra & Living Labs',
      'p4.title': 'Hospital San Rafael × Living Labs',
      'p4.desc':
        'Developer focused on <strong>AI hardware infrastructure &amp; GPU orchestration</strong> — synchronizing local GPUs for private LLM inference, model quantization (<strong>GGUF / FP16 / int8</strong>), and fine-tuning workloads alongside Bentho\'s on-prem GPU stack.',
      'p4.note': 'Institutional collaboration · Boyacá, Colombia',

      'p3.tag': 'F03 · Technical Lead (16 Devs)',
      'p3.title': 'Proyecto Everwood — Sales Optimization ML',
      'p3.desc':
        'Served as <strong>Technical Lead of a 16-student engineering team</strong> owning data cleaning and sales-optimization ML pipelines, and personally built and delivered the final <strong>Microsoft LightGBM</strong> model predicting optimal customer messaging windows.',
      'p3.note': 'Private research · Architecture walkthrough in interview',

      'p12.tag': 'F04 · 31st Research Summer Fellow',
      'p12.title': 'Programa Delfín · Tec de Monterrey — MindTrack',
      'p12.desc':
        'Selected as a Summer Research Fellow at <strong>Tecnológico de Monterrey</strong> (31st Programa Delfín Research Summer), building the <strong>MindTrack Data Pipeline</strong> — a structured NLP and mental-health data engineering workflow for research analytics.',
      'p12.note': 'Summer Research Fellowship · MindTrack Data Pipeline',

      'p2.tag': 'F05 · Research Leader (SYNTHESIS)',
      'p2.title': 'Proyecto Tri — 3D Wi-Fi CSI Sensing',
      'p2.desc':
        'Leading wireless volumetric sensing research inside a Faraday cavity with <strong>4× ESP32-S3</strong> nodes, a <strong>Raspberry Pi</strong> edge hub, and <strong>3D Voxel Cross-Attention</strong> models to localize passive objects from Wi-Fi CSI without cameras.',

      'p5.tag': 'F06 · Researcher (SEEDIA)',
      'p5.title': 'SEEDIA — Offline Socratic Tutor (Gemma 4)',
      'p5.desc':
        'On-device quantized <strong>Gemma 4</strong> Socratic tutoring mobile application built for rural high schools without stable internet — guiding students step by step instead of returning raw answers.',
      'p5.note': 'University research · Rural STEM access',

      'p10.tag': 'F07 · Windows Port & AI CLI',
      'p10.desc':
        'Ported the Unix/macOS-only <code>headroom</code> AI CLI capacity tracker &amp; rotator to native Windows (<code>fcntl_compat.py</code> via <code>msvcrt.locking</code>, Windows Keyring, PowerShell installer) and added <strong>Grok (SuperGrok)</strong> &amp; <strong>Google Antigravity</strong> tracking, conversation-preserving <code>share-history</code> rotation, multi-seat org fingerprinting, and a live spend-velocity dashboard.',

      'p11.tag': 'F08 · News Verification',
      'p11.desc':
        'Evidence-grounded news and claim verification engine (Python + FastAPI) with entity-conflict deduplication, zero-LLM query expansion, live URL redirect validation, two-stage geographic + LLM stance verification, bilingual (EN/ES) verdict aggregation, and index-cited logical fallacy analysis.',

      'p6.tag': 'F09 · Citation Evals',
      'p6.desc':
        'Zero-dependency Python library for deterministic quote verification across accents and punctuation, multi-tier Whisper/Parakeet <code>[start–end s]</code> transcript timestamp alignment, strict closed JSON-schema extraction, and cooldown-aware fallback chains.',

      'p7.tag': 'F10 · Audio Microservice',
      'p7.desc':
        'PyTorch-free FastAPI + Docker Speech-to-Text microservice combining <strong>ONNX Parakeet</strong> with <strong>Silero VAD</strong> anti-hallucination gating, in-memory ffmpeg 16kHz PCM normalization, async backpressure control, and Prometheus <code>/metrics</code>.',

      'p8.tag': 'F11 · Edge-Cloud Vision',
      'p8.desc':
        'Hybrid edge-cloud facial recognition and real-time tracking system combining <strong>YOLOv8 / DeepFace</strong> with containerized <strong>Docker</strong> workers, <strong>Redis</strong> state persistence, and low-latency <strong>MQTT</strong> dispatch to physical actuators.',

      'p9.tag': 'F12 · Document OCR',
      'p9.desc':
        'Automated invoice OCR and financial extraction workflow that parses unstructured PDFs and images into normalized tabular records for accounting analytics and downstream ETL jobs.',

      'arch.eyebrow': '02 / ENGINEERING ARCHITECTURE',
      'arch.title': 'Six-Domain Modular Stack',
      'arch.subtitle':
        'Solving high-order twisty puzzles like the Megaminx builds a clear engineering habit: inspect the full state space first, decompose sub-structures cleanly, and keep execution minimal.',

      'face.blue.title': 'AI Agents, RAG & Verification',
      'face.blue.desc':
        'Multi-tenant retrieval, evidence-grounded claim verification, literal quote alignment, MCP tool servers, and deterministic pytest evals.',
      'face.red.title': 'GPU Orchestration & Local LLMs',
      'face.red.desc':
        'Synchronizing on-prem GPUs for private LLM inference, model quantization (GGUF/FP16/int8), fine-tuning workloads, and offline Gemma 4 apps.',
      'face.green.title': 'Data Engineering & Tabular ML',
      'face.green.desc':
        'Leading multi-developer data cleaning pipelines, NLP data engineering (MindTrack), SQL optimization, LightGBM sales optimization, and BI reporting.',
      'face.orange.title': 'Forward Deployed Automation',
      'face.orange.desc':
        'Working directly with commercial and clinical teams to wire WhatsApp Salesbots, Kommo CRM, Tienda Nube webhooks, and OCR pipelines into production.',
      'face.yellow.title': 'Edge AI & Signal Processing',
      'face.yellow.desc':
        'Hardware-software systems linking ESP32-S3 microcontrollers, RF Wi-Fi CSI capture, PyTorch-free ONNX STT inference, and MQTT vision loops.',
      'face.slate.title': 'Systems Porting & Tech Leadership',
      'face.slate.desc':
        'Native Windows/Unix systems porting, leading 16-student ML delivery (Everwood), directing SYNTHESIS research, and shipping under strict deadlines.',

      'resume.eyebrow': '03 / FOR HIRING MANAGERS (FDE / APPLIED AI)',
      'resume.title': 'Resume Summary',
      'resume.subtitle':
        'Factual overview formatted for engineering managers and technical recruiters. Print or export as a clean 1-page PDF directly from the browser.',
      'resume.print': 'Print / Save PDF',
      'resume.emailCta': 'Email for Interview',
      'resume.expTitle': 'Experience & Research',
      'resume.exp1Role': 'Co-founder & Forward Deployed AI Engineer',
      'resume.exp1b1':
        'Built and deployed multi-tenant RAG (Claris), WhatsApp Salesbots, Kommo CRM & Tienda Nube integrations, eval suites, MCP servers, and on-prem GPU inference infrastructure.',
      'resume.exp1b2':
        'Delivered production systems with Kebelle, Hospital San Rafael, Lex & Asociados, Meridian Capital, and Núcleo Educación.',
      'resume.expGpuRole': 'AI Hardware & GPU Orchestration Developer',
      'resume.expGpub1':
        'Managed and synchronized local GPUs for private LLM inference, model quantization (GGUF/FP16/int8), and fine-tuning workloads supporting healthcare AI workflows.',
      'resume.expEverRole': 'Technical Lead (16-Student Team)',
      'resume.expEverb1':
        'Led a 16-student engineering team covering data cleaning and sales-optimization ML modeling; personally engineered and delivered the final Microsoft LightGBM model for optimal messaging windows.',
      'resume.expDelfinRole': '31st Research Summer Fellow',
      'resume.expDelfinb1':
        'Built the <strong>MindTrack Data Pipeline</strong> — an NLP and mental-health data engineering pipeline developed during the 31st Programa Delfín Summer Research Fellowship.',
      'resume.exp2Role': 'Research Leader & ML Researcher',
      'resume.exp2b1':
        'Directing Proyecto Tri 3D Wi-Fi CSI volumetric sensing (4× ESP32-S3, Raspberry Pi, Faraday cavity, 3D Voxel Cross-Attention; <code>triceraptor-Usta</code>) and building SEEDIA\'s offline quantized Gemma 4 tutor for rural schools.',

      'resume.eduTitle': 'Education & Honors',
      'resume.edu1Title': 'B.S. in Data & AI Engineering',
      'resume.edu1Date': 'Final Semesters',
      'resume.honorGpa': 'GPA 4.792 / 5.0',
      'resume.honorSchol': '100% Scholarship',
      'resume.honorAward': 'Excelencia Tomasina 2025',
      'resume.edu2Title': 'Systems Technician (Técnico en Sistemas)',
      'resume.compTitle': 'Competitions, Community & Languages',
      'resume.hack1':
        '<strong>Data Cleaning &amp; Normalization Hackathon</strong>: complex dataset repair and quality assurance under time pressure.',
      'resume.hack2':
        '<strong>Competitive Programming Hackathon</strong>: algorithmic problem solving and runtime efficiency.',
      'resume.comm1':
        '<strong>Community &amp; Events</strong>: PlatziConf Bogotá (Aug 2026), University AI Safety Keynote (Nov 2026), Python tutoring &amp; IEEE WIE STEM workshops.',
      'resume.langLine':
        '<strong>Languages</strong>: Spanish (Native) · English (B1-High, clear written and technical collaboration for US/LATAM EST teams).',

      'sprint.eyebrow': '04 / FOR BUSINESSES & FOUNDERS (LATAM / REMOTE)',
      'sprint.title': '5-Day AI & WhatsApp Automation Sprint',
      'sprint.lead':
        'Need a working automation in production this month instead of a consulting deck? I ship focused, fixed-scope AI workflows in five business days with clean handoff and full ownership of your code.',
      'sprint.d1':
        '<strong>WhatsApp Sales &amp; Support Agents</strong> wired directly to Kommo CRM, Google Sheets, or Tienda Nube.',
      'sprint.d2':
        '<strong>Grounded RAG Knowledge Assistants</strong> built over your PDFs, catalogs, and policies with source citations.',
      'sprint.d3':
        '<strong>Invoice &amp; Document OCR Pipelines</strong> extracting structured fields straight into accounting or CRM tools.',
      'sprint.s1Title': 'Audit & Technical Spec',
      'sprint.s1Desc': 'Map the bottleneck, define measurable outcomes, and lock a 5-day build scope.',
      'sprint.s2Title': 'Build, Integrate & Test',
      'sprint.s2Desc': 'Implement the agent or pipeline, connect WhatsApp/CRM webhooks, and test edge cases.',
      'sprint.s3Title': 'Production Deploy & Handoff',
      'sprint.s3Desc': 'Live deployment with logs, runbook documentation, and 100% repo ownership.',
      'sprint.waCta': 'Message on WhatsApp ↗',
      'sprint.emailCta': 'Book via Email',
      'sprint.footnote': 'DIRECT ENGINEERING · EN / ES · DECEMBER AVAILABILITY OPEN',

      'contact.eyebrow': '05 / DIRECT CONTACT',
      'contact.title': 'Get in Touch',
      'contact.subtitle':
        'Hiring for a Junior FDE / Applied AI role, or looking to ship a concrete automation workflow? Reach out directly.',
      'contact.emailLabel': 'EMAIL',
      'contact.copy': 'Copy address',
      'contact.copied': 'Copied',
      'contact.ghHint': 'Open-source repos & research code',
      'contact.liValue': 'Juan David Quijano Bustos ↗',
      'contact.liHint': 'Background, honors & messages',
      'contact.waHint': 'Fastest channel for automation sprints',

      'footer.note': 'Static HTML, CSS & ES6 JS · Built for Cloudflare Pages',
      'footer.source': 'Source on GitHub ↗'
    },

    es: {
      pageTitle: 'Juan David Quijano Bustos — Ingeniero de IA Forward Deployed | quijano.dev',
      skip: 'Saltar al contenido principal',
      'nav.systems': '01 / Sistemas',
      'nav.architecture': '02 / Arquitectura',
      'nav.resume': '03 / Hoja de Vida',
      'nav.sprint': '04 / Sprint',
      'nav.contact': '05 / Contacto',

      'hero.badge': 'DISPONIBLE · ROLES FDE / IA APLICADA REMOTOS Y SPRINTS DE AUTOMATIZACIÓN (EST)',
      'hero.role': 'Ingeniero de IA Forward Deployed y Co-fundador en Bentho.',
      'hero.lead':
        'Estudiante de últimos semestres de Ingeniería de Datos e IA en Tunja, Colombia (promedio 4.792/5.0, Premio Excelencia Tomasina 2025). Construyo sistemas RAG multi-tenant, infraestructura GPU on-prem para inferencia y cuantización, agentes en WhatsApp/CRM, modelos LightGBM de optimización de ventas, sensado 3D Wi-Fi CSI y herramientas open-source de verificación — abordando sistemas complejos con la disciplina estructural de un Megaminx.',
      'hero.ctaHiring': 'Hoja de Vida y Perfil',
      'hero.ctaClient': 'Sprint de Automatización (5 Días)',

      'metrics.gpa': 'Promedio · Beca 100%',
      'metrics.lead': 'Líder ML Everwood',
      'metrics.delfin': 'Verano Delfín Tec MTY',
      'metrics.tz': 'Tunja, CO · Remoto EST',

      'cad.title': 'MEGAMINX CAD // 12 CARAS × 11',
      'cad.auto': 'Auto',
      'cad.next': 'Sig.',
      'cad.reset': 'Reset',
      'cad.hint': 'ARRASTRA PARA ROTAR · CLIC EN CARA',
      'cad.open': 'Ver →',

      'systems.eyebrow': '01 / PRODUCCIÓN, INVESTIGACIÓN Y OPEN SOURCE',
      'systems.title': '12 Sistemas Mapeados al Dodecaedro',
      'systems.subtitle':
        'Seis programas en producción e investigación más seis repositorios open-source — abarcando IA Forward Deployed, orquestación GPU, ML tabular, investigación NLP, sensado inalámbrico y herramientas para desarrolladores.',

      'filter.all': 'Todos (12)',
      'filter.rag': 'IA y RAG',
      'filter.infra': 'GPU y Edge',
      'filter.ml': 'ML e Inv.',
      'filter.oss': 'Open Source',

      'group.prod': 'Despliegues en Producción y Programas de Investigación',
      'group.oss': 'Repositorios Open Source y Herramientas de Desarrollo',

      'p1.tag': 'F01 · Co-fundador & FDE',
      'p1.title': 'Bentho — RAG Multi-Tenant y Salesbots',
      'p1.desc':
        'Co-fundé y desplegué sistemas de IA de punta a punta: RAG multi-tenant (<strong>Claris</strong>), Salesbots en WhatsApp integrados con <strong>Kommo CRM</strong> y <strong>Tienda Nube</strong>, suites de evaluación, servidores MCP e infraestructura GPU local.',
      'p1.clientsLabel': 'Clientes:',
      'p1.cta': 'Cotizar sprint de 5 días →',

      'p4.tag': 'F02 · Infra GPU y Living Labs',
      'p4.title': 'Hospital San Rafael × Living Labs',
      'p4.desc':
        'Desarrollador enfocado en <strong>infraestructura de hardware IA y orquestación de GPUs</strong> — sincronizando GPUs locales para inferencia privada de LLMs, cuantización de modelos (<strong>GGUF / FP16 / int8</strong>) y cargas de fine-tuning junto al stack on-prem de Bentho.',
      'p4.note': 'Colaboración institucional · Boyacá, Colombia',

      'p3.tag': 'F03 · Líder Técnico (16 Devs)',
      'p3.title': 'Proyecto Everwood — ML de Optimización de Ventas',
      'p3.desc':
        '<strong>Líder Técnico de un equipo de 16 estudiantes</strong> a cargo de la limpieza de datos y modelado ML para optimización de ventas, además de construir y entregar personalmente el modelo final <strong>Microsoft LightGBM</strong> para ventanas óptimas de mensajería.',
      'p3.note': 'Investigación privada · Arquitectura disponible en entrevista',

      'p12.tag': 'F04 · XXXI Verano de Investigación',
      'p12.title': 'Programa Delfín · Tec de Monterrey — MindTrack',
      'p12.desc':
        'Seleccionado como investigador de verano en el <strong>Tecnológico de Monterrey</strong> (XXXI Verano de la Investigación Científica Programa Delfín), desarrollando el <strong>MindTrack Data Pipeline</strong> — un flujo de ingeniería de datos y NLP aplicado a salud mental.',
      'p12.note': 'Estancia de Investigación de Verano · MindTrack Data Pipeline',

      'p2.tag': 'F05 · Líder de Investigación (SYNTHESIS)',
      'p2.title': 'Proyecto Tri — Sensado 3D Wi-Fi CSI',
      'p2.desc':
        'Dirección de investigación en sensado volumétrico inalámbrico dentro de una cavidad de Faraday con <strong>4× ESP32-S3</strong>, hub <strong>Raspberry Pi</strong> y modelos <strong>3D Voxel Cross-Attention</strong> para localizar objetos pasivos mediante Wi-Fi CSI sin cámaras.',

      'p5.tag': 'F06 · Investigador (SEEDIA)',
      'p5.title': 'SEEDIA — Tutor Socrático Offline (Gemma 4)',
      'p5.desc':
        'Aplicación móvil con <strong>Gemma 4</strong> cuantizado en dispositivo para colegios rurales sin internet estable — guiando a estudiantes paso a paso con método socrático en lugar de entregar respuestas directas.',
      'p5.note': 'Investigación universitaria · Acceso STEM rural',

      'p10.tag': 'F07 · Port a Windows y CLI IA',
      'p10.desc':
        'Porté a Windows nativo el monitor y rotador de cuota CLI <code>headroom</code> (antes solo Unix/macOS: <code>fcntl_compat.py</code> con <code>msvcrt.locking</code>, Windows Keyring, instalador PowerShell) y añadí soporte para <strong>Grok (SuperGrok)</strong> y <strong>Google Antigravity</strong>, rotación preservando conversación (<code>share-history</code>), huella multi-org y dashboard en vivo de velocidad de consumo.',

      'p11.tag': 'F08 · Verificador de Noticias',
      'p11.desc':
        'Motor de verificación de noticias y afirmaciones basado en evidencia (Python + FastAPI) con deduplicación por conflicto de entidades, expansión de consultas sin LLM, validación de redirecciones URL en vivo, verificación geográfica + postura en dos etapas, veredictos bilingües (EN/ES) y análisis de falacias citando fuentes.',

      'p6.tag': 'F09 · Evals de Citas',
      'p6.desc':
        'Librería Python sin dependencias externas para verificación determinista de citas (normalizando tildes y puntuación), alineación exacta a marcas de tiempo <code>[inicio–fin s]</code> de Whisper/Parakeet, extracción con esquema JSON cerrado y cadenas de respaldo con cooldown.',

      'p7.tag': 'F10 · Microservicio de Audio',
      'p7.desc':
        'Microservicio FastAPI + Docker de Speech-to-Text sin PyTorch que combina <strong>ONNX Parakeet</strong> con filtro anti-alucinaciones <strong>Silero VAD</strong>, normalización ffmpeg en memoria (16kHz PCM), control de concurrencia asíncrono y métricas Prometheus en <code>/metrics</code>.',

      'p8.tag': 'F11 · Visión Edge-Cloud',
      'p8.desc':
        'Plataforma híbrida de reconocimiento facial y rastreo en tiempo real que integra <strong>YOLOv8 / DeepFace</strong> con contenedores <strong>Docker</strong>, persistencia en <strong>Redis</strong> y envío de eventos por <strong>MQTT</strong> de baja latencia a actuadores físicos.',

      'p9.tag': 'F12 · OCR Documental',
      'p9.desc':
        'Flujo automatizado de OCR de facturas y extracción financiera que convierte PDFs e imágenes no estructuradas en tablas normalizadas listas para contabilidad y procesos ETL.',

      'arch.eyebrow': '02 / ARQUITECTURA DE INGENIERÍA',
      'arch.title': 'Stack Modular en Seis Dominios',
      'arch.subtitle':
        'Resolver rompecabezas de alto orden como el Megaminx forma un hábito concreto de ingeniería: inspeccionar primero el espacio de estados, descomponer subestructuras y mantener la ejecución mínima.',

      'face.blue.title': 'Agentes IA, RAG y Verificación',
      'face.blue.desc':
        'Recuperación multi-tenant, verificación de afirmaciones con evidencia, alineación literal de citas, servidores MCP y evaluaciones deterministas en pytest.',
      'face.red.title': 'Orquestación GPU y LLMs Locales',
      'face.red.desc':
        'Sincronización de GPUs on-prem para inferencia privada de LLMs, cuantización de modelos (GGUF/FP16/int8), cargas de fine-tuning y apps offline con Gemma 4.',
      'face.green.title': 'Ingeniería de Datos y ML Tabular',
      'face.green.desc':
        'Dirección de equipos de limpieza de datos, ingeniería de datos NLP (MindTrack), optimización SQL, LightGBM para optimización de ventas y analítica BI.',
      'face.orange.title': 'Automatización Forward Deployed',
      'face.orange.desc':
        'Trabajo directo con equipos comerciales y clínicos para llevar Salesbots de WhatsApp, Kommo CRM, webhooks de Tienda Nube y pipelines OCR a producción.',
      'face.yellow.title': 'Edge AI y Procesamiento de Señales',
      'face.yellow.desc':
        'Sistemas hardware-software conectando microcontroladores ESP32-S3, captura RF Wi-Fi CSI, inferencia STT ONNX sin PyTorch y lazos de visión MQTT.',
      'face.slate.title': 'Portabilidad y Liderazgo Técnico',
      'face.slate.desc':
        'Portabilidad nativa Windows/Unix, liderazgo de entregas ML con 16 estudiantes (Everwood), dirección del semillero SYNTHESIS y ejecución bajo fechas límite.',

      'resume.eyebrow': '03 / PARA HIRING MANAGERS (FDE / IA APLICADA)',
      'resume.title': 'Resumen de Hoja de Vida',
      'resume.subtitle':
        'Resumen directo y verificable para líderes de ingeniería y reclutadores técnicos. Imprime o guarda como PDF de 1 página desde el navegador.',
      'resume.print': 'Imprimir / Guardar PDF',
      'resume.emailCta': 'Escribir para Entrevista',
      'resume.expTitle': 'Experiencia e Investigación',
      'resume.exp1Role': 'Co-fundador e Ingeniero de IA Forward Deployed',
      'resume.exp1b1':
        'Arquitectura y despliegue de RAG multi-tenant (Claris), Salesbots de WhatsApp, integraciones con Kommo CRM y Tienda Nube, evals, servidores MCP e infraestructura GPU local.',
      'resume.exp1b2':
        'Entrega de sistemas en producción con Kebelle, Hospital San Rafael, Lex & Asociados, Meridian Capital y Núcleo Educación.',
      'resume.expGpuRole': 'Desarrollador de Hardware IA y Orquestación GPU',
      'resume.expGpub1':
        'Gestión y sincronización de GPUs locales para inferencia privada de LLMs, cuantización (GGUF/FP16/int8) y fine-tuning en flujos de IA para salud.',
      'resume.expEverRole': 'Líder Técnico (Equipo de 16 Estudiantes)',
      'resume.expEverb1':
        'Dirección de un equipo de 16 estudiantes en limpieza de datos y modelado ML para optimización de ventas; autor del modelo final Microsoft LightGBM entregado para ventanas óptimas de mensajería.',
      'resume.expDelfinRole': 'Investigador XXXI Verano Científico',
      'resume.expDelfinb1':
        'Desarrollo del <strong>MindTrack Data Pipeline</strong> — flujo de ingeniería de datos y NLP en salud mental durante el XXXI Verano de Investigación Programa Delfín.',
      'resume.exp2Role': 'Líder e Investigador ML',
      'resume.exp2b1':
        'Dirección del sensado 3D Wi-Fi CSI en Proyecto Tri (4× ESP32-S3, Raspberry Pi, cavidad de Faraday, 3D Voxel Cross-Attention; <code>triceraptor-Usta</code>) y desarrollo del tutor offline Gemma 4 en SEEDIA.',

      'resume.eduTitle': 'Educación y Distinciones',
      'resume.edu1Title': 'Ingeniería de Datos e Inteligencia Artificial',
      'resume.edu1Date': 'Últimos Semestres',
      'resume.honorGpa': 'Promedio 4.792 / 5.0',
      'resume.honorSchol': 'Beca 100%',
      'resume.honorAward': 'Excelencia Tomasina 2025',
      'resume.edu2Title': 'Técnico en Sistemas',
      'resume.compTitle': 'Competencias, Comunidad e Idiomas',
      'resume.hack1':
        '<strong>Hackathon de Limpieza y Normalización de Datos</strong>: depuración de datasets complejos y calidad de datos bajo presión.',
      'resume.hack2':
        '<strong>Hackathon de Programación Competitiva</strong>: resolución algorítmica y eficiencia de ejecución.',
      'resume.comm1':
        '<strong>Comunidad y Eventos</strong>: PlatziConf Bogotá (Ago 2026), Ponencia Universitaria de AI Safety (Nov 2026), tutorías de Python y talleres STEM en IEEE WIE.',
      'resume.langLine':
        '<strong>Idiomas</strong>: Español (Nativo) · Inglés (B1-Alto, colaboración escrita y técnica lista para equipos remotos EST).',

      'sprint.eyebrow': '04 / PARA EMPRESAS Y EMPRENDEDORES (COLOMBIA / LATAM)',
      'sprint.title': 'Sprint de 5 Días: Automatización IA y WhatsApp',
      'sprint.lead':
        '¿Necesitas una automatización funcionando en producción este mes y no una presentación de consultoría? Entrego flujos de IA con alcance cerrado en cinco días hábiles, documentación clara y propiedad total del código.',
      'sprint.d1':
        '<strong>Agentes de Ventas y Soporte en WhatsApp</strong> conectados directo a Kommo CRM, Google Sheets o Tienda Nube.',
      'sprint.d2':
        '<strong>Asistentes RAG de Conocimiento</strong> sobre tus PDFs, catálogos y políticas, con citas verificables.',
      'sprint.d3':
        '<strong>Pipelines OCR de Facturas y Documentos</strong> que extraen campos estructurados directo a contabilidad o CRM.',
      'sprint.s1Title': 'Auditoría y Especificación',
      'sprint.s1Desc': 'Mapeamos el cuello de botella, definimos metas medibles y cerramos el alcance de 5 días.',
      'sprint.s2Title': 'Construcción, Integración y Pruebas',
      'sprint.s2Desc': 'Desarrollo del agente o pipeline, conexión de webhooks de WhatsApp/CRM y pruebas en casos borde.',
      'sprint.s3Title': 'Despliegue y Entrega Total',
      'sprint.s3Desc': 'Salida a producción con logs, guía operativa y 100% de propiedad del repositorio.',
      'sprint.waCta': 'Escribir por WhatsApp ↗',
      'sprint.emailCta': 'Agendar por Correo',
      'sprint.footnote': 'INGENIERÍA DIRECTA · ES / EN · CUPOS ABIERTOS EN DICIEMBRE',

      'contact.eyebrow': '05 / CONTACTO DIRECTO',
      'contact.title': 'Conversemos',
      'contact.subtitle':
        '¿Buscas un Ingeniero de IA Forward Deployed / Applied AI para tu equipo, o quieres automatizar un proceso concreto? Escríbeme directo.',
      'contact.emailLabel': 'CORREO',
      'contact.copy': 'Copiar correo',
      'contact.copied': 'Copiado',
      'contact.ghHint': 'Repositorios open-source y código de investigación',
      'contact.liValue': 'Juan David Quijano Bustos ↗',
      'contact.liHint': 'Trayectoria, distinciones y mensajes',
      'contact.waHint': 'Canal más rápido para sprints de automatización',

      'footer.note': 'HTML, CSS y JS estático · Listo para Cloudflare Pages',
      'footer.source': 'Código en GitHub ↗'
    }
  };

  // 12 Megaminx Faces -> Exact 1-to-1 Mapping to All 12 Engineering Cards
  const FACE_DOMAINS = [
    { id: '01', code: 'RAG', color: '#F38020', target: 'proj-bentho',    en: '01 / BENTHO FDE & RAG',          es: '01 / BENTHO FDE Y RAG' },
    { id: '02', code: 'GPU', color: '#D93832', target: 'proj-hospital',  en: '02 / GPU INFRA & SAN RAFAEL',    es: '02 / INFRA GPU Y SAN RAFAEL' },
    { id: '03', code: 'ML',  color: '#2F8F46', target: 'proj-everwood',  en: '03 / EVERWOOD ML (16-DEV LEAD)', es: '03 / EVERWOOD ML (LÍDER 16)' },
    { id: '04', code: 'TEC', color: '#1E88E5', target: 'proj-delfin',    en: '04 / DELFÍN TEC MONTERREY',      es: '04 / DELFÍN TEC MONTERREY' },
    { id: '05', code: 'CSI', color: '#EA580C', target: 'proj-tri',       en: '05 / PROYECTO TRI WI-FI CSI',    es: '05 / PROYECTO TRI WI-FI CSI' },
    { id: '06', code: 'LLM', color: '#CA8A04', target: 'proj-seedia',    en: '06 / SEEDIA OFFLINE GEMMA 4',    es: '06 / SEEDIA GEMMA 4 OFFLINE' },
    { id: '07', code: 'CLI', color: '#18181B', target: 'proj-headroom',  en: '07 / HEADROOM WINDOWS PORT',     es: '07 / HEADROOM PORT WINDOWS' },
    { id: '08', code: 'VER', color: '#BE123C', target: 'proj-factcheck', en: '08 / FACTCHECK-LENS',            es: '08 / FACTCHECK-LENS' },
    { id: '09', code: 'EVL', color: '#2563EB', target: 'proj-citelens',  en: '09 / CITE-LENS EVALS',           es: '09 / CITE-LENS EVALS' },
    { id: '10', code: 'STT', color: '#D97706', target: 'proj-voxcube',   en: '10 / VOXCUBE-STT ONNX',          es: '10 / VOXCUBE-STT ONNX' },
    { id: '11', code: 'CV',  color: '#15803D', target: 'proj-mos',       en: '11 / MOSASAURUS FACEREC',        es: '11 / MOSASAURUS FACEREC' },
    { id: '12', code: 'OCR', color: '#A16207', target: 'proj-bill',      en: '12 / BILL-ANALYST OCR',          es: '12 / BILL-ANALYST OCR' }
  ];

  let currentLang = 'en';
  let activeFaceIdx = 0;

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

  function updateFaceReadout(idx) {
    const meta = FACE_DOMAINS[idx] || FACE_DOMAINS[0];
    const labelEl = document.getElementById('cad-face-label');
    const swatchEl = document.getElementById('cad-face-swatch');
    const countEl = document.getElementById('cad-face-count');
    if (labelEl) labelEl.textContent = meta[currentLang] || meta.en;
    if (swatchEl) swatchEl.style.background = meta.color;
    if (countEl) countEl.textContent = (currentLang === 'es' ? 'CARA ' : 'FACE ') + meta.id + ' / 12';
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

    updateFaceReadout(activeFaceIdx);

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
  // 5. Exact Mathematical 3D Megaminx (Regular Dodecahedron CAD Blueprint)
  // =========================================================================
  const svgEl = document.getElementById('megaminx-svg');
  const viewportEl = document.getElementById('megaminx-viewport');
  const anglesEl = document.getElementById('cad-angles');
  const autoBtn = document.getElementById('cad-auto');
  const nextBtn = document.getElementById('cad-next');
  const resetBtn = document.getElementById('cad-reset');
  const jumpBtn = document.getElementById('cad-jump');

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

    // Exact 20 dodecahedron vertices (unit sphere)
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

    // Exact 12 face normals dual to the 20 dodecahedron vertices: (0, ±φ, ±1), (±φ, ±1, 0), (±1, 0, ±φ)
    // Ordered so F01 starts front-center on initial load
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

    const CX = 190;
    const CY = 166;
    const RADIUS = 104;
    const PERSP = 4.25;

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

    // Build static CAD compass reticle layer + dynamic back/front layers
    const reticleLayer = el('g', { 'pointer-events': 'none' });
    reticleLayer.appendChild(el('circle', { cx: CX, cy: CY, r: RADIUS + 24, fill: 'none', stroke: 'var(--cad-reticle)', 'stroke-width': '1', 'stroke-dasharray': '2 4' }));
    reticleLayer.appendChild(el('line', { x1: CX - RADIUS - 32, y1: CY, x2: CX - RADIUS - 20, y2: CY, stroke: 'var(--cad-cut)', 'stroke-width': '1' }));
    reticleLayer.appendChild(el('line', { x1: CX + RADIUS + 20, y1: CY, x2: CX + RADIUS + 32, y2: CY, stroke: 'var(--cad-cut)', 'stroke-width': '1' }));
    reticleLayer.appendChild(el('line', { x1: CX, y1: CY - RADIUS - 30, x2: CX, y2: CY - RADIUS - 20, stroke: 'var(--cad-cut)', 'stroke-width': '1' }));
    reticleLayer.appendChild(el('line', { x1: CX, y1: CY + RADIUS + 20, x2: CX, y2: CY + RADIUS + 30, stroke: 'var(--cad-cut)', 'stroke-width': '1' }));

    const backLayer = el('g', { 'pointer-events': 'none' });
    const frontLayer = el('g', {});
    svgEl.appendChild(reticleLayer);
    svgEl.appendChild(backLayer);
    svgEl.appendChild(frontLayer);

    // Camera state
    const DEFAULT_RX = 0.42;
    const DEFAULT_RY = -0.34;
    let rx = DEFAULT_RX;
    let ry = DEFAULT_RY;
    let vx = 0;
    let vy = 0;
    let targetRx = null;
    let targetRy = null;
    let hoveredFaceIdx = null;
    let isDragging = false;
    let dragMoved = false;
    let lastX = 0;
    let lastY = 0;
    const prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let autoSpin = !prefersReduced;

    if (autoBtn && prefersReduced) {
      autoBtn.classList.remove('active');
      autoBtn.setAttribute('aria-pressed', 'false');
    }

    function faceTargetAngles(normal) {
      // Solve for ry, rx that rotates `normal` to [0, 0, 1]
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
      backLayer.textContent = '';
      frontLayer.textContent = '';

      const frontFaces = [];

      DODECA_FACES.forEach((f) => {
        const rn = rot3(f.normal, rx, ry);
        const rRing = f.ring.map((p) => rot3(p, rx, ry));
        const rCenter = rot3(f.center, rx, ry);
        const pts2 = rRing.map(proj2);

        if (rn[2] <= 0.03) {
          backLayer.appendChild(
            el('polygon', {
              points: fmtPts(pts2),
              fill: 'none',
              stroke: 'var(--cad-back)',
              'stroke-width': '0.9',
              'stroke-dasharray': '2.5 3'
            })
          );
        } else {
          frontFaces.push({ face: f, rn, rRing, rCenter, pts2 });
        }
      });

      frontFaces.sort((a, b) => a.rCenter[2] - b.rCenter[2]);

      const frontMostIdx = frontFaces.length ? frontFaces[frontFaces.length - 1].face.idx : 0;
      const focusIdx = hoveredFaceIdx !== null ? hoveredFaceIdx : frontMostIdx;

      if (focusIdx !== activeFaceIdx) {
        activeFaceIdx = focusIdx;
        updateFaceReadout(activeFaceIdx);
      }

      frontFaces.forEach(({ face, rn, rRing, rCenter, pts2 }) => {
        const isFocus = face.idx === focusIdx;
        const g = el('g', { class: 'cad-face', 'data-face': String(face.idx) });

        // Outer pentagonal face
        g.appendChild(
          el('polygon', {
            points: fmtPts(pts2),
            fill: isFocus ? 'var(--cad-paper-active)' : 'var(--cad-paper)',
            'fill-opacity': '0.95',
            stroke: isFocus ? '#F38020' : 'var(--cad-stroke)',
            'stroke-width': isFocus ? '1.6' : '1.05',
            'stroke-linejoin': 'round'
          })
        );

        // Exact Megaminx 11-facet inner pentagon + 10 cut hairlines
        const inner3 = rRing.map((p) => lerp3(rCenter, p, 0.44));
        const inner2 = inner3.map(proj2);

        for (let k = 0; k < 5; k++) {
          const p0 = rRing[k];
          const p1 = rRing[(k + 1) % 5];
          const eA = proj2(lerp3(p0, p1, 0.28));
          const eB = proj2(lerp3(p0, p1, 0.72));
          const i0 = inner2[k];
          const i1 = inner2[(k + 1) % 5];
          const cutStroke = isFocus ? '#F38020' : 'var(--cad-cut)';
          const cutOp = isFocus ? '0.52' : '0.42';

          g.appendChild(el('line', { x1: eA[0].toFixed(1), y1: eA[1].toFixed(1), x2: i0[0].toFixed(1), y2: i0[1].toFixed(1), stroke: cutStroke, 'stroke-width': '0.7', 'stroke-opacity': cutOp }));
          g.appendChild(el('line', { x1: eB[0].toFixed(1), y1: eB[1].toFixed(1), x2: i1[0].toFixed(1), y2: i1[1].toFixed(1), stroke: cutStroke, 'stroke-width': '0.7', 'stroke-opacity': cutOp }));
        }

        // Inner Megaminx center pentagon with restrained blueprint index tint
        g.appendChild(
          el('polygon', {
            points: fmtPts(inner2),
            fill: isFocus ? '#F38020' : face.meta.color,
            'fill-opacity': isFocus ? '0.20' : '0.11',
            stroke: isFocus ? '#F38020' : 'var(--cad-stroke)',
            'stroke-width': isFocus ? '1' : '0.75',
            'stroke-linejoin': 'round'
          })
        );

        // Monospace domain code centered on well-angled faces
        if (rn[2] > 0.32) {
          const c2 = proj2(rCenter);
          const txt = el('text', {
            x: c2[0].toFixed(1),
            y: (c2[1] + 3.5).toFixed(1),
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

      if (anglesEl) {
        const degX = ((rx * 180) / Math.PI).toFixed(1);
        const degY = (((ry * 180) / Math.PI) % 360).toFixed(1);
        anglesEl.textContent = 'θ ' + (Number(degX) >= 0 ? '+' : '') + degX + '° · φ ' + (Number(degY) >= 0 ? '+' : '') + degY + '°';
      }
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
          ry += 0.0038;
          rx += Math.sin(ry * 0.5) * 0.0005;
        }
      }

      rx = Math.max(-1.45, Math.min(1.45, rx));
      renderMegaminx();
      window.requestAnimationFrame(tick);
    }

    // Pointer drag orbit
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

    // CAD Control Buttons
    if (autoBtn) {
      autoBtn.addEventListener('click', () => {
        autoSpin = !autoSpin;
        autoBtn.classList.toggle('active', autoSpin);
        autoBtn.setAttribute('aria-pressed', String(autoSpin));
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
        if (autoBtn) {
          autoBtn.classList.remove('active');
          autoBtn.setAttribute('aria-pressed', 'false');
        }
        activeFaceIdx = nextIdx;
        updateFaceReadout(nextIdx);
      });
    }

    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        targetRx = DEFAULT_RX;
        targetRy = DEFAULT_RY;
        hoveredFaceIdx = null;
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
