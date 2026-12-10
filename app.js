'use strict';

(function () {
  // =========================================================================
  // 1. EN / ES UI Copy - Plain Human Builder Voice, Zero Sales Pitch
  // =========================================================================
  const TRANSLATIONS = {
    en: {
      pageTitle: 'Juan David Quijano | Forward Deployed AI Engineer',
      'intro.sub': 'Forward Deployed AI Engineer, Bentho',
      'intro.start': 'Start →',
      'intro.summary': 'See summary →',
      'nav.cv': 'CV',
      'nav.contact': 'Contact',
      'intro.hint': 'Scroll to solve it, one face per project',

      'fin.eyebrow': 'Megaminx solved',
      'fin.role': 'Forward Deployed AI Engineer at Bentho · Tunja, Colombia',
      'fin.bio':
        'I build AI systems that healthcare, legal, fintech and e-commerce teams use every day: RAG, agents, and pipelines on our own GPUs.',
      'fin.faces': 'Projects',
      'fin.eduTitle': 'Education & honors',
      'fin.edu':
        'B.S. Data & AI Engineering, Universidad Santo Tomás Tunja (2028) · Premio Excelencia Tomasina 2025 & 2026 · Systems Technician, Instituto Cenis · Spanish (native), English (B2)',


      'solved.again': 'Scramble again',
      'solved.cv': 'CV (PDF)',
      'solved.email': 'Email',
      'solved.copied': 'Email copied',

      'dock.solve': 'Solve',
      'dock.pause': 'Pause',
      'dock.scramble': 'Scramble',
      'dock.index': 'Index',
      'drawer.eyebrow': 'PORTFOLIO',
      'drawer.title': 'Project Index',
      'drawer.close': 'Close (Esc)',
      'more.read': 'Read more',
      'sf.copy': 'Copy',
      'sf.copied': 'Copied',
      'sf.open': 'Open to Forward Deployed and AI engineering roles',
      'more.context': 'Context',
      'more.role': 'My part',
      'more.built': 'What I built',
      'more.outcome': 'What came out of it',
      'more.team': 'Team',
      'more.view': 'See it on the cube',
      'drawer.cv': 'Download CV',
      'cube.fallback': 'Interactive 3D Megaminx requires WebGL. Use the Index below to browse the projects.',

      'cv.role': 'Forward Deployed AI Engineer · Co-founder at Bentho',
      'cv.d1': 'Jun 2026 – Present',
      'cv.d3': 'Apr – Sep 2026',
      'cv.dEdu': 'Jan 2025 – Nov 2028',
      'cv.os': 'Open source:',
      'cv.expTitle': 'Experience & Research',
      'cv.e1': 'Bentho · Co-founder & Forward Deployed AI Engineer',
      'cv.e1b1':
        'Build Bentho’s modules (agents, databases, and external connectors like WhatsApp, Kommo, and Tienda Nube), including agents on LangGraph and Deep Agents, plus MCP servers, evals, and a RAG-to-Video pipeline on self-hosted GPUs with local quantization.',
      'cv.e1b2':
        'Added prompt cache-hit layers, shorter context/agent loops, hybrid GPU vs. API routing, and self-configurable (RSI) UIs.',
      'cv.e2': 'Tecnológico de Monterrey (Programa Delfín) · 31st Research Summer Fellow',
      'cv.e2b1':
        '6-person international team (Tec de Monterrey, Colima, USTA, China PhD); co-built TikTok, Instagram, and Facebook data pipelines for MindTrack.',
      'cv.e3': 'Proyecto Everwood (Living Labs) · Technical Lead (16-Student Team)',
      'cv.e3b1':
        'Led 16 students in sales data cleaning and ML; trained and delivered the final Microsoft LightGBM messaging-window model.',
      'cv.e4': 'Hospital San Rafael × Living Labs · AI Hardware & GPU Developer',
      'cv.e4b1':
        'Synced local GPUs for private healthcare LLM inference, GGUF/FP16/int8 quantization, and on-prem fine-tuning.',
      'cv.e5': 'SYNTHESIS & SEEDIA · Research Leader & ML Researcher',
      'cv.e5b1':
        'Lead Proyecto Tri 3D Wi-Fi CSI sensing (4x ESP32-S3, Raspberry Pi, 3D Voxel Cross-Attention) and build SEEDIA offline quantized Gemma 4 mobile tutor.',
      'cv.eduTitle': 'Education',
      'cv.tech': 'Systems Technician · Instituto Cenis de Colombia',
      'cv.dTech': 'Jul 2023 – Dec 2024',
      'cv.honorsTitle': 'Honors',
      'cv.h1': 'Premio Excelencia Tomasina 2025 & 2026',
      'cv.h2': '2nd place, Data Cleaning Hackathon',
      'cv.h3': '6th place, Programming Hackathon',
      'cv.skillsTitle': 'Skills',
      'cv.sk1t': 'AI systems',
      'cv.sk1': 'LangGraph, LangChain, Deep Agents, RAG, MCP, AI tracing, evals, prompt caching, context engineering',
      'cv.sk2t': 'Models & GPUs',
      'cv.sk2': 'Local inference, GGUF / FP16 / int8 quantization, fine-tuning, multi-GPU, ONNX',
      'cv.sk3t': 'Data & ML',
      'cv.sk3': 'Python, social and web data extraction, tabular ML, computer vision',
      'cv.sk4t': 'Engineering',
      'cv.langTitle': 'Languages',
      'cv.langs': 'Spanish (native) · English (B2)',
      'cv.updated': 'Updated December 2026',
      'cv.edu1': 'Universidad Santo Tomás Tunja · B.S. in Data & AI Engineering',
      'cv.honor':
        'Premio Excelencia Tomasina (2025 & 2026) · 2nd Place Data Cleaning Hackathon · 6th Place Programming Hackathon.',
      'cv.edu2':
        'Systems Technician (Instituto Cenis de Colombia, Jul 2023 – Dec 2024) · Languages: Spanish (Native), English (B2).'
    },

    es: {
      pageTitle: 'Juan David Quijano | Forward Deployed AI Engineer',
      'intro.sub': 'Forward Deployed AI Engineer, Bentho',
      'intro.start': 'Empezar →',
      'intro.summary': 'Ver resumen →',
      'nav.cv': 'CV',
      'nav.contact': 'Contacto',
      'intro.hint': 'Haz scroll para resolverlo, una cara por proyecto',

      'fin.eyebrow': 'Megaminx resuelto',
      'fin.role': 'Forward Deployed AI Engineer en Bentho · Tunja, Colombia',
      'fin.bio':
        'Construyo sistemas de IA que equipos de salud, legal, fintech y e-commerce usan todos los días: RAG, agentes y pipelines en GPUs propias.',
      'fin.faces': 'Proyectos',
      'fin.eduTitle': 'Formación y distinciones',
      'fin.edu':
        'Ingeniería de Datos e IA, Universidad Santo Tomás Tunja (2028) · Premio Excelencia Tomasina 2025 y 2026 · Técnico en Sistemas, Instituto Cenis · Español (nativo), inglés (B2)',


      'solved.again': 'Mezclar de nuevo',
      'solved.cv': 'CV (PDF)',
      'solved.email': 'Correo',
      'solved.copied': 'Correo copiado',

      'dock.solve': 'Resolver',
      'dock.pause': 'Pausar',
      'dock.scramble': 'Mezclar',
      'dock.index': 'Índice',
      'drawer.eyebrow': 'PORTAFOLIO',
      'drawer.title': 'Índice de proyectos',
      'drawer.close': 'Cerrar (Esc)',
      'more.read': 'Leer más',
      'sf.copy': 'Copiar',
      'sf.copied': 'Copiado',
      'sf.open': 'Disponible para roles de Forward Deployed e ingeniería de IA',
      'more.context': 'Contexto',
      'more.role': 'Mi parte',
      'more.built': 'Qué construí',
      'more.outcome': 'Qué quedó',
      'more.team': 'Equipo',
      'more.view': 'Ver en el cubo',
      'drawer.cv': 'Descargar CV',
      'cube.fallback': 'El Megaminx 3D interactivo requiere WebGL. Usa el Índice abajo para ver los proyectos.',

      'cv.role': 'Forward Deployed AI Engineer · Cofundador de Bentho',
      'cv.d1': 'Jun 2026 – Actualidad',
      'cv.d3': 'Abr – Sep 2026',
      'cv.dEdu': 'Ene 2025 – Nov 2028',
      'cv.os': 'Open source:',
      'cv.expTitle': 'Experiencia e investigación',
      'cv.e1': 'Bentho · Cofundador y Forward Deployed AI Engineer',
      'cv.e1b1':
        'Construyo los módulos de Bentho (agentes, bases de datos y conectores externos como WhatsApp, Kommo y Tienda Nube), con agentes en LangGraph y Deep Agents, además de servidores MCP, evals y un pipeline RAG-to-Video en GPUs propias con cuantización local.',
      'cv.e1b2':
        'Agregué capas de cache-hit, ajuste de contexto y loops, ruteo híbrido GPU local vs. API e interfaces adaptativas (RSI).',
      'cv.e2': 'Tecnológico de Monterrey (Programa Delfín) · XXXI Verano de Investigación',
      'cv.e2b1':
        'Equipo internacional de 6 personas (Tec de Monterrey, Colima, USTA, PhD China); co-construí pipelines de TikTok, Instagram y Facebook para MindTrack.',
      'cv.e3': 'Proyecto Everwood (Living Labs) · Líder técnico (16 estudiantes)',
      'cv.e3b1':
        'Lideré a 16 estudiantes en limpieza de datos y ML de ventas; entrené y entregué el modelo final en Microsoft LightGBM de horarios óptimos.',
      'cv.e4': 'Hospital San Rafael × Living Labs · Desarrollador de hardware IA y GPUs',
      'cv.e4b1':
        'Sincronicé GPUs locales para inferencia privada en salud, cuantización GGUF/FP16/int8 y fine-tuning local.',
      'cv.e5': 'SYNTHESIS y SEEDIA · Líder e investigador ML',
      'cv.e5b1':
        'Lidero Proyecto Tri Wi-Fi CSI 3D (4x ESP32-S3, Raspberry Pi, 3D Voxel Cross-Attention) y construyo el tutor offline Gemma 4 en SEEDIA.',
      'cv.eduTitle': 'Educación',
      'cv.tech': 'Técnico Laboral en Sistemas · Instituto Cenis de Colombia',
      'cv.dTech': 'Jul 2023 – Dic 2024',
      'cv.honorsTitle': 'Distinciones',
      'cv.h1': 'Premio Excelencia Tomasina 2025 y 2026',
      'cv.h2': '2.º puesto, Hackathon de Limpieza de Datos',
      'cv.h3': '6.º puesto, Hackathon de Programación',
      'cv.skillsTitle': 'Habilidades',
      'cv.sk1t': 'Sistemas de IA',
      'cv.sk1': 'LangGraph, LangChain, Deep Agents, RAG, MCP, trazabilidad de IA, evals, prompt caching, context engineering',
      'cv.sk2t': 'Modelos y GPUs',
      'cv.sk2': 'Inferencia local, cuantización GGUF / FP16 / int8, fine-tuning, multi-GPU, ONNX',
      'cv.sk3t': 'Datos y ML',
      'cv.sk3': 'Python, extracción de datos de redes y web, ML tabular, visión por computador',
      'cv.sk4t': 'Ingeniería',
      'cv.langTitle': 'Idiomas',
      'cv.langs': 'Español (nativo) · Inglés (B2)',
      'cv.updated': 'Actualizado diciembre 2026',
      'cv.edu1': 'Universidad Santo Tomás Tunja · Ingeniería de Datos e IA',
      'cv.honor':
        'Premio Excelencia Tomasina (2025 y 2026) · 2.º Hackathon de Limpieza de Datos · 6.º Hackathon de Programación.',
      'cv.edu2':
        'Técnico Laboral en Sistemas (Instituto Cenis de Colombia, jul 2023 – dic 2024) · Idiomas: Español (nativo), Inglés (B2).'
    }
  };

  // =========================================================================
  // 2. Twelve Verified Projects + Refined Matte Pastel Palette
  // =========================================================================
  const PROJECTS = [
    {
      id: 0,
      color: '#F38020',
      stack: 'FastAPI · Multi-Tenant RAG · RAG-to-Video · Prompt Caching · Self-Hosted GPU · RSI UI',
      links: [{ label: 'bentho.ai ↗', href: 'https://bentho.ai' }],
      en: {
        short: 'Bentho: RAG, Agents & RAG-to-Video',
        title: 'Bentho',
        sub: 'Co-founder & Forward Deployed AI Engineer',
        date: 'Jun 2026 – Present',
        body:
          'Teams in healthcare, legal, fintech and e-commerce were losing hours searching for information and answering customers. Bentho is built from modules: each one is an agent like Claris, a database, or an external connector such as WhatsApp, Kommo or Tienda Nube. I build them, along with a video pipeline on our own GPUs. Non-technical staff run it every day.'
      },
      es: {
        short: 'Bentho: RAG, agentes y RAG-to-Video',
        title: 'Bentho',
        sub: 'Cofundador y Forward Deployed AI Engineer',
        date: 'Jun 2026 – Actualidad',
        body:
          'Equipos de salud, legal, fintech y e-commerce perdían horas buscando información y respondiendo clientes. Bentho se arma con módulos: cada uno es un agente como Claris, una base de datos o un conector externo como WhatsApp, Kommo o Tienda Nube. Los construyo, junto con un pipeline de video en GPUs propias. Lo operan personas no técnicas a diario.'
      }
    },
    {
      id: 1,
      color: '#2563EB',
      stack: 'Multi-GPU Sync · GGUF / FP16 / int8 · On-Prem LLM · Fine-Tuning',
      links: [],
      en: {
        short: 'Hospital San Rafael: Local GPU Sync',
        title: 'Hospital San Rafael × Living Labs',
        sub: 'AI Hardware & GPU Developer',
        date: 'Apr – Sep 2026',
        note: 'Boyacá, Colombia · Private healthcare infra',
        body:
          'Clinical data could not leave for external APIs, and a single GPU was too small for useful models. I synced several local GPUs for inference, compared GGUF, FP16 and int8 quantization, and set up fine-tuning that runs inside the hospital.'
      },
      es: {
        short: 'Hospital San Rafael: GPUs locales',
        title: 'Hospital San Rafael × Living Labs',
        sub: 'Desarrollador de hardware IA y GPUs',
        date: 'Abr – Sep 2026',
        note: 'Boyacá, Colombia · Infra privada en salud',
        body:
          'Los datos clínicos no podían salir a APIs externas y una sola GPU no alcanzaba para modelos útiles. Sincronicé varias GPUs locales para inferencia, comparé cuantizaciones GGUF, FP16 e int8 y dejé el fine-tuning corriendo dentro del hospital.'
      }
    },
    {
      id: 2,
      color: '#16A34A',
      stack: 'Technical Lead (16) · Microsoft LightGBM · Python · Tabular ML · Living Labs',
      links: [],
      en: {
        short: 'Everwood: 16-Dev Lead & LightGBM',
        title: 'Proyecto Everwood',
        sub: 'Technical Lead (16-Student Team)',
        date: 'Apr – Sep 2026',
        note: 'Private research · Walkthrough on request',
        body:
          'Sales messages went out at random times and the history was scattered across tables. I led 16 students through the data cleanup and trained the LightGBM model we delivered, which tells the team when to contact each customer.'
      },
      es: {
        short: 'Everwood: líder 16 devs y LightGBM',
        title: 'Proyecto Everwood',
        sub: 'Líder técnico (equipo de 16 estudiantes)',
        date: 'Abr – Sep 2026',
        note: 'Investigación privada · Detalle bajo solicitud',
        body:
          'Los mensajes de venta salían a cualquier hora y el historial estaba disperso. Lideré a 16 estudiantes en la limpieza de datos y entrené el modelo LightGBM que se entregó: indica en qué franja contactar a cada cliente.'
      }
    },
    {
      id: 3,
      color: '#CA8A04',
      stack: 'Tec de Monterrey · Programa Delfín · TikTok / IG / FB Pipelines · NLP',
      links: [],
      en: {
        short: 'Tec de Monterrey: MindTrack Pipeline',
        title: 'Tec de Monterrey: MindTrack',
        sub: '31st Research Summer Fellow (Programa Delfín)',
        date: 'Jun – Jul 2026',
        note: 'International 6-person research team',
        body:
          'A mental-health study, approved by the hospital and the patients, needed social media data in one consistent format. With a teammate from Tec I built the TikTok, Instagram and Facebook extraction that fed the team\'s model.'
      },
      es: {
        short: 'Tec de Monterrey: MindTrack Pipeline',
        title: 'Tec de Monterrey: MindTrack',
        sub: 'Investigador XXXI Verano Científico (Programa Delfín)',
        date: 'Jun – Jul 2026',
        note: 'Equipo internacional de 6 investigadores',
        body:
          'Un estudio sobre salud mental, con permiso del hospital y de los pacientes, necesitaba datos de redes en un solo formato. Con un compañero del Tec construí la extracción de TikTok, Instagram y Facebook que alimentó el modelo del equipo.'
      }
    },
    {
      id: 4,
      color: '#DC2626',
      stack: '4x ESP32-S3 · Raspberry Pi · Wi-Fi CSI · Faraday Cavity · 3D Voxel Cross-Attention',
      links: [
        { label: 'tri-captura-csi ↗', href: 'https://github.com/triceraptor-Usta/tri-captura-csi' },
        { label: 'tri-localizacion-2d ↗', href: 'https://github.com/triceraptor-Usta/tri-localizacion-2d' }
      ],
      en: {
        short: 'Proyecto Tri: 3D Wi-Fi CSI',
        title: 'Proyecto Tri: 3D Wi-Fi CSI',
        sub: 'Research Leader · SYNTHESIS',
        date: '2025 – 2026',
        body:
          'Locating a person without cameras means separating tiny Wi-Fi signal changes from noise. I built a capture rig with 4 ESP32-S3 boards in a Faraday cavity, synced by a Raspberry Pi, plus 3D Voxel Cross-Attention models. Capture and 2D localization are public.'
      },
      es: {
        short: 'Proyecto Tri: Wi-Fi CSI 3D',
        title: 'Proyecto Tri: Wi-Fi CSI 3D',
        sub: 'Líder de investigación · SYNTHESIS',
        date: '2025 – 2026',
        body:
          'Ubicar a una persona sin cámaras exige separar cambios mínimos de la señal Wi-Fi del ruido. Armé una captura con 4 ESP32-S3 en cavidad de Faraday, sincronizada por Raspberry Pi, y modelos 3D Voxel Cross-Attention. La captura y la localización 2D ya son públicas.'
      }
    },
    {
      id: 5,
      color: '#7FA7F4',
      stack: 'Quantized Gemma 4 · On-Device Inference · Mobile EdTech · Rural STEM',
      links: [],
      en: {
        short: 'SEEDIA: Offline Gemma 4 Tutor',
        title: 'SEEDIA: Offline Gemma 4 Tutor',
        sub: 'ML Researcher · SEEDIA',
        date: '2025 – 2026',
        note: 'University research · Rural STEM',
        body:
          'Many rural schools have no stable internet, so a cloud tutor is useless in class. I packaged a quantized Gemma 4 that runs offline on a phone and asks guiding questions instead of handing out answers.'
      },
      es: {
        short: 'SEEDIA: tutor offline Gemma 4',
        title: 'SEEDIA: tutor offline Gemma 4',
        sub: 'Investigador ML · SEEDIA',
        date: '2025 – 2026',
        note: 'Investigación universitaria · STEM rural',
        body:
          'En muchos colegios rurales no hay internet estable y un tutor en la nube no sirve en clase. Empaqueté Gemma 4 cuantizado para correr sin conexión en el celular, con preguntas que guían el razonamiento en vez de dar la respuesta.'
      }
    },
    {
      id: 6,
      color: '#A8A29E',
      stack: 'Python · Windows Port · msvcrt.locking · Keyring · PowerShell · Live Dashboard',
      links: [{ label: 'github.com/114juan/headroom-windows-c ↗', href: 'https://github.com/114juan/headroom-windows-c' }],
      en: {
        short: 'headroom-windows-c: Windows Port',
        title: 'headroom-windows-c',
        sub: 'Open-Source Windows Port & AI CLI',
        date: 'Windows / Python',
        body:
          'headroom only ran on Unix. I ported it to Windows (msvcrt.locking, Keyring, PowerShell) and added Grok and Antigravity tracking, account rotation and a live dashboard.'
      },
      es: {
        short: 'headroom-windows-c: port Windows',
        title: 'headroom-windows-c',
        sub: 'Port a Windows y CLI de capacidad IA',
        date: 'Windows / Python',
        body:
          'headroom solo funcionaba en Unix. Lo porté a Windows (msvcrt.locking, Keyring, PowerShell) y le sumé seguimiento de Grok y Antigravity, rotación de cuentas y un dashboard en vivo.'
      }
    },
    {
      id: 7,
      color: '#F3C39A',
      stack: 'Python · FastAPI · Live URL Retrieval · Stance Filter · EN / ES · Pytest',
      links: [{ label: 'github.com/114juan/factcheck-lens ↗', href: 'https://github.com/114juan/factcheck-lens' }],
      en: {
        short: 'factcheck-lens: News Verification',
        title: 'factcheck-lens',
        sub: 'Open-Source News Claim Verification API',
        date: 'MIT',
        body:
          'LLM fact-checkers answer from memory and hide their sources. This FastAPI service reads live pages, filters sources by country and stance, flags fallacies, and returns the verdict with the excerpts behind it.'
      },
      es: {
        short: 'factcheck-lens: verificador noticias',
        title: 'factcheck-lens',
        sub: 'API open source de verificación de noticias',
        date: 'MIT',
        body:
          'Los verificadores con LLM responden de memoria y no muestran sus fuentes. Este servicio en FastAPI consulta páginas en vivo, filtra fuentes por país y postura, señala falacias y devuelve el veredicto con los extractos que lo sostienen.'
      }
    },
    {
      id: 8,
      color: '#7CC795',
      stack: 'Zero-Dependency Python · Quote Verification · Transcript Timestamps · JSON Schema',
      links: [{ label: 'github.com/114juan/cite-lens ↗', href: 'https://github.com/114juan/cite-lens' }],
      en: {
        short: 'cite-lens: Citation Evals',
        title: 'cite-lens',
        sub: 'Zero-Dependency Citation Evaluation Library',
        date: 'MIT',
        body:
          'RAG summaries invent quotes or pin them to the wrong timestamp. A dependency-free Python library that checks each quote word for word, snaps it to its timestamp, and validates the JSON before anything ships.'
      },
      es: {
        short: 'cite-lens: evals de citas',
        title: 'cite-lens',
        sub: 'Librería Python sin dependencias para citas',
        date: 'MIT',
        body:
          'Los resúmenes con RAG inventan citas o las ubican en el minuto equivocado. Es una librería Python sin dependencias que comprueba cada cita literal, la ajusta a su marca de tiempo y valida el JSON antes de publicar.'
      }
    },
    {
      id: 9,
      color: '#F2C14E',
      stack: 'FastAPI · ONNX Parakeet · Silero VAD · CPU Docker · ffmpeg Pipes · /metrics',
      links: [{ label: 'github.com/114juan/voxcube-stt ↗', href: 'https://github.com/114juan/voxcube-stt' }],
      en: {
        short: 'voxcube-stt: ONNX Speech Service',
        title: 'voxcube-stt',
        sub: 'PyTorch-Free CPU Speech-to-Text Microservice',
        date: 'MIT',
        body:
          'Whisper on PyTorch bloats images and asks for a GPU even for a handful of clips. This microservice transcribes on CPU with ONNX Parakeet and Silero VAD, pipes audio through ffmpeg in memory, and exposes /metrics.'
      },
      es: {
        short: 'voxcube-stt: servicio STT ONNX',
        title: 'voxcube-stt',
        sub: 'Microservicio STT en CPU sin PyTorch',
        date: 'MIT',
        body:
          'Whisper con PyTorch infla las imágenes y pide GPU incluso para pocos audios. Este microservicio transcribe en CPU con ONNX Parakeet y Silero VAD, pasa el audio por ffmpeg en memoria y expone /metrics.'
      }
    },
    {
      id: 10,
      color: '#F08A8A',
      stack: 'YOLOv8 · DeepFace · Docker Workers · Redis State · MQTT Actuators',
      links: [{ label: 'github.com/114juan/Mosasaurus-FaceRec ↗', href: 'https://github.com/114juan/Mosasaurus-FaceRec' }],
      en: {
        short: 'Mosasaurus-FaceRec: Edge Vision',
        title: 'Mosasaurus-FaceRec',
        sub: 'Real-Time Edge-Cloud Vision Loop',
        date: 'Public Repo',
        body:
          'Face detection and physical actuators on one thread stall each other. I split YOLOv8 and DeepFace into Docker workers with Redis state and MQTT commands, so the hardware reacts without dropping frames.'
      },
      es: {
        short: 'Mosasaurus-FaceRec: visión edge',
        title: 'Mosasaurus-FaceRec',
        sub: 'Pipeline de visión edge-cloud en tiempo real',
        date: 'Repo público',
        body:
          'Detección facial y actuadores físicos en el mismo hilo se traban. Separé YOLOv8 y DeepFace en workers Docker con estado en Redis y comandos por MQTT, así el hardware responde sin perder cuadros.'
      }
    },
    {
      id: 11,
      color: '#EAE6DF',
      stack: 'Python · Invoice OCR · PDF & Photo Parsing · Normalized ETL Tables',
      links: [{ label: 'github.com/114juan/Bill-Analyst ↗', href: 'https://github.com/114juan/Bill-Analyst' }],
      en: {
        short: 'Bill-Analyst: Invoice OCR',
        title: 'Bill-Analyst',
        sub: 'Automated Invoice OCR & ETL Parser',
        date: 'Public Repo',
        body:
          'Typing invoices by hand causes errors and slows down closing the books. These scripts read PDFs and photos, pull vendor, dates, totals and line items, and output tables ready for accounting.'
      },
      es: {
        short: 'Bill-Analyst: OCR de facturas',
        title: 'Bill-Analyst',
        sub: 'Scripts OCR para facturas y ETL',
        date: 'Repo público',
        body:
          'Digitar facturas a mano genera errores y frena el cierre contable. Los scripts leen PDFs y fotos, extraen proveedor, fechas, totales e ítems y entregan tablas listas para contabilidad.'
      }
    }
  ];

  // =========================================================================
  // 3. State & DOM References
  // =========================================================================
  let currentLang = 'en';
  let engine = null;
  let lastRenderedRouteKey = '';
  let renderedFaceKey = '';

  let lastState = {
    progress: 0,
    stage: 0,
    activeFaceId: 0,
    phase: 0,
    beat: 'intro-open',
    overlayOpacity: 0,
    finaleSide: 1,
    isFinale: false,
    solvingPath: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11],
    solvedSteps: new Array(12).fill(false),
    solvedCount: 0,
    percent: 0,
    isSolved: false,
    isSolving: false,
    isScrambling: false
  };

  const $ = (id) => document.getElementById(id);

  const introCaption = $('intro-caption');
  const faceText = $('face-text');

  const finaleEl = $('finale');
  const finaleInner = $('finale-inner');
  const finaleList = $('finale-list');
  const siteNav = $('site-nav');

  const dockDotsEl = $('dock-dots');
  const dockPrevBtn = $('dock-prev');
  const dockNextBtn = $('dock-next');
  const dockSolveBtn = $('dock-solve');
  const dockSolveLabel = $('dock-solve-label');
  const dockIndexBtn = $('dock-index');

  const hoverPill = $('cube-hover-pill');
  const hoverDot = $('hover-dot');
  const hoverLabel = $('hover-label');

  const drawerEl = $('index-drawer');
  const drawerListEl = $('drawer-list');
  const drawerProgressEl = $('drawer-progress');

  function safeDotColor(hex) {
    return hex === '#EAE6DF' ? '#B8B2A8' : hex;
  }


  function smooth(a, b, x) {
    const t = Math.max(0, Math.min(1, (x - a) / (b - a)));
    return t * t * (3 - 2 * t);
  }

  function detectInitialLang() {
    const params = new URLSearchParams(window.location.search);
    const q = (params.get('lang') || '').toLowerCase();
    if (q === 'es' || q === 'en') return q;
    try {
      const saved = localStorage.getItem('quijano_lang');
      if (saved === 'es' || saved === 'en') return saved;
    } catch (e) {}
    return 'en';
  }

  // =========================================================================
  // 4. Progress ticks, on-face text, finale summary, index drawer
  // =========================================================================
  function buildTicks(route) {
    if (!dockDotsEl) return;
    dockDotsEl.textContent = '';
    route.forEach((faceId, stepIdx) => {
      const p = PROJECTS[faceId];
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'nav-tick';
      btn.style.setProperty('--tick-color', safeDotColor(p.color));
      btn.setAttribute('title', p[currentLang].short);
      btn.setAttribute('aria-label', p[currentLang].short);
      btn.addEventListener('click', () => engine && engine.goToStep(stepIdx + 1));
      dockDotsEl.appendChild(btn);
    });
  }

  function renderFaceText(faceId) {
    const p = PROJECTS[faceId] || PROJECTS[0];
    const copy = p[currentLang] || p.en;
    if (!faceText) return;
    $('ft-date').textContent = copy.date;
    $('ft-title').textContent = copy.title;
    $('ft-sub').textContent = copy.sub;
    $('ft-body').textContent = copy.body;
    $('ft-stack').textContent = p.stack;

    const links = $('ft-links');
    links.textContent = '';
    if (p.links && p.links.length) {
      p.links.forEach((lnk) => {
        const a = document.createElement('a');
        a.href = lnk.href;
        a.target = '_blank';
        a.rel = 'noopener noreferrer';
        a.textContent = lnk.label;
        links.appendChild(a);
      });
    } else if (copy.note) {
      const span = document.createElement('span');
      span.className = 'ft-note';
      span.textContent = copy.note;
      links.appendChild(span);
    }
  }

  function renderFinaleList() {
    if (!finaleList) return;
    finaleList.textContent = '';
    const route = lastState.solvingPath || [];
    route.forEach((faceId, stepIdx) => {
      const p = PROJECTS[faceId];
      const copy = p[currentLang] || p.en;
      const li = document.createElement('li');
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.addEventListener('click', () => openDetail(faceId));
      const sq = document.createElement('span');
      sq.className = 'sq';
      sq.style.background = safeDotColor(p.color);
      const t = document.createElement('span');
      t.className = 'fl-title';
      t.textContent = copy.title;
      const d = document.createElement('span');
      d.className = 'fl-date';
      d.textContent = copy.date;
      btn.append(sq, t, d);
      li.appendChild(btn);
      finaleList.appendChild(li);
    });
  }

  function renderDrawer() {
    if (!drawerListEl) return;
    drawerListEl.textContent = '';
    const isEs = currentLang === 'es';
    const route = lastState.solvingPath || [];

    route.forEach((faceId, stepIdx) => {
      const p = PROJECTS[faceId];
      const copy = p[currentLang] || p.en;
      const row = document.createElement('button');
      row.type = 'button';
      row.className = 'drawer-row';
      row.classList.toggle('is-active', lastState.stage === stepIdx + 1);
      row.addEventListener('click', () => {
        closeDrawer();
        if (engine) engine.goToStep(stepIdx + 1);
      });

      const left = document.createElement('div');
      left.className = 'drawer-row-left';
      const dot = document.createElement('span');
      dot.className = 'sq';
      dot.style.background = safeDotColor(p.color);
      const textBox = document.createElement('div');
      textBox.style.minWidth = '0';
      const title = document.createElement('div');
      title.className = 'drawer-row-title';
      title.textContent = copy.title;
      const sub = document.createElement('div');
      sub.className = 'drawer-row-sub';
      sub.textContent = copy.date;
      textBox.append(title, sub);
      left.append(dot, textBox);

      const solved = !!(lastState.solvedSteps && lastState.solvedSteps[stepIdx]);
      const status = document.createElement('span');
      status.className = 'drawer-row-status' + (solved ? ' is-solved' : '');
      status.textContent = solved ? (isEs ? 'Resuelta' : 'Solved') : isEs ? 'Mezclada' : 'Scrambled';

      row.append(left, status);
      drawerListEl.appendChild(row);
    });

    if (drawerProgressEl) {
      drawerProgressEl.textContent = isEs ? 'Toca un proyecto para ir a su cara' : 'Pick a project to jump to its face';
    }
  }

  // Menu swaps between the bottom bar and the top header with a short fade
  let navMode = 'bar';
  let navSwapTimer = null;
  function setNavMode(mode) {
    if (!siteNav || mode === navMode) return;
    navMode = mode;
    clearTimeout(navSwapTimer);
    siteNav.classList.add('is-swapping');
    navSwapTimer = setTimeout(() => {
      siteNav.classList.toggle('is-header', mode === 'header');
      requestAnimationFrame(() => siteNav.classList.remove('is-swapping'));
    }, 180);
  }

  function syncUI(state) {
    lastState = state;
    const dict = TRANSLATIONS[currentLang];

    const routeKey = (state.solvingPath || []).join(',');
    if (routeKey && routeKey !== lastRenderedRouteKey) {
      lastRenderedRouteKey = routeKey;
      buildTicks(state.solvingPath);
      renderFinaleList();
    }

    if (introCaption) {
      introCaption.classList.toggle('is-hidden', state.progress > 0.04 || state.isScrambling);
    }

    setNavMode(state.isFinale && !state.isScrambling ? 'header' : 'bar');
    if (finaleEl) {
      finaleEl.classList.toggle('side-left', state.finaleSide > 0);
      finaleEl.classList.toggle('side-right', state.finaleSide < 0);
    }

    if (dockDotsEl) {
      dockDotsEl.querySelectorAll('.nav-tick').forEach((dot, idx) => {
        dot.classList.toggle('is-solved', !!(state.solvedSteps && state.solvedSteps[idx]));
        dot.classList.toggle('is-active', state.stage === idx + 1);
      });
    }

    if (dockPrevBtn) dockPrevBtn.disabled = state.stage <= 0 || state.isScrambling;
    if (dockNextBtn) dockNextBtn.disabled = state.stage >= 13 || state.isScrambling;
    if (dockSolveBtn) {
      if (dockSolveLabel) dockSolveLabel.textContent = state.isSolving ? dict['dock.pause'] : dict['dock.solve'];
      dockSolveBtn.classList.toggle('is-running', state.isSolving);
    }

    renderDrawer();
  }

  // ---- per-frame: print the project on the center piece of the face ------
  // Box size in CSS px, its width in world units on the piece, and the
  // height of the piece's top surface when the face is open.
  function faceTextLayout() {
    return window.innerWidth >= 860
      ? { w: 560, h: 382, worldW: 0.44, lift: 1.24 }
      : { w: 330, h: 400, worldW: 0.34, lift: 1.24 };
  }

  let faceTextOn = false;
  function updateFaceText(info) {
    if (!faceText || !engine) return;
    const r = info.readT;
    if (r < 0 || lastState.isScrambling) {
      if (faceTextOn) {
        faceTextOn = false;
        faceText.classList.remove('is-on');
        faceText.style.opacity = '0';
        faceText.setAttribute('aria-hidden', 'true');
      }
      return;
    }
    const L = faceTextLayout();
    const worldH = (L.worldW * L.h) / L.w;
    const pts = engine.projectFaceRect(L.worldW, worldH, L.lift);
    if (!pts) return;

    // The camera faces the piece head-on while reading, so a 2D affine map
    // from three corners is exact enough and keeps the text sharp.
    const ax = (pts[1].x - pts[0].x) / L.w;
    const ay = (pts[1].y - pts[0].y) / L.w;
    const cx = (pts[3].x - pts[0].x) / L.h;
    const cy = (pts[3].y - pts[0].y) / L.h;
    faceText.style.width = L.w + 'px';
    faceText.style.height = L.h + 'px';
    faceText.style.transform =
      'matrix(' + [ax, ay, cx, cy, pts[0].x, pts[0].y].map((v) => v.toFixed(4)).join(',') + ')';
    if (!faceTextOn) {
      faceTextOn = true;
      const key = info.faceId + ':' + currentLang;
      if (key !== renderedFaceKey) {
        // Swap the content only while invisible: cut any fade-out that is
        // still running so the previous project never shows the new text
        // (and the new project never flashes during the old fade).
        faceText.style.transition = 'none';
        faceText.style.opacity = '0';
        void faceText.offsetWidth;
        renderedFaceKey = key;
        renderFaceText(info.faceId);
        faceText.style.transition = '';
      }
      faceText.classList.add('is-on');
      faceText.setAttribute('aria-hidden', 'false');
    }
    faceText.style.opacity = String(smooth(0.02, 0.12, r) * (1 - smooth(0.88, 0.98, r)));
  }

  const footerEl = $('site-footer');
  // Phones: the footer lives at the end of the scrollable summary.
  // Desktop: it is a fixed bar along the bottom of the finale.
  const footerHome = footerEl ? footerEl.parentNode : null;
  const footerNext = footerEl ? footerEl.nextSibling : null;
  function placeFooter() {
    if (!footerEl || !finaleInner) return;
    const phone = window.innerWidth < 860;
    if (phone && footerEl.parentNode !== finaleInner) finaleInner.appendChild(footerEl);
    if (!phone && footerEl.parentNode !== footerHome) footerHome.insertBefore(footerEl, footerNext);
    footerEl.classList.toggle('in-summary', phone);
  }
  placeFooter();
  window.addEventListener('resize', placeFooter);

  function updateFinale(info) {
    if (!finaleEl) return;
    // During "scramble again" finaleU eases back to 0, so this fades out
    // together with the cube sliding back to the center.
    const o = info.finaleU > 0 ? smooth(0.55, 0.85, info.finaleU) : 0;
    const visible = o > 0.01;
    if (footerEl) {
      footerEl.classList.toggle('is-visible', visible);
      footerEl.setAttribute('aria-hidden', String(!visible));
      footerEl.style.opacity = visible ? String(smooth(0.7, 0.95, info.finaleU)) : '0';
      if (lastState.isScrambling) footerEl.style.pointerEvents = 'none';
      else footerEl.style.pointerEvents = '';
    }
    finaleEl.classList.toggle('is-visible', visible);
    finaleEl.setAttribute('aria-hidden', String(!visible));
    finaleEl.style.opacity = visible ? String(o) : '0';
    finaleEl.style.transform = 'translateY(' + ((1 - o) * 14).toFixed(1) + 'px)';
  }

  function onFrame(info) {
    updateFaceText(info);
    updateFinale(info);
  }

  function applyLanguage(lang) {
    if (!TRANSLATIONS[lang]) return;
    currentLang = lang;
    const dict = TRANSLATIONS[lang];

    document.documentElement.setAttribute('lang', lang);
    document.title = dict.pageTitle;

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (Object.prototype.hasOwnProperty.call(dict, key)) el.textContent = dict[key];
    });

    document.querySelectorAll('.cv-link').forEach((a) => {
      a.setAttribute('href', 'assets/cv-juan-david-quijano-' + lang + '.pdf');
    });

    document.querySelectorAll('.lang-btn').forEach((btn) => {
      const active = btn.getAttribute('data-lang') === lang;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-pressed', String(active));
    });

    lastRenderedRouteKey = '';
    if (renderedFaceKey) {
      const shownId = Number(renderedFaceKey.split(':')[0]);
      renderedFaceKey = shownId + ':' + lang;
      renderFaceText(shownId);
    }
    syncUI(lastState);
    if (isDetailOpen()) renderDetail(detailFaceId);

    try {
      localStorage.setItem('quijano_lang', lang);
    } catch (e) {}
  }

  // =========================================================================
  // 5. Theme, drawer, scroll, touch and keyboard
  // =========================================================================
  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', theme === 'dark' ? '#141413' : '#FAF9F6');
    if (engine) engine.setTheme(theme);
    try {
      localStorage.setItem('quijano_theme', theme);
    } catch (e) {}
  }

  document.querySelectorAll('.theme-toggle').forEach((btn) => {
    btn.addEventListener('click', () => {
      const cur = document.documentElement.getAttribute('data-theme') || 'light';
      applyTheme(cur === 'dark' ? 'light' : 'dark');
    });
  });

  function openDrawer() {
    if (!drawerEl) return;
    renderDrawer();
    drawerEl.classList.add('open');
    drawerEl.setAttribute('aria-hidden', 'false');
    if (dockIndexBtn) dockIndexBtn.setAttribute('aria-expanded', 'true');
  }

  // ---- Project detail sheet ---------------------------------------------
  const detailEl = $('detail-sheet');
  let detailFaceId = -1;
  let detailReturnFocus = null;
  let detailPauseTimer = null;

  function isDetailOpen() {
    return !!(detailEl && detailEl.classList.contains('open'));
  }

  function renderDetail(faceId) {
    const p = PROJECTS[faceId];
    const more = (window.PROJECT_MORE && window.PROJECT_MORE[faceId]) || null;
    if (!p) return;
    const copy = p[currentLang] || p.en;
    const m = more ? more[currentLang] || more.en : null;
    $('detail-sq').style.background = safeDotColor(p.color);
    $('detail-date').textContent = copy.date;
    $('detail-title').textContent = copy.title;
    $('detail-sub').textContent = copy.sub;
    $('detail-context').textContent = m ? m.context : copy.body;
    $('detail-role').textContent = m ? m.role : '';
    $('detail-built').textContent = m ? m.built : '';
    $('detail-outcome').textContent = m ? m.outcome : '';
    $('detail-team').textContent = m ? m.team : '';
    $('detail-stack').textContent = p.stack;
    const links = $('detail-links');
    links.textContent = '';
    (p.links || []).forEach((lnk) => {
      const a = document.createElement('a');
      a.href = lnk.href;
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      a.textContent = lnk.label;
      links.appendChild(a);
    });
    if (!(p.links || []).length && copy.note) {
      const span = document.createElement('span');
      span.textContent = copy.note;
      links.appendChild(span);
    }
    const body = $('detail-body');
    if (body) body.scrollTop = 0;
  }

  function openDetail(faceId) {
    if (!detailEl || !PROJECTS[faceId]) return;
    if (engine && lastState.isSolving) engine.solve(); // pause autoplay while reading
    detailFaceId = faceId;
    renderDetail(faceId);
    if (!isDetailOpen()) detailReturnFocus = document.activeElement;
    detailEl.classList.add('open');
    detailEl.setAttribute('aria-hidden', 'false');
    clearTimeout(detailPauseTimer);
    detailPauseTimer = setTimeout(() => {
      if (isDetailOpen() && engine && engine.setPaused) engine.setPaused(true);
    }, 360);
    const closeBtn = $('detail-close');
    if (closeBtn) closeBtn.focus({ preventScroll: true });
  }

  function closeDetail() {
    if (!detailEl) return;
    clearTimeout(detailPauseTimer);
    if (engine && engine.setPaused) engine.setPaused(false);
    detailEl.classList.remove('open');
    detailEl.setAttribute('aria-hidden', 'true');
    if (detailReturnFocus && detailReturnFocus.focus) detailReturnFocus.focus({ preventScroll: true });
  }

  // Previous / next follow the current solving order
  function stepDetail(dir) {
    const route = lastState.solvingPath || [];
    const i = route.indexOf(detailFaceId);
    if (i === -1) return;
    openDetail(route[(i + dir + route.length) % route.length]);
  }

  function closeDrawer() {
    if (!drawerEl) return;
    drawerEl.classList.remove('open');
    drawerEl.setAttribute('aria-hidden', 'true');
    if (dockIndexBtn) dockIndexBtn.setAttribute('aria-expanded', 'false');
  }

  document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const lang = btn.getAttribute('data-lang');
      if (lang && lang !== currentLang) applyLanguage(lang);
    });
  });

  const bindClick = (id, fn) => {
    const el = $(id);
    if (el) el.addEventListener('click', fn);
  };

  bindClick('dock-home', () => engine && engine.goToStep(0));
  bindClick('dock-prev', () => engine && engine.prev());
  bindClick('dock-next', () => engine && engine.next());
  bindClick('dock-solve', () => engine && engine.solve());
  bindClick('dock-scramble', () => engine && engine.scramble());
  bindClick('dock-index', openDrawer);
  bindClick('drawer-close', closeDrawer);
  bindClick('drawer-backdrop', closeDrawer);
  bindClick('ft-more', () => {
    if (lastState.stage >= 1 && lastState.stage <= 12) openDetail(lastState.activeFaceId);
  });
  bindClick('detail-close', closeDetail);
  bindClick('detail-backdrop', closeDetail);
  bindClick('detail-prev', () => stepDetail(-1));
  bindClick('detail-next', () => stepDetail(1));
  bindClick('detail-view', () => {
    const fid = detailFaceId;
    closeDetail();
    if (engine && fid >= 0) engine.goToFace(fid);
  });
  bindClick('btn-start', () => engine && engine.goToStep(1));
  // Straight to the finale summary for people in a hurry
  bindClick('btn-summary', () => engine && engine.setProgress(13, { immediate: true }));
  bindClick('btn-scramble-again', () => engine && engine.scramble());

  const copyEmailBtn = $('btn-copy-email');
  if (copyEmailBtn) {
    copyEmailBtn.addEventListener('click', () => {
      const email = copyEmailBtn.getAttribute('data-email');
      const showCopied = () => {
        copyEmailBtn.textContent = TRANSLATIONS[currentLang]['sf.copied'];
        setTimeout(() => {
          copyEmailBtn.textContent = TRANSLATIONS[currentLang]['sf.copy'];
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

  // Let the finale summary scroll natively when it overflows (phones).
  function summaryCanScroll(target, deltaY) {
    if (!finaleInner || !lastState.isFinale || !finaleInner.contains(target)) return false;
    const max = finaleInner.scrollHeight - finaleInner.clientHeight;
    if (max <= 1) return false;
    return deltaY > 0 ? finaleInner.scrollTop < max - 1 : finaleInner.scrollTop > 0;
  }

  // Vertical wheel scrubs the solve; horizontal / Shift+wheel jumps face to face
  let wheelSnapCooldown = 0;
  window.addEventListener(
    'wheel',
    (e) => {
      if ((drawerEl && drawerEl.classList.contains('open')) || isDetailOpen()) return;
      if (summaryCanScroll(e.target, e.deltaY)) return;
      e.preventDefault();
      if (!engine) return;

      const absX = Math.abs(e.deltaX);
      const absY = Math.abs(e.deltaY);
      const now = performance.now();

      if (e.shiftKey || absX > absY * 1.15) {
        if (now < wheelSnapCooldown) return;
        const delta = e.shiftKey ? e.deltaY : e.deltaX;
        if (Math.abs(delta) > 8) {
          engine.jumpRelativeFace(delta > 0 ? 1 : -1);
          wheelSnapCooldown = now + 420;
        }
      } else if (absY > 1) {
        onWheelGesture(e.deltaMode === 1 ? e.deltaY * 32 : e.deltaY, now);
      }
    },
    { passive: false }
  );

  // One short wheel gesture moves one stop (next project / summary), with the
  // full close -> turn -> open animation. A gesture ends after 260 ms without
  // wheel events, so trackpad inertia counts as a single gesture, and after a
  // stop fires the wheel rests 650 ms so one flick never jumps two projects.
  let gestureSum = 0;
  let gestureFired = false;
  let gestureLast = 0;
  let gestureRestUntil = 0;
  function onWheelGesture(px, now) {
    if (now - gestureLast > 260) {
      gestureSum = 0;
      gestureFired = false;
    }
    gestureLast = now;
    if (gestureFired || now < gestureRestUntil) return;
    gestureSum += px;
    if (Math.abs(gestureSum) < 40) return;
    gestureFired = true;
    gestureRestUntil = now + 650;
    // at most one stop queued ahead in the same direction; reversing is
    // always allowed
    const dir = gestureSum > 0 ? 1 : -1;
    const st = engine.getState();
    const pending = st.targetProgress - st.progress;
    if (Math.sign(pending) === dir && Math.abs(pending) > 1.05) return;
    engine.stepMilestone(dir);
  }

  // Touch: vertical swipe moves to the next/previous reading stop,
  // horizontal swipe jumps a whole face.
  let touchStartX = 0;
  let touchStartY = 0;
  let touchInSummary = false;
  window.addEventListener(
    'touchstart',
    (e) => {
      if (e.touches.length !== 1) return;
      touchStartX = e.touches[0].clientX;
      touchStartY = e.touches[0].clientY;
      touchInSummary = !!(finaleInner && lastState.isFinale && finaleInner.contains(e.target));
    },
    { passive: true }
  );
  window.addEventListener(
    'touchend',
    (e) => {
      if ((drawerEl && drawerEl.classList.contains('open')) || isDetailOpen()) return;
      if (!engine || !e.changedTouches.length) return;
      const t = e.changedTouches[0];
      const dx = t.clientX - touchStartX;
      const dy = t.clientY - touchStartY;
      if (Math.hypot(dx, dy) < 28) return;
      if (touchInSummary && !(dy > 0 && finaleInner.scrollTop <= 0)) return;

      if (Math.abs(dx) > Math.abs(dy) * 1.15) {
        engine.jumpRelativeFace(dx < 0 ? 1 : -1);
      } else {
        engine.stepMilestone(dy < 0 ? 1 : -1);
      }
    },
    { passive: true }
  );

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (isDetailOpen()) closeDetail();
      else if (drawerEl && drawerEl.classList.contains('open')) closeDrawer();
      else if (engine) engine.goToStep(0);
      return;
    }
    if (isDetailOpen()) {
      if (e.key === 'ArrowRight') stepDetail(1);
      else if (e.key === 'ArrowLeft') stepDetail(-1);
      return;
    }
    if (drawerEl && drawerEl.classList.contains('open')) return;
    if (e.target && ['INPUT', 'TEXTAREA'].includes(e.target.tagName)) return;
    if (!engine) return;

    if (e.key === 'ArrowRight') {
      e.preventDefault();
      engine.jumpRelativeFace(1);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      engine.jumpRelativeFace(-1);
    } else if (e.key === 'ArrowDown' || e.key === 'PageDown') {
      e.preventDefault();
      engine.stepMilestone(1);
    } else if (e.key === 'ArrowUp' || e.key === 'PageUp') {
      e.preventDefault();
      engine.stepMilestone(-1);
    } else if (e.key === ' ' && e.target === document.body) {
      e.preventDefault();
      engine.solve();
    }
  });

  // =========================================================================
  // 6. Boot the Megaminx engine
  // =========================================================================
  const canvasEl = $('megaminx-canvas');
  const fallbackEl = $('megaminx-fallback');

  if (canvasEl && typeof window.createMegaminxEngine === 'function') {
    engine = window.createMegaminxEngine({
      canvas: canvasEl,
      faces: PROJECTS,
      onStateChange: syncUI,
      onFrame,
      onFaceHover: (faceId) => {
        if (!hoverPill || !hoverDot || !hoverLabel) return;
        const busy = lastState.overlayOpacity > 0.05 || lastState.isFinale;
        if (!busy && faceId >= 0 && faceId < PROJECTS.length) {
          const p = PROJECTS[faceId];
          hoverDot.style.background = safeDotColor(p.color);
          hoverLabel.textContent = p[currentLang].short;
          hoverPill.classList.add('visible');
        } else {
          hoverPill.classList.remove('visible');
        }
      }
    });
    window.quijanoMegaminx = engine;
  }

  if (!engine && fallbackEl) {
    fallbackEl.classList.add('visible');
  }

  applyLanguage(detectInitialLang());
})();
