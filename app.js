'use strict';

(function () {
  // =========================================================================
  // 1. Complete EN / ES Localization Dictionary
  // =========================================================================
  const TRANSLATIONS = {
    en: {
      pageTitle: 'Juan David Quijano Bustos — Forward Deployed AI Engineer | quijano.dev',
      skip: 'Skip to main content',
      'nav.systems': 'Systems',
      'nav.architecture': 'Architecture',
      'nav.resume': 'Resume',
      'nav.sprint': '5-Day Sprint',
      'nav.contact': 'Contact',

      'hero.badge': 'Open to Remote FDE / Applied AI Roles & Dec Automation Sprints · EST',
      'hero.headline': 'Forward Deployed AI Engineer turning ambiguous problems into production systems.',
      'hero.lead':
        'Co-founder at <strong>Bentho</strong> and final-semester Data &amp; AI Engineering student (4.792/5.0 GPA, Premio Excelencia Tomasina 2025). I ship multi-tenant RAG, WhatsApp &amp; CRM AI agents, eval pipelines, 3D Wi-Fi CSI edge sensing, and offline rural education LLMs — approaching every messy system like a 3×3 Rubik\'s Cube: <em>inspect, recognize patterns, execute cleanly</em>.',
      'hero.ctaHiring': 'For Hiring Managers',
      'hero.ctaClient': '5-Day AI Automation Sprint',

      'metrics.gpa': 'GPA · 100% Scholarship',
      'metrics.clients': 'Production AI Deployments',
      'metrics.award': 'Excelencia Tomasina',
      'metrics.tz': 'Colombia · Remote Ready',

      'cube.label': '3×3 ENGINEERING FACE',
      'cube.scramble': 'Scramble',
      'cube.solve': 'Solve',
      'cube.stateSolved': 'State: Solved · Click any tile to jump',
      'cube.stateScrambled': 'State: Scrambled · Hit Solve to align',
      'cube.stateSolving': 'Solving: Inspect → Pattern → Execute',

      'tile.rag': 'Bentho',
      'tile.fde': 'Health AI',
      'tile.csi': '3D Sensing',
      'tile.ml': 'Everwood',
      'tile.all': 'All Work',
      'tile.llm': 'SEEDIA',

      'systems.eyebrow': '01 · 3×3 MODULAR BENTO GRID',
      'systems.title': 'Production Systems, Research & Open-Source Tooling',
      'systems.subtitle':
        'Nine verifiable builds spanning Forward Deployed AI, edge signal processing, gradient boosting, healthcare innovation, and open-source Python microservices.',

      'filter.all': 'All (9)',
      'filter.rag': 'AI & RAG',
      'filter.edge': 'Edge & Local AI',
      'filter.ml': 'ML & Data',
      'filter.oss': 'Open Source',

      'p1.tag': 'Production · Co-founder & FDE',
      'p1.title': 'Bentho — Multi-Tenant RAG & WhatsApp Salesbots',
      'p1.desc':
        'Co-founded and deployed end-to-end AI systems for real Colombian organizations: multi-tenant RAG (<strong>Claris</strong>), WhatsApp Salesbots integrated with <strong>Kommo CRM</strong> and <strong>Tienda Nube</strong>, automated eval harnesses, MCP servers, and containerized microservices.',
      'p1.clientsLabel': 'Deployed with:',
      'p1.cta': 'Request a similar build →',

      'p2.tag': 'Research Leader · SYNTHESIS',
      'p2.title': 'Proyecto Tri — 3D Wi-Fi CSI Volumetric Sensing',
      'p2.desc':
        'Leading wireless sensing research inside a Faraday cavity using <strong>4× ESP32-S3</strong> nodes, a <strong>Raspberry Pi</strong> edge orchestrator, and <strong>3D Voxel Cross-Attention</strong> models to localize passive objects from Wi-Fi Channel State Information (CSI) without cameras.',

      'p3.tag': 'Applied ML · Gradient Boosting',
      'p3.title': 'Proyecto Everwood — Optimal Messaging Windows',
      'p3.desc':
        'Built a temporal data-cleaning and <strong>LightGBM (Microsoft)</strong> gradient boosting pipeline to predict optimal customer messaging windows from historical interaction logs, balancing contact fatigue and conversion probability under research confidentiality.',
      'p3.note': 'Private research · Architecture available in interview',

      'p4.tag': 'Healthcare · Living Labs',
      'p4.title': 'Hospital San Rafael × Living Labs',
      'p4.desc':
        'Applied AI and digital transformation collaboration bridging clinical stakeholders and engineering execution. Translating high-friction operational bottlenecks into grounded, reliable software workflows for regional healthcare teams.',
      'p4.note': 'Institutional collaboration · Boyacá, Colombia',

      'p5.tag': 'Researcher · SEEDIA',
      'p5.title': 'SEEDIA — Offline Socratic AI Tutor (Gemma 4)',
      'p5.desc':
        'Designing an on-device, quantized <strong>Gemma 4</strong> Socratic tutoring mobile application built specifically for rural high schools with unstable or zero internet access — guiding students step-by-step instead of handing out raw answers.',
      'p5.note': 'Active university research · Rural STEM impact',

      'p6.tag': 'Open Source · RAG & Evals',
      'p6.desc':
        'Standalone Python toolkit for deterministic citation verification, quote-to-source alignment across accents and punctuation, and exact <code>[start–end s]</code> transcript timestamp mapping for zero-hallucination LLM extraction pipelines.',

      'p7.tag': 'Open Source · Audio Microservice',
      'p7.desc':
        'PyTorch-free, Dockerized FastAPI Speech-to-Text microservice combining <strong>ONNX Parakeet</strong> with <strong>Silero VAD</strong> anti-hallucination gating, in-memory ffmpeg normalization (16kHz mono PCM), and async concurrency control.',

      'p8.tag': 'Open Source · Edge-Cloud Vision',
      'p8.desc':
        'Hybrid edge-cloud facial recognition and real-time tracking platform built on <strong>YOLOv8 / DeepFace</strong> with elastic <strong>Docker</strong> microservices, <strong>Redis</strong> state persistence, and low-latency <strong>MQTT</strong> event dispatch to physical actuators.',

      'p9.tag': 'Open Source · Document OCR',
      'p9.desc':
        'Automated invoice extraction and financial workflow pipeline that parses unstructured PDFs and images into clean, structured datasets ready for accounting analytics and downstream ETL jobs.',

      'arch.eyebrow': '02 · ENGINEERING ARCHITECTURE',
      'arch.title': 'Six Faces of My Technical Stack',
      'arch.subtitle':
        'Speedcubing taught me to inspect before moving, recognize patterns under pressure, and optimize algorithms end-to-end. Here is how that translates to Forward Deployed AI.',

      'face.blue.title': 'AI Agents, RAG & Evals',
      'face.blue.desc':
        'Multi-tenant retrieval, hybrid search, citation grounding, MCP tool servers, structured JSON outputs, and automated evaluation suites that prevent regressions.',
      'face.red.title': 'Forward Deployed Execution',
      'face.red.desc':
        'Sitting directly with business and clinical operators to scope messy requirements, wire CRM/WhatsApp/e-commerce webhooks, and ship production systems in days.',
      'face.green.title': 'Data Engineering & Tabular ML',
      'face.green.desc':
        'End-to-end ETL/ELT pipelines, messy dataset normalization, SQL optimization, gradient boosting (LightGBM), and clear analytics reporting.',
      'face.orange.title': 'Edge AI & Signal Processing',
      'face.orange.desc':
        'Hardware-software integration bridging embedded microcontrollers, RF Wi-Fi CSI capture, FFT structural telemetry, and real-time MQTT/Docker vision loops.',
      'face.yellow.title': 'Local LLMs & Lean Infra',
      'face.yellow.desc':
        'Running quantized models (Gemma 4) offline and shipping PyTorch-free ONNX inference services inside lightweight Docker containers to cut cloud costs.',
      'face.slate.title': 'Research & Team Leadership',
      'face.slate.desc':
        'Leading university research teams (SYNTHESIS), mentoring developers at Bentho, speaking on AI Safety, and delivering under strict hackathon deadlines.',

      'resume.eyebrow': '03 · FOR HIRING MANAGERS (FDE / APPLIED AI)',
      'resume.title': 'Executive Resume Summary',
      'resume.subtitle':
        'Clean, verifiable overview built for engineering managers and technical recruiters. Print or save as a 1-page PDF directly from your browser.',
      'resume.print': 'Print / Save PDF Resume',
      'resume.emailCta': 'Email for Interview',
      'resume.expTitle': 'Experience & Leadership',
      'resume.exp1Role': 'Co-founder & Forward Deployed AI Engineer',
      'resume.exp1b1':
        'Architected and deployed multi-tenant RAG (Claris), WhatsApp Salesbots, Kommo CRM & Tienda Nube integrations, eval suites, and MCP servers.',
      'resume.exp1b2':
        'Led engineering delivery with production clients including Kebelle, Hospital San Rafael, Lex & Asociados, Meridian Capital, and Núcleo Educación.',
      'resume.exp2Role': 'Research Leader (Proyecto Tri)',
      'resume.exp2b1':
        'Directing 3D Wi-Fi CSI volumetric sensing hardware & ML pipeline (4× ESP32-S3, Raspberry Pi edge hub, Faraday cavity, 3D Voxel Cross-Attention).',
      'resume.exp2b2': 'Published open capture and 2D localization codebases under <code>triceraptor-Usta</code>.',
      'resume.exp3Role': 'ML Researcher',
      'resume.exp3b1':
        'Building offline quantized LLM (Gemma 4) Socratic tutoring mobile application for rural schools without reliable connectivity.',
      'resume.exp3b2':
        'Delivered LightGBM optimal messaging window predictor (Proyecto Everwood, Dec 2026) and applied AI workflows with Hospital San Rafael × Living Labs.',

      'resume.eduTitle': 'Education & Distinctions',
      'resume.edu1Title': 'B.S. in Data & AI Engineering',
      'resume.edu1Date': 'Final Semesters',
      'resume.honorGpa': 'GPA: 4.792 / 5.0',
      'resume.honorSchol': '100% Academic Scholarship',
      'resume.honorAward': 'Premio Excelencia Tomasina 2025',
      'resume.edu2Title': 'Systems Technician (Técnico en Sistemas)',
      'resume.compTitle': 'Competitive & Community Highlights',
      'resume.hack1':
        '<strong>2nd Place — Data Cleaning &amp; Normalization Hackathon</strong>: complex dataset repair and pipeline quality under time pressure.',
      'resume.hack2':
        '<strong>6th Place — Competitive Programming Hackathon</strong>: algorithmic problem solving and runtime optimization.',
      'resume.langLine':
        '<strong>Languages</strong>: Spanish (Native) · English (B1-High, written &amp; technical collaboration ready for US/LATAM EST teams).',

      'sprint.eyebrow': '04 · FOR BUSINESSES & FOUNDERS (LATAM / REMOTE)',
      'sprint.title': '5-Day AI & WhatsApp Automation Sprint',
      'sprint.lead':
        'Need a real AI system working in production this month — not a slide deck? I build focused, fixed-scope automations for growing businesses in 5 business days with clean handoff and zero vendor lock-in.',
      'sprint.d1':
        '<strong>WhatsApp Sales &amp; Support Agents</strong> connected directly to Kommo CRM, Google Sheets, or Tienda Nube.',
      'sprint.d2':
        '<strong>Grounded RAG Knowledge Assistants</strong> trained on your PDFs, catalogs, and policies with strict citation checks.',
      'sprint.d3':
        '<strong>Invoice &amp; Document OCR Pipelines</strong> that extract structured data automatically into your accounting or CRM workflow.',
      'sprint.s1Title': 'Audit & Architecture',
      'sprint.s1Desc': 'Map your bottleneck, define exact KPIs, and lock a clean 5-day build spec.',
      'sprint.s2Title': 'Build, Integrate & Eval',
      'sprint.s2Desc': 'Develop the agent/pipeline, connect WhatsApp or CRM webhooks, and test edge cases.',
      'sprint.s3Title': 'Production Deploy & Handoff',
      'sprint.s3Desc': 'Live launch with monitoring, documentation, and full ownership of your code.',
      'sprint.waCta': 'Chat on WhatsApp',
      'sprint.emailCta': 'Book via Email',
      'sprint.footnote': 'Direct engineering · EN / ES · Fast December availability',

      'contact.eyebrow': '05 · LET\'S BUILD',
      'contact.title': 'Direct Contact',
      'contact.subtitle':
        'Hiring for a Forward Deployed AI Engineer / Applied AI role, or looking to automate a real operational workflow? Reach out directly.',
      'contact.emailLabel': 'EMAIL',
      'contact.copy': 'Copy email',
      'contact.copied': 'Copied!',
      'contact.ghHint': 'Open-source repos & research code',
      'contact.liValue': 'Juan David Quijano Bustos ↗',
      'contact.liHint': 'Experience, awards & messages',
      'contact.waHint': 'Fastest channel for automation sprints',

      'footer.note': 'Built with pure HTML, CSS & ES6 JS. Inspired by a 3×3 Rubik\'s Cube.',
      'footer.source': 'Source on GitHub ↗'
    },

    es: {
      pageTitle: 'Juan David Quijano Bustos — Ingeniero de IA Forward Deployed | quijano.dev',
      skip: 'Saltar al contenido principal',
      'nav.systems': 'Sistemas',
      'nav.architecture': 'Arquitectura',
      'nav.resume': 'Hoja de Vida',
      'nav.sprint': 'Sprint 5 Días',
      'nav.contact': 'Contacto',

      'hero.badge': 'Disponible para roles FDE / IA Aplicada Remotos y Sprints de Automatización · EST',
      'hero.headline': 'Ingeniero de IA Forward Deployed convirtiendo problemas complejos en sistemas en producción.',
      'hero.lead':
        'Co-fundador en <strong>Bentho</strong> y estudiante de últimos semestres de Ingeniería de Datos e IA (promedio 4.792/5.0, Premio Excelencia Tomasina 2025). Despliego RAG multi-tenant, agentes de ventas en WhatsApp y CRM, evaluaciones automáticas, sensado 3D Wi-Fi CSI en el borde y LLMs offline — abordando cada sistema como un Cubo de Rubik 3×3: <em>inspeccionar, reconocer patrones y ejecutar con precisión</em>.',
      'hero.ctaHiring': 'Para Recruiters / Hiring',
      'hero.ctaClient': 'Sprint de Automatización IA (5 Días)',

      'metrics.gpa': 'Promedio · Beca 100%',
      'metrics.clients': 'Despliegues IA en Producción',
      'metrics.award': 'Excelencia Tomasina',
      'metrics.tz': 'Colombia · Remoto EST',

      'cube.label': 'CARA DE INGENIERÍA 3×3',
      'cube.scramble': 'Mezclar',
      'cube.solve': 'Resolver',
      'cube.stateSolved': 'Estado: Resuelto · Haz clic en un bloque',
      'cube.stateScrambled': 'Estado: Mezclado · Pulsa Resolver',
      'cube.stateSolving': 'Resolviendo: Inspección → Patrón → Ejecución',

      'tile.rag': 'Bentho',
      'tile.fde': 'Salud IA',
      'tile.csi': 'Sensado 3D',
      'tile.ml': 'Everwood',
      'tile.all': 'Todo',
      'tile.llm': 'SEEDIA',

      'systems.eyebrow': '01 · MATRIZ BENTO MODULAR 3×3',
      'systems.title': 'Sistemas en Producción, Investigación y Open Source',
      'systems.subtitle':
        'Nueve desarrollos verificables que abarcan IA Forward Deployed, procesamiento de señales en el borde, gradient boosting, innovación en salud y microservicios Python abiertos.',

      'filter.all': 'Todos (9)',
      'filter.rag': 'IA y RAG',
      'filter.edge': 'Edge e IA Local',
      'filter.ml': 'ML y Datos',
      'filter.oss': 'Open Source',

      'p1.tag': 'Producción · Co-fundador & FDE',
      'p1.title': 'Bentho — RAG Multi-Tenant y Salesbots de WhatsApp',
      'p1.desc':
        'Co-fundé y desplegué sistemas de IA de principio a fin para organizaciones reales en Colombia: RAG multi-tenant (<strong>Claris</strong>), Salesbots en WhatsApp integrados con <strong>Kommo CRM</strong> y <strong>Tienda Nube</strong>, suites de evaluación, servidores MCP y microservicios en contenedores.',
      'p1.clientsLabel': 'Implementado con:',
      'p1.cta': 'Solicitar una implementación similar →',

      'p2.tag': 'Líder de Investigación · SYNTHESIS',
      'p2.title': 'Proyecto Tri — Sensado Volumétrico 3D con Wi-Fi CSI',
      'p2.desc':
        'Liderando investigación de sensado inalámbrico dentro de una cavidad de Faraday con <strong>4× ESP32-S3</strong>, un hub <strong>Raspberry Pi</strong> y modelos <strong>3D Voxel Cross-Attention</strong> para localizar objetos pasivos mediante Channel State Information (CSI) sin cámaras.',

      'p3.tag': 'ML Aplicado · Gradient Boosting',
      'p3.title': 'Proyecto Everwood — Ventanas Óptimas de Mensajería',
      'p3.desc':
        'Construí un pipeline temporal de limpieza de datos y <strong>LightGBM (Microsoft)</strong> para predecir el horario óptimo de contacto a clientes a partir de registros históricos, equilibrando fatiga de contacto y probabilidad de conversión bajo confidencialidad de investigación.',
      'p3.note': 'Investigación privada · Arquitectura disponible en entrevista',

      'p4.tag': 'Salud · Living Labs',
      'p4.title': 'Hospital San Rafael × Living Labs',
      'p4.desc':
        'Colaboración de IA aplicada y transformación digital en el sector salud, conectando las necesidades clínicas con ejecución de ingeniería para convertir cuellos de botella operativos en flujos confiables.',
      'p4.note': 'Colaboración institucional · Boyacá, Colombia',

      'p5.tag': 'Investigador · SEEDIA',
      'p5.title': 'SEEDIA — Tutor Socrático Offline con Gemma 4',
      'p5.desc':
        'Diseño de una aplicación móvil con un LLM cuantizado en dispositivo (<strong>Gemma 4</strong>) para colegios rurales sin internet estable, guiando a estudiantes paso a paso con método socrático en lugar de entregar respuestas directas.',
      'p5.note': 'Investigación universitaria activa · Impacto STEM rural',

      'p6.tag': 'Open Source · RAG y Evals',
      'p6.desc':
        'Librería Python independiente para verificación determinista de citas, alineación exacta ignorando tildes/puntuación y mapeo a marcas de tiempo <code>[inicio–fin s]</code> en transcripciones para pipelines de extracción sin alucinaciones.',

      'p7.tag': 'Open Source · Microservicio de Audio',
      'p7.desc':
        'Microservicio FastAPI + Docker de Speech-to-Text sin PyTorch que combina <strong>ONNX Parakeet</strong> con filtro anti-alucinaciones <strong>Silero VAD</strong>, normalización ffmpeg en memoria (16kHz mono PCM) y control de concurrencia asíncrono.',

      'p8.tag': 'Open Source · Visión Edge-Cloud',
      'p8.desc':
        'Plataforma híbrida de reconocimiento facial y seguimiento en tiempo real construida con <strong>YOLOv8 / DeepFace</strong> sobre microservicios elásticos en <strong>Docker</strong>, persistencia en <strong>Redis</strong> y mensajería <strong>MQTT</strong> de baja latencia.',

      'p9.tag': 'Open Source · OCR Documental',
      'p9.desc':
        'Pipeline automatizado de extracción de facturas y flujos financieros que convierte PDFs e imágenes no estructuradas en datasets limpios listos para contabilidad y procesos ETL.',

      'arch.eyebrow': '02 · ARQUITECTURA DE INGENIERÍA',
      'arch.title': 'Las Seis Caras de Mi Stack Técnico',
      'arch.subtitle':
        'Armar el Cubo de Rubik me enseñó a inspeccionar antes de mover, reconocer patrones bajo presión y optimizar secuencias de inicio a fin. Así lo aplico a la ingeniería de IA.',

      'face.blue.title': 'Agentes de IA, RAG y Evals',
      'face.blue.desc':
        'Recuperación multi-tenant, búsqueda híbrida, verificación de citas, servidores MCP, salidas JSON estrictas y pruebas automatizadas que evitan regresiones.',
      'face.red.title': 'Ejecución Forward Deployed',
      'face.red.desc':
        'Trabajo directo con equipos comerciales y clínicos para aterrizar requisitos ambiguos, conectar webhooks de CRM/WhatsApp/e-commerce y salir a producción en días.',
      'face.green.title': 'Ingeniería de Datos y ML Tabular',
      'face.green.desc':
        'Pipelines ETL/ELT de punta a punta, limpieza de datasets complejos, optimización SQL, gradient boosting (LightGBM) y analítica accionable.',
      'face.orange.title': 'Edge AI y Procesamiento de Señales',
      'face.orange.desc':
        'Integración hardware-software con microcontroladores embebidos, captura RF Wi-Fi CSI, telemetría estructural FFT y lazos de visión MQTT/Docker en tiempo real.',
      'face.yellow.title': 'LLMs Locales e Infraestructura Ligera',
      'face.yellow.desc':
        'Ejecución offline de modelos cuantizados (Gemma 4) y microservicios de inferencia ONNX sin PyTorch en contenedores Docker livianos para reducir costos cloud.',
      'face.slate.title': 'Investigación y Liderazgo Técnico',
      'face.slate.desc':
        'Dirección de semillero de investigación (SYNTHESIS), liderazgo de desarrolladores en Bentho, charlas de AI Safety y entrega bajo presión en hackathons.',

      'resume.eyebrow': '03 · PARA HIRING MANAGERS (FDE / IA APLICADA)',
      'resume.title': 'Resumen Ejecutivo de Hoja de Vida',
      'resume.subtitle':
        'Resumen limpio y verificable pensado para líderes de ingeniería y reclutadores técnicos. Imprime o guarda en PDF de 1 página directamente desde tu navegador.',
      'resume.print': 'Imprimir / Guardar CV en PDF',
      'resume.emailCta': 'Escribir para Entrevista',
      'resume.expTitle': 'Experiencia y Liderazgo',
      'resume.exp1Role': 'Co-fundador e Ingeniero de IA Forward Deployed',
      'resume.exp1b1':
        'Arquitectura y despliegue de RAG multi-tenant (Claris), Salesbots de WhatsApp, integraciones con Kommo CRM y Tienda Nube, evals y servidores MCP.',
      'resume.exp1b2':
        'Entrega técnica directa con clientes en producción como Kebelle, Hospital San Rafael, Lex & Asociados, Meridian Capital y Núcleo Educación.',
      'resume.exp2Role': 'Líder de Investigación (Proyecto Tri)',
      'resume.exp2b1':
        'Dirección del sistema de sensado volumétrico 3D Wi-Fi CSI (4× ESP32-S3, hub Raspberry Pi, cavidad de Faraday y 3D Voxel Cross-Attention).',
      'resume.exp2b2': 'Publicación de repositorios abiertos de captura y localización 2D en <code>triceraptor-Usta</code>.',
      'resume.exp3Role': 'Investigador en Machine Learning',
      'resume.exp3b1':
        'Desarrollo de aplicación móvil de tutoría socrática offline con LLM cuantizado (Gemma 4) para colegios rurales sin internet estable.',
      'resume.exp3b2':
        'Modelo LightGBM para ventanas óptimas de mensajería (Proyecto Everwood, Dic 2026) y flujos de IA aplicada con Hospital San Rafael × Living Labs.',

      'resume.eduTitle': 'Educación y Distinciones',
      'resume.edu1Title': 'Ingeniería de Datos e Inteligencia Artificial',
      'resume.edu1Date': 'Últimos Semestres',
      'resume.honorGpa': 'Promedio: 4.792 / 5.0',
      'resume.honorSchol': 'Beca Académica del 100%',
      'resume.honorAward': 'Premio Excelencia Tomasina 2025',
      'resume.edu2Title': 'Técnico en Sistemas',
      'resume.compTitle': 'Logros Competitivos e Idiomas',
      'resume.hack1':
        '<strong>2.º Lugar — Hackathon de Limpieza y Normalización de Datos</strong>: depuración de datasets complejos y calidad de datos bajo presión.',
      'resume.hack2':
        '<strong>6.º Lugar — Hackathon de Programación Competitiva</strong>: resolución algorítmica y eficiencia de código.',
      'resume.langLine':
        '<strong>Idiomas</strong>: Español (Nativo) · Inglés (B1-Alto, colaboración técnica y escrita lista para equipos remotos EST).',

      'sprint.eyebrow': '04 · PARA EMPRESAS Y EMPRENDEDORES (COLOMBIA / LATAM)',
      'sprint.title': 'Sprint de 5 Días: Automatización IA y WhatsApp',
      'sprint.lead':
        '¿Necesitas un sistema de IA funcionando en producción este mismo mes — no una presentación? Construyo automatizaciones con alcance cerrado en 5 días hábiles, con entrega limpia y sin atarte a licencias cerradas.',
      'sprint.d1':
        '<strong>Agentes de Ventas y Soporte en WhatsApp</strong> conectados directo a Kommo CRM, Google Sheets o Tienda Nube.',
      'sprint.d2':
        '<strong>Asistentes RAG de Conocimiento</strong> entrenados con tus PDFs, catálogos y políticas, con citas verificables.',
      'sprint.d3':
        '<strong>Pipelines OCR de Facturas y Documentos</strong> que extraen datos estructurados automáticamente a tu flujo contable o CRM.',
      'sprint.s1Title': 'Auditoría y Arquitectura',
      'sprint.s1Desc': 'Mapeamos el cuello de botella, definimos KPIs exactos y cerramos la especificación de 5 días.',
      'sprint.s2Title': 'Construcción, Integración y Pruebas',
      'sprint.s2Desc': 'Desarrollo del agente o pipeline, conexión de webhooks de WhatsApp/CRM y pruebas en casos borde.',
      'sprint.s3Title': 'Despliegue y Entrega Total',
      'sprint.s3Desc': 'Salida a producción con monitoreo, documentación y propiedad 100% de tu código.',
      'sprint.waCta': 'Hablar por WhatsApp',
      'sprint.emailCta': 'Agendar por Correo',
      'sprint.footnote': 'Ingeniería directa · ES / EN · Cupos abiertos para diciembre',

      'contact.eyebrow': '05 · CONSTRUYAMOS',
      'contact.title': 'Contacto Directo',
      'contact.subtitle':
        '¿Buscas un Ingeniero de IA Forward Deployed / Applied AI para tu equipo, o quieres automatizar un proceso real en tu negocio? Escríbeme directo.',
      'contact.emailLabel': 'CORREO',
      'contact.copy': 'Copiar correo',
      'contact.copied': '¡Copiado!',
      'contact.ghHint': 'Repositorios open-source y código de investigación',
      'contact.liValue': 'Juan David Quijano Bustos ↗',
      'contact.liHint': 'Experiencia, premios y mensajes directos',
      'contact.waHint': 'Canal más rápido para sprints de automatización',

      'footer.note': 'Construido en HTML, CSS y JS puro. Inspirado en un Cubo de Rubik 3×3.',
      'footer.source': 'Código en GitHub ↗'
    }
  };

  let currentLang = 'en';

  function detectInitialLang() {
    const params = new URLSearchParams(window.location.search);
    const qLang = (params.get('lang') || '').toLowerCase();
    if (qLang === 'es' || qLang === 'en') {
      return qLang;
    }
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

    // Update cube state caption if scrambled
    const cubeStateEl = document.getElementById('cube-state-text');
    if (cubeStateEl && cubeScrambled) {
      cubeStateEl.textContent = dict['cube.stateScrambled'];
    }

    try {
      localStorage.setItem('quijano_lang', lang);
    } catch (e) {}
  }

  // =========================================================================
  // 2. Theme Toggle (Light / Dark)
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
  // 3. Language Switcher Events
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
  // 4. Bento Grid Filter Tabs
  // =========================================================================
  const filterTabs = Array.from(document.querySelectorAll('.filter-tab'));
  const bentoCards = Array.from(document.querySelectorAll('.bento-card'));

  function setFilter(category) {
    filterTabs.forEach((tab) => {
      const active = tab.getAttribute('data-filter') === category;
      tab.classList.toggle('active', active);
      tab.setAttribute('aria-selected', String(active));
    });

    bentoCards.forEach((card) => {
      const cats = (card.getAttribute('data-categories') || '').split(/\s+/);
      const match = category === 'all' || cats.includes(category);
      card.classList.toggle('is-hidden', !match);
      card.classList.remove('is-highlighted');
    });
  }

  filterTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      setFilter(tab.getAttribute('data-filter') || 'all');
    });
  });

  // =========================================================================
  // 5. Interactive 3x3 Rubik's Cube Face (Scramble / Solve / Jump)
  // =========================================================================
  const rubikGrid = document.getElementById('rubik-grid');
  const cubeTiles = rubikGrid ? Array.from(rubikGrid.querySelectorAll('.rubik-tile')) : [];
  const originalColors = cubeTiles.map((t) => t.getAttribute('data-color'));
  const cubePalette = ['blue', 'red', 'green', 'orange', 'yellow', 'slate'];
  const cubeAlgorithms = [
    "R U R' U'",
    "F R U R' U' F'",
    "R U2 R' U' R U' R'",
    "L' U' L U'",
    "M2 U M2 U2 M2 U M2"
  ];
  const cubeStateEl = document.getElementById('cube-state-text');
  const cubeMovesEl = document.getElementById('cube-moves');
  let cubeScrambled = false;
  let cubeAnimating = false;

  function triggerTileFlip(tile, delay, nextColor) {
    setTimeout(() => {
      tile.classList.add('is-flipping');
      setTimeout(() => {
        tile.setAttribute('data-color', nextColor);
        tile.classList.remove('is-flipping');
      }, 130);
    }, delay);
  }

  const scrambleBtn = document.getElementById('cube-scramble');
  const solveBtn = document.getElementById('cube-solve');

  if (scrambleBtn && solveBtn && cubeTiles.length === 9) {
    scrambleBtn.addEventListener('click', () => {
      if (cubeAnimating) return;
      cubeAnimating = true;
      cubeScrambled = true;

      cubeTiles.forEach((tile, idx) => {
        const randColor = cubePalette[(idx * 2 + Math.floor(Math.random() * cubePalette.length)) % cubePalette.length];
        triggerTileFlip(tile, idx * 35, randColor);
      });

      if (cubeMovesEl) {
        cubeMovesEl.textContent = cubeAlgorithms[Math.floor(Math.random() * cubeAlgorithms.length)];
      }
      if (cubeStateEl) {
        cubeStateEl.textContent = TRANSLATIONS[currentLang]['cube.stateScrambled'];
      }
      setTimeout(() => {
        cubeAnimating = false;
      }, 480);
    });

    solveBtn.addEventListener('click', () => {
      if (cubeAnimating) return;
      cubeAnimating = true;

      if (cubeStateEl) {
        cubeStateEl.textContent = TRANSLATIONS[currentLang]['cube.stateSolving'];
      }
      if (cubeMovesEl) {
        cubeMovesEl.textContent = "R U R' U' · PLL ✓";
      }

      cubeTiles.forEach((tile, idx) => {
        triggerTileFlip(tile, idx * 45, originalColors[idx]);
      });

      setTimeout(() => {
        cubeScrambled = false;
        cubeAnimating = false;
        if (cubeStateEl) {
          cubeStateEl.textContent = TRANSLATIONS[currentLang]['cube.stateSolved'];
        }
      }, 560);
    });

    // Clicking any tile resets filter to show it and smoothly highlights the target project
    cubeTiles.forEach((tile) => {
      tile.addEventListener('click', () => {
        const targetId = tile.getAttribute('data-target');
        setFilter('all');
        if (!targetId) return;
        const targetEl = document.getElementById(targetId);
        if (targetEl) {
          targetEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
          if (targetEl.classList.contains('bento-card')) {
            targetEl.classList.add('is-highlighted');
            setTimeout(() => targetEl.classList.remove('is-highlighted'), 1800);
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
        }, 1800);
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
    printBtn.addEventListener('click', () => {
      window.print();
    });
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

  // Initialize language on load
  applyLanguage(detectInitialLang());
})();
