'use strict';

(function () {
  // =========================================================================
  // 1. Complete EN / ES Localization Dictionary (Human Engineer Prose)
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
        'Final-semester Data &amp; AI Engineering student in Tunja, Colombia (4.792/5.0 GPA, Premio Excelencia Tomasina 2025). I build multi-tenant RAG systems, WhatsApp and CRM agents, claim-verification and eval tooling, 3D Wi-Fi CSI sensing pipelines, and Windows/edge developer utilities. Like solving a 3×3 state space, my work is about disciplined inspection, pattern recognition, and clean execution.',
      'hero.ctaHiring': 'Resume & Hiring Info',
      'hero.ctaClient': '5-Day Automation Sprint',

      'metrics.gpa': 'GPA · 100% Scholarship',
      'metrics.clients': 'Production AI Deployments',
      'metrics.award': 'Excelencia Tomasina',
      'metrics.tz': 'Tunja, CO · Remote Ready',

      'cube.label': 'STATE MATRIX // 3×3 INDEX',
      'cube.scramble': 'Permute',
      'cube.solve': 'Canonical',
      'cube.stateSolved': 'State: Canonical · Select cell to jump',
      'cube.stateScrambled': 'State: Permuted · Restore Canonical',
      'cube.stateSolving': 'Restoring identity permutation I...',

      'tile.ver': 'Factcheck',
      'tile.csi': 'Proyecto Tri',
      'tile.all': 'Index (11)',

      'systems.eyebrow': '01 / PRODUCTION, RESEARCH & OPEN SOURCE',
      'systems.title': 'Selected Systems & Repositories',
      'systems.subtitle':
        'Eleven builds across Forward Deployed AI, wireless sensing research, tabular ML, healthcare collaboration, and standalone open-source repositories.',

      'filter.all': 'All (11)',
      'filter.rag': 'AI & RAG',
      'filter.edge': 'Edge & Local',
      'filter.ml': 'ML & Data',
      'filter.oss': 'Open Source',

      'group.prod': 'Production Deployments & Research Labs',
      'group.oss': 'Open-Source Repositories & Developer Tools',

      'p1.tag': 'Production · Co-founder & FDE',
      'p1.title': 'Bentho — Multi-Tenant RAG & WhatsApp Salesbots',
      'p1.desc':
        'Co-founded and shipped production AI systems for Colombian organizations: multi-tenant RAG (<strong>Claris</strong>), WhatsApp Salesbots wired into <strong>Kommo CRM</strong> and <strong>Tienda Nube</strong>, automated eval harnesses, MCP tool servers, and containerized Python microservices.',
      'p1.clientsLabel': 'Deployed with:',
      'p1.cta': 'Scope a 5-day build →',

      'p2.tag': 'Research Leader · SYNTHESIS',
      'p2.title': 'Proyecto Tri — 3D Wi-Fi CSI Sensing',
      'p2.desc':
        'Leading wireless volumetric sensing research inside a Faraday cavity with <strong>4× ESP32-S3</strong> nodes, a <strong>Raspberry Pi</strong> edge hub, and <strong>3D Voxel Cross-Attention</strong> models to localize passive objects from Wi-Fi CSI without cameras.',

      'p3.tag': 'Applied ML · Gradient Boosting',
      'p3.title': 'Proyecto Everwood — Messaging Windows',
      'p3.desc':
        'Built a temporal data-cleaning and <strong>LightGBM (Microsoft)</strong> pipeline predicting optimal customer messaging windows from historical interaction logs, balancing contact fatigue and response probability under research NDA.',
      'p3.note': 'Private research · Architecture walkthrough in interview',

      'p4.tag': 'Healthcare · Living Labs',
      'p4.title': 'Hospital San Rafael × Living Labs',
      'p4.desc':
        'Applied AI and digital transformation collaboration bridging clinical teams and engineering execution — scoping real operational bottlenecks into reliable software workflows for regional healthcare staff.',
      'p4.note': 'Institutional collaboration · Boyacá, Colombia',

      'p5.tag': 'Researcher · SEEDIA',
      'p5.title': 'SEEDIA — Offline Socratic Tutor (Gemma 4)',
      'p5.desc':
        'On-device quantized <strong>Gemma 4</strong> Socratic tutoring mobile application built for rural schools without stable internet — guiding students step by step instead of returning raw answers.',
      'p5.note': 'University research · Rural STEM access',

      'p10.tag': 'Open Source · Windows Port & CLI',
      'p10.desc':
        'Ported the Unix/macOS-only <code>headroom</code> AI CLI capacity tracker &amp; rotator to native Windows (<code>fcntl_compat.py</code> via <code>msvcrt.locking</code>, Windows Keyring, PowerShell installer) and added <strong>Grok (SuperGrok)</strong> &amp; <strong>Google Antigravity</strong> tracking, conversation-preserving <code>share-history</code> rotation, multi-seat org fingerprinting, and a live spend-velocity dashboard.',

      'p11.tag': 'Open Source · News Verification',
      'p11.desc':
        'Evidence-grounded news and claim verification engine (Python + FastAPI) with entity-conflict deduplication, zero-LLM query expansion, live URL redirect validation, two-stage geographic + LLM stance verification, bilingual (EN/ES) verdict aggregation, and index-cited logical fallacy analysis.',

      'p6.tag': 'Open Source · Citation Evals',
      'p6.desc':
        'Zero-dependency Python library for deterministic quote verification across accents and punctuation, multi-tier Whisper/Parakeet <code>[start–end s]</code> transcript timestamp alignment, strict closed JSON-schema extraction, and cooldown-aware fallback chains.',

      'p7.tag': 'Open Source · Audio Microservice',
      'p7.desc':
        'PyTorch-free FastAPI + Docker Speech-to-Text microservice combining <strong>ONNX Parakeet</strong> with <strong>Silero VAD</strong> anti-hallucination gating, in-memory ffmpeg 16kHz PCM normalization, async backpressure control, and Prometheus <code>/metrics</code>.',

      'p8.tag': 'Open Source · Edge-Cloud Vision',
      'p8.desc':
        'Hybrid edge-cloud facial recognition and real-time tracking system combining <strong>YOLOv8 / DeepFace</strong> with containerized <strong>Docker</strong> workers, <strong>Redis</strong> state persistence, and low-latency <strong>MQTT</strong> dispatch to physical actuators.',

      'p9.tag': 'Open Source · Document OCR',
      'p9.desc':
        'Automated invoice OCR and financial extraction workflow that parses unstructured PDFs and images into normalized tabular records for accounting analytics and downstream ETL jobs.',

      'arch.eyebrow': '02 / ENGINEERING ARCHITECTURE',
      'arch.title': 'Six-Domain Modular Stack',
      'arch.subtitle':
        'Speedcubing builds a specific engineering habit: inspect the full state before making a move, recognize recurring structures under time pressure, and keep sequences minimal.',

      'face.blue.title': 'AI Agents, RAG & Verification',
      'face.blue.desc':
        'Multi-tenant retrieval, evidence-grounded claim verification, literal quote alignment, MCP tool servers, and deterministic pytest evals.',
      'face.red.title': 'Forward Deployed Execution',
      'face.red.desc':
        'Working directly with commercial and clinical teams to turn rough operational pain points into reliable WhatsApp, CRM, and e-commerce integrations.',
      'face.green.title': 'Data Engineering & Tabular ML',
      'face.green.desc':
        'End-to-end ETL/ELT pipelines, messy dataset normalization, SQL query optimization, LightGBM gradient boosting, and BI reporting.',
      'face.orange.title': 'Edge AI & Signal Processing',
      'face.orange.desc':
        'Hardware-software systems linking ESP32-S3 microcontrollers, RF Wi-Fi CSI capture, FFT structural telemetry, and real-time MQTT vision loops.',
      'face.yellow.title': 'Local LLMs & Lean Inference',
      'face.yellow.desc':
        'Quantized offline models (Gemma 4) and PyTorch-free ONNX Runtime microservices packaged in small Docker images for low-cost deployment.',
      'face.slate.title': 'Systems Porting & Leadership',
      'face.slate.desc':
        'Cross-platform Windows/Unix systems porting, leading SYNTHESIS research, coordinating developers at Bentho, and delivering under hackathon constraints.',

      'resume.eyebrow': '03 / FOR HIRING MANAGERS (FDE / APPLIED AI)',
      'resume.title': 'Resume Summary',
      'resume.subtitle':
        'Factual overview formatted for engineering managers and technical recruiters. Print or export as a clean 1-page PDF directly from the browser.',
      'resume.print': 'Print / Save PDF',
      'resume.emailCta': 'Email for Interview',
      'resume.expTitle': 'Experience & Research',
      'resume.exp1Role': 'Co-founder & Forward Deployed AI Engineer',
      'resume.exp1b1':
        'Built and deployed multi-tenant RAG (Claris), WhatsApp Salesbots, Kommo CRM & Tienda Nube integrations, eval suites, and MCP servers.',
      'resume.exp1b2':
        'Delivered production systems with Kebelle, Hospital San Rafael, Lex & Asociados, Meridian Capital, and Núcleo Educación.',
      'resume.exp2Role': 'Research Leader (Proyecto Tri)',
      'resume.exp2b1':
        'Leading 3D Wi-Fi CSI volumetric sensing hardware & ML pipeline (4× ESP32-S3, Raspberry Pi edge hub, Faraday cavity, 3D Voxel Cross-Attention).',
      'resume.exp2b2': 'Published open capture and 2D localization repositories under <code>triceraptor-Usta</code>.',
      'resume.exp3Role': 'ML Researcher & OSS Builder',
      'resume.exp3b1':
        'Developing an offline quantized LLM (Gemma 4) Socratic tutoring mobile app for rural schools without reliable internet.',
      'resume.exp3b2':
        'Built LightGBM optimal messaging predictor (Proyecto Everwood, Dec 2026), Hospital San Rafael × Living Labs AI workflows, and public OSS tools (<code>headroom-windows-c</code>, <code>factcheck-lens</code>, <code>cite-lens</code>, <code>voxcube-stt</code>).',

      'resume.eduTitle': 'Education & Honors',
      'resume.edu1Title': 'B.S. in Data & AI Engineering',
      'resume.edu1Date': 'Final Semesters',
      'resume.honorGpa': 'GPA 4.792 / 5.0',
      'resume.honorSchol': '100% Scholarship',
      'resume.honorAward': 'Excelencia Tomasina 2025',
      'resume.edu2Title': 'Systems Technician (Técnico en Sistemas)',
      'resume.compTitle': 'Competitions & Languages',
      'resume.hack1':
        '<strong>Data Cleaning &amp; Normalization Hackathon</strong>: complex dataset repair and quality assurance under time pressure.',
      'resume.hack2':
        '<strong>Competitive Programming Hackathon</strong>: algorithmic problem solving and runtime efficiency.',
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
        'Estudiante de últimos semestres de Ingeniería de Datos e IA en Tunja, Colombia (promedio 4.792/5.0, Premio Excelencia Tomasina 2025). Construyo sistemas RAG multi-tenant, agentes en WhatsApp y CRM, herramientas de verificación de noticias y citas, sensado 3D Wi-Fi CSI y utilidades Windows/edge. Como al analizar un espacio de estados 3×3, mi trabajo se basa en inspección rigurosa, reconocimiento de patrones y ejecución limpia.',
      'hero.ctaHiring': 'Hoja de Vida y Perfil',
      'hero.ctaClient': 'Sprint de Automatización (5 Días)',

      'metrics.gpa': 'Promedio · Beca 100%',
      'metrics.clients': 'Despliegues IA en Producción',
      'metrics.award': 'Excelencia Tomasina',
      'metrics.tz': 'Tunja, CO · Remoto EST',

      'cube.label': 'MATRIZ DE ESTADOS // ÍNDICE 3×3',
      'cube.scramble': 'Permutar',
      'cube.solve': 'Canónico',
      'cube.stateSolved': 'Estado: Canónico · Elige una celda para ir',
      'cube.stateScrambled': 'Estado: Permutado · Pulsa Canónico',
      'cube.stateSolving': 'Restaurando permutación identidad I...',

      'tile.ver': 'Factcheck',
      'tile.csi': 'Proyecto Tri',
      'tile.all': 'Índice (11)',

      'systems.eyebrow': '01 / PRODUCCIÓN, INVESTIGACIÓN Y OPEN SOURCE',
      'systems.title': 'Sistemas y Repositorios Seleccionados',
      'systems.subtitle':
        'Once desarrollos en IA Forward Deployed, investigación en sensado inalámbrico, ML tabular, colaboración en salud y repositorios open-source independientes.',

      'filter.all': 'Todos (11)',
      'filter.rag': 'IA y RAG',
      'filter.edge': 'Edge y Local',
      'filter.ml': 'ML y Datos',
      'filter.oss': 'Open Source',

      'group.prod': 'Despliegues en Producción y Semilleros de Investigación',
      'group.oss': 'Repositorios Open Source y Herramientas de Desarrollo',

      'p1.tag': 'Producción · Co-fundador & FDE',
      'p1.title': 'Bentho — RAG Multi-Tenant y Salesbots de WhatsApp',
      'p1.desc':
        'Co-fundé y desplegué sistemas de IA en producción para organizaciones en Colombia: RAG multi-tenant (<strong>Claris</strong>), Salesbots en WhatsApp integrados con <strong>Kommo CRM</strong> y <strong>Tienda Nube</strong>, suites de evaluación, servidores MCP y microservicios Python en Docker.',
      'p1.clientsLabel': 'Implementado con:',
      'p1.cta': 'Cotizar sprint de 5 días →',

      'p2.tag': 'Líder de Investigación · SYNTHESIS',
      'p2.title': 'Proyecto Tri — Sensado 3D Wi-Fi CSI',
      'p2.desc':
        'Dirección de investigación en sensado volumétrico inalámbrico dentro de una cavidad de Faraday con <strong>4× ESP32-S3</strong>, hub <strong>Raspberry Pi</strong> y modelos <strong>3D Voxel Cross-Attention</strong> para localizar objetos pasivos mediante Wi-Fi CSI sin cámaras.',

      'p3.tag': 'ML Aplicado · Gradient Boosting',
      'p3.title': 'Proyecto Everwood — Ventanas de Mensajería',
      'p3.desc':
        'Construí un pipeline temporal de limpieza de datos y <strong>LightGBM (Microsoft)</strong> para predecir el horario óptimo de contacto a clientes a partir de registros históricos, equilibrando fatiga de contacto y tasa de respuesta bajo NDA de investigación.',
      'p3.note': 'Investigación privada · Arquitectura disponible en entrevista',

      'p4.tag': 'Salud · Living Labs',
      'p4.title': 'Hospital San Rafael × Living Labs',
      'p4.desc':
        'Colaboración en IA aplicada y transformación digital conectando equipos clínicos con ingeniería — aterrizando cuellos de botella reales en flujos de software confiables para personal de salud regional.',
      'p4.note': 'Colaboración institucional · Boyacá, Colombia',

      'p5.tag': 'Investigador · SEEDIA',
      'p5.title': 'SEEDIA — Tutor Socrático Offline (Gemma 4)',
      'p5.desc':
        'Aplicación móvil con <strong>Gemma 4</strong> cuantizado en dispositivo para colegios rurales sin internet estable — guiando a estudiantes paso a paso con método socrático en lugar de entregar respuestas directas.',
      'p5.note': 'Investigación universitaria · Acceso STEM rural',

      'p10.tag': 'Open Source · Port a Windows y CLI',
      'p10.desc':
        'Porté a Windows nativo el monitor y rotador de cuota CLI <code>headroom</code> (antes solo Unix/macOS: <code>fcntl_compat.py</code> con <code>msvcrt.locking</code>, Windows Keyring, instalador PowerShell) y añadí soporte para <strong>Grok (SuperGrok)</strong> y <strong>Google Antigravity</strong>, rotación preservando conversación (<code>share-history</code>), huella multi-org y dashboard en vivo de velocidad de consumo.',

      'p11.tag': 'Open Source · Verificador de Noticias',
      'p11.desc':
        'Motor de verificación de noticias y afirmaciones basado en evidencia (Python + FastAPI) con deduplicación por conflicto de entidades, expansión de consultas sin LLM, validación de redirecciones URL en vivo, verificación geográfica + postura en dos etapas, veredictos bilingües (EN/ES) y análisis de falacias citando fuentes.',

      'p6.tag': 'Open Source · Evals de Citas',
      'p6.desc':
        'Librería Python sin dependencias externas para verificación determinista de citas (normalizando tildes y puntuación), alineación exacta a marcas de tiempo <code>[inicio–fin s]</code> de Whisper/Parakeet, extracción con esquema JSON cerrado y cadenas de respaldo con cooldown.',

      'p7.tag': 'Open Source · Microservicio de Audio',
      'p7.desc':
        'Microservicio FastAPI + Docker de Speech-to-Text sin PyTorch que combina <strong>ONNX Parakeet</strong> con filtro anti-alucinaciones <strong>Silero VAD</strong>, normalización ffmpeg en memoria (16kHz PCM), control de concurrencia asíncrono y métricas Prometheus en <code>/metrics</code>.',

      'p8.tag': 'Open Source · Visión Edge-Cloud',
      'p8.desc':
        'Plataforma híbrida de reconocimiento facial y rastreo en tiempo real que integra <strong>YOLOv8 / DeepFace</strong> con contenedores <strong>Docker</strong>, persistencia en <strong>Redis</strong> y envío de eventos por <strong>MQTT</strong> de baja latencia a actuadores físicos.',

      'p9.tag': 'Open Source · OCR Documental',
      'p9.desc':
        'Flujo automatizado de OCR de facturas y extracción financiera que convierte PDFs e imágenes no estructuradas en tablas normalizadas listas para contabilidad y procesos ETL.',

      'arch.eyebrow': '02 / ARQUITECTURA DE INGENIERÍA',
      'arch.title': 'Stack Modular en Seis Dominios',
      'arch.subtitle':
        'El speedcubing forma un hábito concreto de ingeniería: inspeccionar el estado completo antes de actuar, reconocer estructuras repetitivas bajo presión y mantener secuencias mínimas.',

      'face.blue.title': 'Agentes IA, RAG y Verificación',
      'face.blue.desc':
        'Recuperación multi-tenant, verificación de afirmaciones con evidencia, alineación literal de citas, servidores MCP y evaluaciones deterministas en pytest.',
      'face.red.title': 'Ejecución Forward Deployed',
      'face.red.desc':
        'Trabajo directo con equipos comerciales y clínicos para convertir problemas operativos reales en integraciones confiables con WhatsApp, CRM y comercio electrónico.',
      'face.green.title': 'Ingeniería de Datos y ML Tabular',
      'face.green.desc':
        'Pipelines ETL/ELT completos, normalización de datasets complejos, optimización SQL, gradient boosting con LightGBM y reportería analítica.',
      'face.orange.title': 'Edge AI y Procesamiento de Señales',
      'face.orange.desc':
        'Sistemas hardware-software que conectan microcontroladores ESP32-S3, captura RF Wi-Fi CSI, telemetría estructural FFT y lazos de visión MQTT en tiempo real.',
      'face.yellow.title': 'LLMs Locales e Inferencia Ligera',
      'face.yellow.desc':
        'Modelos cuantizados offline (Gemma 4) y microservicios ONNX Runtime sin PyTorch en imágenes Docker compactas para desplegar a bajo costo.',
      'face.slate.title': 'Portabilidad de Sistemas y Liderazgo',
      'face.slate.desc':
        'Portabilidad Windows/Unix, dirección del semillero SYNTHESIS, coordinación de desarrolladores en Bentho y entregas bajo presión en hackathons.',

      'resume.eyebrow': '03 / PARA HIRING MANAGERS (FDE / IA APLICADA)',
      'resume.title': 'Resumen de Hoja de Vida',
      'resume.subtitle':
        'Resumen directo y verificable para líderes de ingeniería y reclutadores técnicos. Imprime o guarda como PDF de 1 página desde el navegador.',
      'resume.print': 'Imprimir / Guardar PDF',
      'resume.emailCta': 'Escribir para Entrevista',
      'resume.expTitle': 'Experiencia e Investigación',
      'resume.exp1Role': 'Co-fundador e Ingeniero de IA Forward Deployed',
      'resume.exp1b1':
        'Arquitectura y despliegue de RAG multi-tenant (Claris), Salesbots de WhatsApp, integraciones con Kommo CRM y Tienda Nube, evals y servidores MCP.',
      'resume.exp1b2':
        'Entrega de sistemas en producción con Kebelle, Hospital San Rafael, Lex & Asociados, Meridian Capital y Núcleo Educación.',
      'resume.exp2Role': 'Líder de Investigación (Proyecto Tri)',
      'resume.exp2b1':
        'Dirección del sistema de sensado volumétrico 3D Wi-Fi CSI (4× ESP32-S3, hub Raspberry Pi, cavidad de Faraday y 3D Voxel Cross-Attention).',
      'resume.exp2b2': 'Publicación de repositorios abiertos de captura y localización 2D en <code>triceraptor-Usta</code>.',
      'resume.exp3Role': 'Investigador ML y Creador Open Source',
      'resume.exp3b1':
        'Desarrollo de aplicación móvil de tutoría socrática offline con LLM cuantizado (Gemma 4) para colegios rurales sin internet estable.',
      'resume.exp3b2':
        'Predictor LightGBM de ventanas óptimas de mensajería (Proyecto Everwood, Dic 2026), flujos con Hospital San Rafael × Living Labs y herramientas abiertas (<code>headroom-windows-c</code>, <code>factcheck-lens</code>, <code>cite-lens</code>, <code>voxcube-stt</code>).',

      'resume.eduTitle': 'Educación y Distinciones',
      'resume.edu1Title': 'Ingeniería de Datos e Inteligencia Artificial',
      'resume.edu1Date': 'Últimos Semestres',
      'resume.honorGpa': 'Promedio 4.792 / 5.0',
      'resume.honorSchol': 'Beca 100%',
      'resume.honorAward': 'Excelencia Tomasina 2025',
      'resume.edu2Title': 'Técnico en Sistemas',
      'resume.compTitle': 'Competencias e Idiomas',
      'resume.hack1':
        '<strong>Hackathon de Limpieza y Normalización de Datos</strong>: depuración de datasets complejos y calidad de datos bajo presión.',
      'resume.hack2':
        '<strong>Hackathon de Programación Competitiva</strong>: resolución algorítmica y eficiencia de ejecución.',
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

  let currentLang = 'en';
  let statePermuted = false;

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

    const caption = document.getElementById('state-caption');
    if (caption && statePermuted) {
      caption.textContent = dict['cube.stateScrambled'];
    }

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
  // 4. Domain Filter Tabs (hides empty group headers automatically)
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

  // =========================================================================
  // 5. Abstract 3x3 Hairline Modular State Matrix (Permute / Canonical / Jump)
  // =========================================================================
  const matrixEl = document.getElementById('state-matrix');
  const cells = matrixEl ? Array.from(matrixEl.querySelectorAll('.state-cell')) : [];
  const originalIndices = cells.map((c) => c.getAttribute('data-idx') || 'ink');
  const swatchClasses = ['sq-blue', 'sq-red', 'sq-green', 'sq-orange', 'sq-yellow', 'sq-ink'];
  const permCycles = [
    '(1 3 9 7)(2 6 8 4)',
    '(1 2 3)(4 6)(7 9 8)',
    '(1 9)(2 8)(3 7)(4 6)',
    '(1 4 7 8 9 6 3 2)'
  ];
  const captionEl = document.getElementById('state-caption');
  const cycleEl = document.getElementById('state-cycle');
  const permuteBtn = document.getElementById('state-permute');
  const resetBtn = document.getElementById('state-reset');
  let animating = false;
  let permStep = 0;

  function setCellSwatch(cell, idxName) {
    const sq = cell.querySelector('.state-sq');
    if (!sq) return;
    swatchClasses.forEach((cls) => sq.classList.remove(cls));
    sq.classList.add('sq-' + idxName);
  }

  if (permuteBtn && resetBtn && cells.length === 9) {
    const outerOrder = [0, 1, 2, 5, 8, 7, 6, 3]; // clockwise perimeter permutation

    permuteBtn.addEventListener('click', () => {
      if (animating) return;
      animating = true;
      statePermuted = true;
      permStep = (permStep + 1) % outerOrder.length;

      outerOrder.forEach((cellPos, i) => {
        const cell = cells[cellPos];
        const nextIdx = originalIndices[outerOrder[(i + permStep) % outerOrder.length]];
        setTimeout(() => {
          cell.classList.add('is-permuting');
          setTimeout(() => {
            setCellSwatch(cell, nextIdx);
            cell.classList.remove('is-permuting');
          }, 90);
        }, i * 28);
      });

      if (cycleEl) {
        cycleEl.textContent = 'σ = ' + permCycles[permStep % permCycles.length];
      }
      if (captionEl) {
        captionEl.textContent = TRANSLATIONS[currentLang]['cube.stateScrambled'];
      }
      setTimeout(() => {
        animating = false;
      }, 360);
    });

    resetBtn.addEventListener('click', () => {
      if (animating) return;
      animating = true;
      permStep = 0;

      if (captionEl) {
        captionEl.textContent = TRANSLATIONS[currentLang]['cube.stateSolving'];
      }

      cells.forEach((cell, i) => {
        setTimeout(() => {
          cell.classList.add('is-permuting');
          setTimeout(() => {
            setCellSwatch(cell, originalIndices[i]);
            cell.classList.remove('is-permuting');
          }, 90);
        }, i * 24);
      });

      setTimeout(() => {
        statePermuted = false;
        animating = false;
        if (cycleEl) cycleEl.textContent = 'σ = I';
        if (captionEl) captionEl.textContent = TRANSLATIONS[currentLang]['cube.stateSolved'];
      }, 380);
    });

    cells.forEach((cell) => {
      cell.addEventListener('click', () => {
        const targetId = cell.getAttribute('data-target');
        setFilter('all');
        if (!targetId) return;
        const targetEl = document.getElementById(targetId);
        if (targetEl) {
          targetEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
          if (targetEl.classList.contains('work-card')) {
            targetEl.classList.add('is-highlighted');
            setTimeout(() => targetEl.classList.remove('is-highlighted'), 1600);
          }
        }
      });
    });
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
