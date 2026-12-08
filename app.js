'use strict';

(function () {
  // =========================================================================
  // 1. UI Copy (EN / ES) - Plain Human Builder Voice, Zero Sales Pitch
  // =========================================================================
  const TRANSLATIONS = {
    en: {
      pageTitle: 'Juan David Quijano | Forward Deployed AI Engineer',
      'intro.eyebrow': '00 / 12 · SCRAMBLED',
      'intro.role': 'Forward Deployed AI Engineer, Bentho',
      'intro.copy':
        'Twelve faces hold twelve builds across AI backends, local GPUs, tabular ML, and open-source tools. Scroll or step through the puzzle to inspect each project as its face resolves.',
      'intro.start': 'Start solving →',
      'intro.autoplay': 'Auto-solve',
      'intro.hint': 'Vertical scroll deepens phases · Horizontal / Shift+Scroll jumps projects · Click any center.',

      'tab.problem': 'Problem',
      'tab.build': 'Build',
      'tab.result': 'Result',
      'proj.next': 'Next face →',
      'proj.finish': 'Finish solve →',

      'solved.eyebrow': '12 / 12 · SOLVED',
      'solved.title': '12 / 12 solved.',
      'solved.copy':
        'Two-time Premio Excelencia Tomasina recipient (2025 & 2026), based in Tunja, Boyacá. Always glad to talk shop on Forward Deployed AI engineering, local GPU workflows, or applied ML systems.',
      'solved.again': 'Scramble again',
      'solved.cv': 'Print CV',
      'solved.email': 'Email',
      'solved.copied': 'Email copied',

      'dock.axisVert': 'Vertical · Deepen',
      'dock.axisHoriz': 'Horizontal · Jump',
      'dock.solve': 'Solve',
      'dock.pause': 'Pause',
      'dock.scramble': 'Scramble',
      'dock.index': 'Index',
      'drawer.eyebrow': '12 FACES · 62 CUBIES',
      'drawer.title': 'Project Index',
      'drawer.close': 'Close (Esc)',
      'drawer.cv': 'Print CV',
      'cube.fallback': 'Interactive 3D Megaminx requires WebGL. Use the Index drawer below to browse all 12 projects.',

      'cv.expTitle': 'Experience & Research',
      'cv.e1': 'Bentho · Co-founder & Forward Deployed AI Engineer',
      'cv.e1b1':
        'Built multi-tenant RAG (Claris), WhatsApp/Kommo/Tienda Nube bots, MCP servers, evals, and a self-hosted GPU RAG-to-Video pipeline with local quantization.',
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
      'cv.eduTitle': 'Education, Honors & Open Source',
      'cv.edu1': 'Universidad Santo Tomás Tunja · B.S. in Data & AI Engineering',
      'cv.honor':
        'Premio Excelencia Tomasina (2025 & 2026) · 2nd Place Data Cleaning Hackathon · 6th Place Programming Hackathon.',
      'cv.edu2':
        'Systems Technician (Instituto Cenis de Colombia, Jul 2023 – Dec 2024) · Languages: Spanish (Native), English (B1-High).'
    },

    es: {
      pageTitle: 'Juan David Quijano | Forward Deployed AI Engineer',
      'intro.eyebrow': '00 / 12 · MEZCLADO',
      'intro.role': 'Forward Deployed AI Engineer, Bentho',
      'intro.copy':
        'Doce caras guardan doce proyectos en backends de IA, GPUs locales, ML tabular y herramientas open source. Haz scroll o avanza paso a paso para ver cada proyecto mientras se resuelve el cubo.',
      'intro.start': 'Empezar a resolver →',
      'intro.autoplay': 'Resolver solo',
      'intro.hint': 'Scroll vertical profundiza fases · Horizontal / Shift+Scroll salta proyectos · Clic en cualquier centro.',

      'tab.problem': 'Problema',
      'tab.build': 'Construcción',
      'tab.result': 'Resultado',
      'proj.next': 'Siguiente cara →',
      'proj.finish': 'Completar cubo →',

      'solved.eyebrow': '12 / 12 · RESUELTO',
      'solved.title': '12 / 12 resueltas.',
      'solved.copy':
        'Premio Excelencia Tomasina (2025 y 2026), en Tunja, Boyacá. Abierto a conversar sobre ingeniería Forward Deployed en IA, flujos con GPUs locales y sistemas de ML aplicado.',
      'solved.again': 'Mezclar de nuevo',
      'solved.cv': 'Imprimir CV',
      'solved.email': 'Correo',
      'solved.copied': 'Correo copiado',

      'dock.axisVert': 'Vertical · Profundizar',
      'dock.axisHoriz': 'Horizontal · Saltar',
      'dock.solve': 'Resolver',
      'dock.pause': 'Pausar',
      'dock.scramble': 'Mezclar',
      'dock.index': 'Índice',
      'drawer.eyebrow': '12 CARAS · 62 PIEZAS',
      'drawer.title': 'Índice de proyectos',
      'drawer.close': 'Cerrar (Esc)',
      'drawer.cv': 'Imprimir CV',
      'cube.fallback': 'El Megaminx 3D interactivo requiere WebGL. Usa el Índice abajo para ver los 12 proyectos.',

      'cv.expTitle': 'Experiencia e investigación',
      'cv.e1': 'Bentho · Cofundador y Forward Deployed AI Engineer',
      'cv.e1b1':
        'Monté RAG multi-tenant (Claris), bots en WhatsApp/Kommo/Tienda Nube, servidores MCP, evals y un pipeline RAG-to-Video en GPUs propios con cuantización local.',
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
      'cv.eduTitle': 'Educación, distinciones y open source',
      'cv.edu1': 'Universidad Santo Tomás Tunja · Ingeniería de Datos e Inteligencia Artificial',
      'cv.honor':
        'Premio Excelencia Tomasina (2025 y 2026) · 2.o Hackathon de Limpieza de Datos · 6.o Hackathon de Programación.',
      'cv.edu2':
        'Técnico Laboral en Sistemas (Instituto Cenis de Colombia, jul 2023 – dic 2024) · Idiomas: Español (nativo), Inglés (B1-alto).'
    }
  };

  // =========================================================================
  // 2. Twelve Verified NDA-Clean Projects Mapped 1-to-1 to Megaminx Faces 0..11
  // =========================================================================
  const PROJECTS = [
    {
      id: 0,
      color: '#F38020',
      thumb: 'assets/cards/bentho-v2.svg',
      stack: 'FastAPI · Multi-Tenant RAG · RAG-to-Video · Prompt Caching · Self-Hosted GPU · RSI UI',
      links: [{ label: 'bentho.ai ↗', href: 'https://bentho.ai' }],
      en: {
        short: 'Bentho: RAG, Agents & RAG-to-Video',
        title: 'Bentho',
        sub: 'Co-founder & Forward Deployed AI Engineer',
        date: 'Jun 2026 – Present',
        problem:
          'Operating teams across healthcare, legal, fintech, e-commerce, and EdTech needed reliable retrieval, CRM bots, and video generation without runaway API costs or brittle prompts.',
        build:
          'Built Claris (multi-tenant RAG), WhatsApp/Kommo/Tienda Nube agents, MCP tools, a local-GPU RAG-to-Video pipeline with quantization, prompt cache-hit layers, and adaptive RSI dashboards.',
        result:
          'Running in production with hybrid local-GPU vs. API routing, shorter agent loops, and direct interfaces that non-technical teams operate daily.'
      },
      es: {
        short: 'Bentho: RAG, agentes y RAG-to-Video',
        title: 'Bentho',
        sub: 'Cofundador y Forward Deployed AI Engineer',
        date: 'Jun 2026 – Actualidad',
        problem:
          'Equipos en salud, legal, fintech, e-commerce y EdTech necesitaban búsqueda interna confiable, bots de CRM y generación de video sin disparar costos de API ni romper flujos.',
        build:
          'Construí Claris (RAG multi-tenant), bots de WhatsApp/Kommo/Tienda Nube, servidores MCP, un pipeline RAG-to-Video en GPUs locales con cuantización, cache-hit y pantallas adaptativas RSI.',
        result:
          'En producción con ruteo híbrido GPU local vs. API, loops de agente más cortos e interfaces directas que operan equipos no técnicos.'
      }
    },
    {
      id: 1,
      color: '#D92D20',
      thumb: 'assets/cards/gpu-sanrafael.svg',
      stack: 'Multi-GPU Sync · GGUF / FP16 / int8 · On-Prem LLM · Fine-Tuning',
      links: [],
      en: {
        short: 'Hospital San Rafael: Local GPU Sync',
        title: 'Hospital San Rafael × Living Labs',
        sub: 'AI Hardware & GPU Developer',
        date: 'Apr – Sep 2026',
        note: 'Boyacá, Colombia · Private healthcare infra',
        problem:
          'Clinical workflows cannot send sensitive records to external cloud LLM endpoints, yet single consumer cards lacked the memory headroom for local models.',
        build:
          'Synced local GPU nodes for private inference, benchmarked GGUF, FP16, and int8 quantization formats, and wired repeatable on-prem fine-tuning runs.',
        result:
          'Delivered private local LLM execution inside institutional hardware boundaries with predictable memory budgets.'
      },
      es: {
        short: 'Hospital San Rafael: GPUs locales',
        title: 'Hospital San Rafael × Living Labs',
        sub: 'Desarrollador de hardware IA y GPUs',
        date: 'Abr – Sep 2026',
        note: 'Boyacá, Colombia · Infra privada en salud',
        problem:
          'Los flujos clínicos no pueden enviar datos sensibles a APIs externas, y una sola GPU local se quedaba corta en memoria para modelos útiles.',
        build:
          'Sincronicé GPUs locales para inferencia privada, comparé cuantizaciones GGUF, FP16 e int8 y dejé listos entrenamientos de fine-tuning en sitio.',
        result:
          'Inferencia privada de LLMs dentro del hardware institucional con uso de memoria estable y predecible.'
      }
    },
    {
      id: 2,
      color: '#16A34A',
      thumb: 'assets/cards/everwood.svg',
      stack: 'Technical Lead (16) · Microsoft LightGBM · Python · Tabular ML · Living Labs',
      links: [],
      en: {
        short: 'Everwood: 16-Dev Lead & LightGBM',
        title: 'Proyecto Everwood',
        sub: 'Technical Lead (16-Student Team)',
        date: 'Apr – Sep 2026',
        note: 'Private research · Walkthrough on request',
        problem:
          'Sales outreach happened at arbitrary times with inconsistent historical logs spread across multiple sources.',
        build:
          'Coordinated a 16-student team through Living Labs on data cleaning and feature work, then trained and validated the final Microsoft LightGBM timing model.',
        result:
          'Delivered a clean gradient-boosted model predicting optimal customer messaging windows from cleaned interaction history.'
      },
      es: {
        short: 'Everwood: líder 16 devs y LightGBM',
        title: 'Proyecto Everwood',
        sub: 'Líder técnico (equipo de 16 estudiantes)',
        date: 'Abr – Sep 2026',
        note: 'Investigación privada · Detalle bajo solicitud',
        problem:
          'Los mensajes comerciales se enviaban a cualquier hora y los registros históricos venían incompletos y dispersos.',
        build:
          'Lideré a 16 estudiantes vía Living Labs en limpieza de datos y variables, y entrené y validé el modelo final en Microsoft LightGBM.',
        result:
          'Entregué un modelo tabular que estima las mejores franjas horarias de contacto a partir del historial depurado.'
      }
    },
    {
      id: 3,
      color: '#2563EB',
      thumb: 'assets/cards/mindtrack.svg',
      stack: 'Tec de Monterrey · Programa Delfín · TikTok / IG / FB Pipelines · NLP',
      links: [],
      en: {
        short: 'Tec de Monterrey: MindTrack Pipeline',
        title: 'Tec de Monterrey: MindTrack',
        sub: '31st Research Summer Fellow (Programa Delfín)',
        date: 'Jun – Jul 2026',
        note: 'International 6-person research team',
        problem:
          'Hospital-authorized mental-health ML research needed consistent, consented multi-platform social datasets across heterogeneous APIs and exports.',
        build:
          'Worked in a 6-person international team (Tec de Monterrey, Colima, USTA, China PhD) and co-built TikTok, Instagram, and Facebook extraction and normalization pipelines.',
        result:
          'Produced unified structured datasets feeding downstream NLP analysis under institutional consent protocols.'
      },
      es: {
        short: 'Tec de Monterrey: MindTrack Pipeline',
        title: 'Tec de Monterrey: MindTrack',
        sub: 'Investigador XXXI Verano Científico (Programa Delfín)',
        date: 'Jun – Jul 2026',
        note: 'Equipo internacional de 6 investigadores',
        problem:
          'Un estudio autorizado en salud mental necesitaba datos estructurados y consentidos desde redes sociales con formatos incompatibles.',
        build:
          'En un equipo internacional de 6 personas (Tec de Monterrey, Colima, USTA y PhD en China), co-construí pipelines de extracción y normalización para TikTok, Instagram y Facebook.',
        result:
          'Entregamos datasets limpios y consistentes listos para modelado NLP bajo protocolos institucionales.'
      }
    },
    {
      id: 4,
      color: '#EAB308',
      thumb: 'assets/cards/proyecto-tri.svg',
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
        problem:
          'Tracking physical position without optical cameras requires isolating subtle RF phase and amplitude shifts from multipath noise.',
        build:
          'Assembled a 4x ESP32-S3 capture rig inside a Faraday cavity synced through a Raspberry Pi edge hub, paired with 3D Voxel Cross-Attention modeling.',
        result:
          'Published reproducible CSI capture and 2D localization repositories while advancing 3D volumetric sensing experiments.'
      },
      es: {
        short: 'Proyecto Tri: Wi-Fi CSI 3D',
        title: 'Proyecto Tri: Wi-Fi CSI 3D',
        sub: 'Líder de investigación · SYNTHESIS',
        date: '2025 – 2026',
        problem:
          'Estimar posición física sin cámaras requiere separar cambios sutiles de amplitud y fase RF del ruido ambiental.',
        build:
          'Armé una captura con 4x ESP32-S3 dentro de una cavidad de Faraday sincronizada por Raspberry Pi, junto con modelos de 3D Voxel Cross-Attention.',
        result:
          'Publicamos repos reproducibles de captura CSI y localización 2D como base para reconstrucción volumétrica 3D.'
      }
    },
    {
      id: 5,
      color: '#F4F3EE',
      thumb: 'assets/cards/seedia.svg',
      stack: 'Quantized Gemma 4 · On-Device Inference · Mobile EdTech · Rural STEM',
      links: [],
      en: {
        short: 'SEEDIA: Offline Gemma 4 Tutor',
        title: 'SEEDIA: Offline Gemma 4 Tutor',
        sub: 'ML Researcher · SEEDIA',
        date: '2025 – 2026',
        note: 'University research · Rural STEM',
        problem:
          'Rural high schools often lack stable internet, leaving cloud-only AI tutors unusable during class.',
        build:
          'Packaged a quantized Gemma 4 model for fully offline on-device inference with Socratic tutoring prompts that guide reasoning instead of giving away answers.',
        result:
          'Working offline mobile prototype designed to run locally on modest school hardware with zero connectivity.'
      },
      es: {
        short: 'SEEDIA: tutor offline Gemma 4',
        title: 'SEEDIA: tutor offline Gemma 4',
        sub: 'Investigador ML · SEEDIA',
        date: '2025 – 2026',
        note: 'Investigación universitaria · STEM rural',
        problem:
          'Muchos colegios rurales no tienen internet estable, lo que deja inútiles a los tutores de IA en la nube.',
        build:
          'Empaqueté un modelo Gemma 4 cuantizado para correr 100% offline en el dispositivo, con prompts socráticos que guían el razonamiento paso a paso.',
        result:
          'Prototipo móvil offline funcional en hardware escolar modesto sin depender de red.'
      }
    },
    {
      id: 6,
      color: '#7C3AED',
      thumb: 'assets/cards/headroom-paper.png',
      stack: 'Python · Windows Port · msvcrt.locking · Keyring · PowerShell · Live Dashboard',
      links: [{ label: 'github.com/114juan/headroom-windows-c ↗', href: 'https://github.com/114juan/headroom-windows-c' }],
      en: {
        short: 'headroom-windows-c: Windows Port',
        title: 'headroom-windows-c',
        sub: 'Open-Source Windows Port & AI CLI',
        date: 'Windows / Python',
        problem:
          'The original headroom CLI assumed Unix file locking and shell primitives, breaking natively on Windows workstations.',
        build:
          'Ported locking to msvcrt.locking, integrated Windows Keyring and PowerShell hooks, added Grok and Antigravity quota tracking, share-history rotation, and a live Paper-theme dashboard.',
        result:
          'Runs natively on Windows with multi-provider quota monitoring and account rotation out of the box.'
      },
      es: {
        short: 'headroom-windows-c: port Windows',
        title: 'headroom-windows-c',
        sub: 'Port a Windows y CLI de capacidad IA',
        date: 'Windows / Python',
        problem:
          'El CLI original de headroom dependía de bloqueos y shells de Unix, fallando de forma nativa en equipos Windows.',
        build:
          'Porté el bloqueo a msvcrt.locking, integré Keyring y PowerShell, sumé seguimiento para Grok y Antigravity, rotación share-history y un dashboard en vivo.',
        result:
          'Corre nativo en Windows con monitoreo de cuotas por proveedor y rotación de cuentas lista para usar.'
      }
    },
    {
      id: 7,
      color: '#EC4899',
      thumb: 'assets/cards/factcheck-lens.svg',
      stack: 'Python · FastAPI · Live URL Retrieval · Stance Filter · EN / ES · Pytest',
      links: [{ label: 'github.com/114juan/factcheck-lens ↗', href: 'https://github.com/114juan/factcheck-lens' }],
      en: {
        short: 'factcheck-lens: News Verification',
        title: 'factcheck-lens',
        sub: 'Open-Source News Claim Verification API',
        date: 'MIT',
        problem:
          'Generic LLM fact-checkers answer from stale weights and mix unverified sources without showing where claims fail.',
        build:
          'Built a FastAPI verification pipeline that fetches live URLs, filters sources by geography and LLM-detected stance, and flags named logical fallacies.',
        result:
          'Returns structured EN/ES verdicts tied to live source excerpts and covered by automated pytest checks.'
      },
      es: {
        short: 'factcheck-lens: verificador noticias',
        title: 'factcheck-lens',
        sub: 'API open source de verificación de noticias',
        date: 'MIT',
        problem:
          'Los verificadores genéricos con LLM responden desde memoria desactualizada sin mostrar de dónde sale cada veredicto.',
        build:
          'Construí un servicio FastAPI que consulta URLs vivas, filtra fuentes por geografía y postura detectada por LLM, e identifica falacias citadas.',
        result:
          'Entrega veredictos estructurados en EN/ES con extractos reales y cobertura de pruebas en pytest.'
      }
    },
    {
      id: 8,
      color: '#0EA5E9',
      thumb: 'assets/cards/cite-lens.svg',
      stack: 'Zero-Dependency Python · Quote Verification · Transcript Timestamps · JSON Schema',
      links: [{ label: 'github.com/114juan/cite-lens ↗', href: 'https://github.com/114juan/cite-lens' }],
      en: {
        short: 'cite-lens: Citation Evals',
        title: 'cite-lens',
        sub: 'Zero-Dependency Citation Evaluation Library',
        date: 'MIT',
        problem:
          'RAG summaries often paraphrase or invent quotes and cite misaligned transcript timestamps that silently fail audits.',
        build:
          'Wrote a zero-dependency Python library that verifies literal quote substrings, snaps matches to exact [start-end s] transcript windows, and validates closed JSON schemas.',
        result:
          'Drop-in eval gate that catches hallucinated quotes and broken timestamps before outputs ship.'
      },
      es: {
        short: 'cite-lens: evals de citas',
        title: 'cite-lens',
        sub: 'Librería Python sin dependencias para citas',
        date: 'MIT',
        problem:
          'Los resúmenes RAG suelen parafrasear o inventar citas y desalinear marcas de tiempo en transcripciones.',
        build:
          'Escribí una librería Python sin dependencias que valida citas literales, ajusta coincidencias a [inicio-fin s] y revisa esquemas JSON cerrados.',
        result:
          'Filtro directo de evaluación que atrapa citas inventadas y timestamps rotos antes de publicar.'
      }
    },
    {
      id: 9,
      color: '#84CC16',
      thumb: 'assets/cards/voxcube-stt.svg',
      stack: 'FastAPI · ONNX Parakeet · Silero VAD · CPU Docker · ffmpeg Pipes · /metrics',
      links: [{ label: 'github.com/114juan/voxcube-stt ↗', href: 'https://github.com/114juan/voxcube-stt' }],
      en: {
        short: 'voxcube-stt: ONNX Speech Service',
        title: 'voxcube-stt',
        sub: 'PyTorch-Free CPU Speech-to-Text Microservice',
        date: 'MIT',
        problem:
          'Shipping Whisper + PyTorch containers bloats image sizes and demands GPUs even for modest voice-note volumes.',
        build:
          'Built a FastAPI + Docker STT microservice running ONNX Parakeet and Silero VAD purely on CPU, streaming audio over in-memory ffmpeg pipes with /metrics.',
        result:
          'Lightweight container that transcribes voice clips cleanly on standard CPU servers without PyTorch.'
      },
      es: {
        short: 'voxcube-stt: servicio STT ONNX',
        title: 'voxcube-stt',
        sub: 'Microservicio STT en CPU sin PyTorch',
        date: 'MIT',
        problem:
          'Desplegar contenedores con Whisper y PyTorch infla el tamaño de imagen y exige GPU incluso para volúmenes moderados de audio.',
        build:
          'Construí un microservicio FastAPI + Docker con ONNX Parakeet y Silero VAD en CPU, usando pipes de ffmpeg en memoria y endpoint /metrics.',
        result:
          'Contenedor liviano que transcribe notas de voz en servidores CPU estándar sin instalar PyTorch.'
      }
    },
    {
      id: 10,
      color: '#D97706',
      thumb: 'assets/cards/mosasaurus.svg',
      stack: 'YOLOv8 · DeepFace · Docker Workers · Redis State · MQTT Actuators',
      links: [{ label: 'github.com/114juan/Mosasaurus-FaceRec ↗', href: 'https://github.com/114juan/Mosasaurus-FaceRec' }],
      en: {
        short: 'Mosasaurus-FaceRec: Edge Vision',
        title: 'Mosasaurus-FaceRec',
        sub: 'Real-Time Edge-Cloud Vision Loop',
        date: 'Public Repo',
        problem:
          'Pairing face detection and recognition with physical actuators stalls when inference, state, and device messaging share one blocking loop.',
        build:
          'Separated YOLOv8/DeepFace inference into Docker workers backed by Redis state and published low-latency commands over MQTT.',
        result:
          'Decoupled vision pipeline capable of driving physical edge actuators without dropping camera frames.'
      },
      es: {
        short: 'Mosasaurus-FaceRec: visión edge',
        title: 'Mosasaurus-FaceRec',
        sub: 'Pipeline de visión edge-cloud en tiempo real',
        date: 'Repo público',
        problem:
          'Combinar detección y reconocimiento facial con actuadores físicos se traba cuando la inferencia y el control corren en un mismo hilo.',
        build:
          'Separé YOLOv8 y DeepFace en workers Docker con estado en Redis y envío de comandos de baja latencia por MQTT.',
        result:
          'Flujo de visión desacoplado capaz de activar hardware en borde sin perder cuadros de video.'
      }
    },
    {
      id: 11,
      color: '#64748B',
      thumb: 'assets/cards/bill-analyst.svg',
      stack: 'Python · Invoice OCR · PDF & Photo Parsing · Normalized ETL Tables',
      links: [{ label: 'github.com/114juan/Bill-Analyst ↗', href: 'https://github.com/114juan/Bill-Analyst' }],
      en: {
        short: 'Bill-Analyst: Invoice OCR',
        title: 'Bill-Analyst',
        sub: 'Automated Invoice OCR & ETL Parser',
        date: 'Public Repo',
        problem:
          'Manual transcription of PDF invoices and phone photos introduces line-item typos and slows bookkeeping.',
        build:
          'Wrote Python OCR parsing scripts that extract vendor, totals, dates, and line items from mixed PDFs and images into normalized tables.',
        result:
          'Outputs clean tabular files ready to import directly into accounting and ETL pipelines.'
      },
      es: {
        short: 'Bill-Analyst: OCR de facturas',
        title: 'Bill-Analyst',
        sub: 'Scripts OCR para facturas y ETL',
        date: 'Repo público',
        problem:
          'Digitar a mano facturas en PDF y fotos de celular genera errores en montos y frena el cierre contable.',
        build:
          'Programé scripts OCR en Python que extraen proveedor, fechas, totales e ítems desde PDFs e imágenes a tablas normalizadas.',
        result:
          'Genera tablas limpias listas para cargar directo en contabilidad o procesos ETL.'
      }
    }
  ];

  // =========================================================================
  // 3. State & DOM References
  // =========================================================================
  let currentLang = 'en';
  let currentTab = 'problem';
  let engine = null;
  let lastState = {
    stage: 0,
    maxStage: 13,
    moveIndex: 0,
    totalMoves: 26,
    solvedFaces: new Array(12).fill(false),
    solvedCount: 0,
    percent: 0,
    isSolved: false,
    isSolving: false,
    isScrambling: false,
    activeFaceId: 0
  };

  const viewIntro = document.getElementById('view-intro');
  const viewProject = document.getElementById('view-project');
  const viewSolved = document.getElementById('view-solved');

  const projDot = document.getElementById('proj-dot');
  const projStepLabel = document.getElementById('proj-step-label');
  const projDate = document.getElementById('proj-date');
  const projThumb = document.getElementById('proj-thumb');
  const projTitle = document.getElementById('proj-title');
  const projSub = document.getElementById('proj-sub');
  const projTabBody = document.getElementById('proj-tab-body');
  const projStack = document.getElementById('proj-stack');
  const projLinks = document.getElementById('proj-links');
  const projNextBtn = document.getElementById('proj-next-btn');
  const projTabBtns = document.querySelectorAll('.proj-tab-btn');

  const solvedDotsRow = document.getElementById('solved-dots-row');
  const dockDotsEl = document.getElementById('dock-dots');
  const dockPctEl = document.getElementById('dock-pct');
  const dockAxisEl = document.getElementById('dock-axis');
  const dockPrevBtn = document.getElementById('dock-prev');
  let activeAxis = 'vertical';
  const PHASE_KEYS = ['problem', 'build', 'result'];
  const dockNextBtn = document.getElementById('dock-next');
  const dockSolveBtn = document.getElementById('dock-solve');
  const dockScrambleBtn = document.getElementById('dock-scramble');
  const dockIndexBtn = document.getElementById('dock-index');

  const hoverPill = document.getElementById('cube-hover-pill');
  const hoverDot = document.getElementById('hover-dot');
  const hoverLabel = document.getElementById('hover-label');

  const drawerEl = document.getElementById('index-drawer');
  const drawerListEl = document.getElementById('drawer-list');
  const drawerProgressEl = document.getElementById('drawer-progress');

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
  // 4. Render Active Panel, Tabs, Dock & Drawer
  // =========================================================================
  function buildStaticDots() {
    if (dockDotsEl) {
      dockDotsEl.textContent = '';
      PROJECTS.forEach((p) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'dock-dot';
        const dotColor = p.color === '#F4F3EE' ? '#A8A29E' : p.color;
        btn.style.setProperty('--dot-color', dotColor);
        btn.setAttribute('data-face', String(p.id));
        btn.setAttribute('title', p[currentLang].short);
        btn.setAttribute('aria-label', p[currentLang].short);
        btn.addEventListener('click', () => {
          setAxisFeedback('horizontal');
          if (engine) engine.goToStage(p.id + 1);
        });
        dockDotsEl.appendChild(btn);
      });
    }

    if (solvedDotsRow) {
      solvedDotsRow.textContent = '';
      PROJECTS.forEach((p) => {
        const dot = document.createElement('span');
        dot.className = 'idx-dot';
        dot.style.background = p.color === '#F4F3EE' ? '#D6D3CD' : p.color;
        solvedDotsRow.appendChild(dot);
      });
    }
  }

  function renderProjectView(faceId) {
    const p = PROJECTS[faceId] || PROJECTS[0];
    const copy = p[currentLang] || p.en;
    const dict = TRANSLATIONS[currentLang];

    if (projDot) projDot.style.background = p.color === '#F4F3EE' ? '#A8A29E' : p.color;
    if (projStepLabel) projStepLabel.textContent = String(faceId + 1).padStart(2, '0') + ' / 12';
    if (projDate) projDate.textContent = copy.date;
    if (projThumb) {
      projThumb.src = p.thumb;
      projThumb.alt = copy.title;
    }
    if (projTitle) projTitle.textContent = copy.title;
    if (projSub) projSub.textContent = copy.sub;
    if (projTabBody) projTabBody.textContent = copy[currentTab] || copy.problem;
    if (projStack) projStack.textContent = p.stack;

    if (projLinks) {
      projLinks.textContent = '';
      if (p.links && p.links.length > 0) {
        p.links.forEach((lnk) => {
          const a = document.createElement('a');
          a.className = 'proj-link';
          a.href = lnk.href;
          a.target = '_blank';
          a.rel = 'noopener noreferrer';
          a.textContent = lnk.label;
          projLinks.appendChild(a);
        });
      } else if (copy.note) {
        const span = document.createElement('span');
        span.className = 'proj-note';
        span.textContent = copy.note;
        projLinks.appendChild(span);
      }
    }

    if (projNextBtn) {
      projNextBtn.textContent = faceId === 11 ? dict['proj.finish'] : dict['proj.next'];
    }
  }

  function renderDrawer() {
    if (!drawerListEl) return;
    drawerListEl.textContent = '';
    const isEs = currentLang === 'es';

    PROJECTS.forEach((p) => {
      const copy = p[currentLang] || p.en;
      const row = document.createElement('button');
      row.type = 'button';
      row.className = 'drawer-row';
      row.classList.toggle('is-active', lastState.stage === p.id + 1);
      row.addEventListener('click', () => {
        closeDrawer();
        if (engine) engine.goToStage(p.id + 1);
      });

      const left = document.createElement('div');
      left.className = 'drawer-row-left';

      const dot = document.createElement('span');
      dot.className = 'idx-dot';
      dot.style.background = p.color === '#F4F3EE' ? '#A8A29E' : p.color;

      const textBox = document.createElement('div');
      textBox.style.minWidth = '0';

      const title = document.createElement('div');
      title.className = 'drawer-row-title';
      title.textContent = copy.title;

      const sub = document.createElement('div');
      sub.className = 'drawer-row-sub';
      sub.textContent = String(p.id + 1).padStart(2, '0') + ' · ' + copy.date;

      textBox.appendChild(title);
      textBox.appendChild(sub);
      left.appendChild(dot);
      left.appendChild(textBox);

      const solved = !!lastState.solvedFaces[p.id];
      const status = document.createElement('span');
      status.className = 'drawer-row-status' + (solved ? ' is-solved' : '');
      status.textContent = solved ? (isEs ? 'Resuelta' : 'Solved') : isEs ? 'Mezclada' : 'Scrambled';

      row.appendChild(left);
      row.appendChild(status);
      drawerListEl.appendChild(row);
    });

    if (drawerProgressEl) {
      drawerProgressEl.textContent =
        lastState.solvedCount + ' / 12 ' + (isEs ? 'resueltas' : 'solved');
    }
  }

  function setAxisFeedback(axis) {
    activeAxis = axis;
    if (!dockAxisEl) return;
    const dict = TRANSLATIONS[currentLang];
    const isH = axis === 'horizontal';
    dockAxisEl.textContent = isH ? dict['dock.axisHoriz'] : dict['dock.axisVert'];
    dockAxisEl.classList.toggle('is-horizontal', isH);
  }

  function syncUI(state) {
    lastState = state;
    const dict = TRANSLATIONS[currentLang];

    // Switch left editorial panel smoothly by stage
    const isIntro = state.stage === 0;
    const isSolvedView = state.stage >= 13;
    const isProject = !isIntro && !isSolvedView;

    if (viewIntro) viewIntro.classList.toggle('is-active', isIntro);
    if (viewProject) viewProject.classList.toggle('is-active', isProject);
    if (viewSolved) viewSolved.classList.toggle('is-active', isSolvedView);

    if (isProject) {
      const phaseTab = PHASE_KEYS[state.phase] || 'problem';
      if (phaseTab !== currentTab) {
        currentTab = phaseTab;
        projTabBtns.forEach((btn) => {
          const active = btn.getAttribute('data-tab') === currentTab;
          btn.classList.toggle('active', active);
          btn.setAttribute('aria-selected', String(active));
        });
      }
      renderProjectView(state.stage - 1);
    }

    // Sync dock progress dots & percent
    if (dockPctEl) {
      dockPctEl.textContent = state.percent + '%';
    }
    if (dockDotsEl) {
      const dots = dockDotsEl.querySelectorAll('.dock-dot');
      dots.forEach((dot, idx) => {
        dot.classList.toggle('is-solved', !!state.solvedFaces[idx]);
        dot.classList.toggle('is-active', state.stage === idx + 1);
      });
    }

    // Sync dock buttons
    if (dockPrevBtn) dockPrevBtn.disabled = state.stage <= 0 || state.isScrambling;
    if (dockNextBtn) dockNextBtn.disabled = state.stage >= state.maxStage || state.isScrambling;
    if (dockSolveBtn) {
      dockSolveBtn.textContent = state.isSolving ? dict['dock.pause'] : dict['dock.solve'];
      dockSolveBtn.classList.toggle('is-running', state.isSolving);
    }

    renderDrawer();
  }

  function setTab(tabName) {
    const idx = PHASE_KEYS.indexOf(tabName);
    currentTab = idx !== -1 ? tabName : 'problem';
    projTabBtns.forEach((btn) => {
      const active = btn.getAttribute('data-tab') === currentTab;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-selected', String(active));
    });
    if (engine && idx !== -1) {
      setAxisFeedback('vertical');
      engine.goToPhase(idx);
    } else if (lastState.stage >= 1 && lastState.stage <= 12) {
      renderProjectView(lastState.stage - 1);
    }
  }

  function applyLanguage(lang) {
    if (!TRANSLATIONS[lang]) return;
    currentLang = lang;
    const dict = TRANSLATIONS[lang];

    document.documentElement.setAttribute('lang', lang);
    document.title = dict.pageTitle;

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (Object.prototype.hasOwnProperty.call(dict, key)) {
        el.textContent = dict[key];
      }
    });

    document.querySelectorAll('.lang-btn').forEach((btn) => {
      const active = btn.getAttribute('data-lang') === lang;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-pressed', String(active));
    });

    if (dockDotsEl) {
      dockDotsEl.querySelectorAll('.dock-dot').forEach((dot, idx) => {
        const label = PROJECTS[idx][lang].short;
        dot.setAttribute('title', label);
        dot.setAttribute('aria-label', label);
      });
    }

    setAxisFeedback(activeAxis);
    syncUI(lastState);

    try {
      localStorage.setItem('quijano_lang', lang);
    } catch (e) {}
  }

  // =========================================================================
  // 5. Theme, Drawer, Wheel, Keyboard & Control Bindings
  // =========================================================================
  const themeToggle = document.getElementById('theme-toggle');
  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', theme === 'dark' ? '#141413' : '#FAF9F6');
    if (engine) engine.setTheme(theme);
    try {
      localStorage.setItem('quijano_theme', theme);
    } catch (e) {}
  }

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const cur = document.documentElement.getAttribute('data-theme') || 'light';
      applyTheme(cur === 'dark' ? 'light' : 'dark');
    });
  }

  function openDrawer() {
    if (!drawerEl) return;
    renderDrawer();
    drawerEl.classList.add('open');
    drawerEl.setAttribute('aria-hidden', 'false');
    if (dockIndexBtn) dockIndexBtn.setAttribute('aria-expanded', 'true');
  }

  function closeDrawer() {
    if (!drawerEl) return;
    drawerEl.classList.remove('open');
    drawerEl.setAttribute('aria-hidden', 'true');
    if (dockIndexBtn) dockIndexBtn.setAttribute('aria-expanded', 'false');
  }

  // Tab clicks
  projTabBtns.forEach((btn) => {
    btn.addEventListener('click', () => setTab(btn.getAttribute('data-tab') || 'problem'));
  });

  // Language clicks
  document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const lang = btn.getAttribute('data-lang');
      if (lang && lang !== currentLang) applyLanguage(lang);
    });
  });

  // Navigation & Action Buttons
  const bindClick = (id, fn) => {
    const el = document.getElementById(id);
    if (el) el.addEventListener('click', fn);
  };

  bindClick('dock-home', () => engine && engine.goToStage(0));
  bindClick('dock-prev', () => {
    setAxisFeedback('horizontal');
    if (engine) engine.prev();
  });
  bindClick('dock-next', () => {
    setAxisFeedback('horizontal');
    if (engine) engine.next();
  });
  bindClick('dock-solve', () => engine && engine.solve());
  bindClick('dock-scramble', () => engine && engine.scramble());
  bindClick('dock-index', openDrawer);
  bindClick('drawer-close', closeDrawer);
  bindClick('drawer-backdrop', closeDrawer);

  bindClick('btn-start', () => {
    setAxisFeedback('vertical');
    if (engine) engine.goToStage(1);
  });
  bindClick('btn-intro-solve', () => engine && engine.solve());
  bindClick('proj-next-btn', () => {
    setAxisFeedback('horizontal');
    if (engine) engine.next();
  });
  bindClick('btn-scramble-again', () => engine && engine.scramble());
  bindClick('btn-solved-cv', () => window.print());
  bindClick('drawer-print-cv', () => {
    closeDrawer();
    setTimeout(() => window.print(), 180);
  });

  const copyEmailBtn = document.getElementById('btn-copy-email');
  if (copyEmailBtn) {
    copyEmailBtn.addEventListener('click', () => {
      const email = copyEmailBtn.getAttribute('data-email') || 'juandavidquijanobustos@gmail.com';
      const showCopied = () => {
        copyEmailBtn.textContent = TRANSLATIONS[currentLang]['solved.copied'];
        setTimeout(() => {
          copyEmailBtn.textContent = TRANSLATIONS[currentLang]['solved.email'];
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

  // True Dual-Axis Scroll:
  // - Vertical wheel continuously deepens phases (Problem -> Build -> Result) while turning the Megaminx
  // - Horizontal wheel / Shift+Wheel snaps project-to-project across face centers
  let wheelSnapCooldown = 0;
  window.addEventListener(
    'wheel',
    (e) => {
      if (drawerEl && drawerEl.classList.contains('open')) return;
      e.preventDefault();
      if (!engine) return;

      const absX = Math.abs(e.deltaX);
      const absY = Math.abs(e.deltaY);
      const now = performance.now();

      if (e.shiftKey || absX > absY * 1.15) {
        if (now < wheelSnapCooldown) return;
        const delta = e.shiftKey ? e.deltaY : e.deltaX;
        if (Math.abs(delta) > 8) {
          setAxisFeedback('horizontal');
          engine.jumpRelativeFace(delta > 0 ? 1 : -1);
          wheelSnapCooldown = now + 320;
        }
      } else if (absY > 2) {
        setAxisFeedback('vertical');
        engine.scrubProgress(e.deltaY * 0.00145);
      }
    },
    { passive: false }
  );

  // Dual-axis Touch Swipes (vertical deepens phases, horizontal jumps between face centers)
  let touchStartX = 0;
  let touchStartY = 0;
  window.addEventListener(
    'touchstart',
    (e) => {
      if (e.touches.length !== 1) return;
      touchStartX = e.touches[0].clientX;
      touchStartY = e.touches[0].clientY;
    },
    { passive: true }
  );
  window.addEventListener(
    'touchend',
    (e) => {
      if (drawerEl && drawerEl.classList.contains('open')) return;
      if (!engine || !e.changedTouches.length) return;
      const t = e.changedTouches[0];
      const dx = t.clientX - touchStartX;
      const dy = t.clientY - touchStartY;
      if (Math.hypot(dx, dy) < 28) return;

      if (Math.abs(dx) > Math.abs(dy) * 1.15) {
        setAxisFeedback('horizontal');
        engine.jumpRelativeFace(dx < 0 ? 1 : -1);
      } else {
        setAxisFeedback('vertical');
        engine.scrubProgress(dy < 0 ? 0.36 : -0.36);
      }
    },
    { passive: true }
  );

  // Keyboard navigation (Left/Right jumps project centers, Up/Down deepens phases continuously)
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (drawerEl && drawerEl.classList.contains('open')) {
        closeDrawer();
      } else if (engine) {
        engine.goToStage(0);
      }
      return;
    }
    if (drawerEl && drawerEl.classList.contains('open')) return;
    if (e.target && ['INPUT', 'TEXTAREA'].includes(e.target.tagName)) return;

    if (e.key === 'ArrowRight') {
      e.preventDefault();
      setAxisFeedback('horizontal');
      if (engine) engine.jumpRelativeFace(1);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setAxisFeedback('horizontal');
      if (engine) engine.jumpRelativeFace(-1);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      setAxisFeedback('vertical');
      if (engine) engine.scrubProgress(0.34);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setAxisFeedback('vertical');
      if (engine) engine.scrubProgress(-0.34);
    } else if (e.key === ' ' && e.target === document.body) {
      e.preventDefault();
      if (engine) engine.solve();
    }
  });

  // =========================================================================
  // 6. Boot Three.js 62-Cubie 3D Megaminx Engine
  // =========================================================================
  buildStaticDots();

  const canvasEl = document.getElementById('megaminx-canvas');
  const fallbackEl = document.getElementById('megaminx-fallback');

  if (canvasEl && typeof window.createMegaminxEngine === 'function') {
    engine = window.createMegaminxEngine({
      canvas: canvasEl,
      faces: PROJECTS,
      onStateChange: syncUI,
      onFaceClick: () => {
        setAxisFeedback('horizontal');
      },
      onFaceHover: (faceId) => {
        if (!hoverPill || !hoverDot || !hoverLabel) return;
        if (faceId >= 0 && faceId < PROJECTS.length) {
          const p = PROJECTS[faceId];
          hoverDot.style.background = p.color === '#F4F3EE' ? '#A8A29E' : p.color;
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
