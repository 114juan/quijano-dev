'use strict';

// Extended context for each project, shown in the "Read more" panel.
// Keyed by project id (same ids as PROJECTS in app.js).
window.PROJECT_MORE = {
  0: {
    en: {
      context:
        'Bentho builds AI systems for teams in healthcare, legal, fintech, e-commerce and EdTech. Most of them arrive with a concrete bottleneck: hours lost searching documents, customer chats piling up, content that never gets made. A spreadsheet full of recommendations does not help them if it takes effort to understand.',
      role:
        'Co-founder and Forward Deployed AI Engineer since June 2026. I sit with each client, find where the work gets stuck, and build the system that removes it, from the data pipeline to the screen people use every day.',
      built:
        'Bentho is assembled from modules, and each module can be an agent (Claris is one of them), a database, or a connector to an external service such as WhatsApp, Kommo or Tienda Nube. I build modules of all three kinds, including agents on LangGraph and Deep Agents, along with MCP servers and evals. I also built an agentic pipeline that turns what is in the RAG into finished videos, rendered on our own GPUs with quantized local models. Around all of it: prompt caching tuned for cache hits, shorter context and agent loops, and routing that decides when a task runs locally and when it is worth paying for an API.',
      outcome:
        'The generated videos already run on Bentho accounts and with internal clients. Non-technical staff operate the tools daily and can change variables from the interface without writing code. Part of the client work is under confidentiality; I can walk through it on a call.',
      team: 'Founding team at Bentho'
    },
    es: {
      context:
        'Bentho construye sistemas de IA para equipos de salud, legal, fintech, e-commerce y EdTech. Casi todos llegan con un cuello de botella concreto: horas buscando documentos, chats de clientes acumulados, contenido que nunca se alcanza a producir. Un Excel lleno de recomendaciones no les sirve si cuesta entenderlo.',
      role:
        'Cofundador y Forward Deployed AI Engineer desde junio de 2026. Me siento con cada cliente, encuentro dónde se traba el trabajo y construyo el sistema que lo resuelve, desde el pipeline de datos hasta la pantalla que la gente usa todos los días.',
      built:
        'Bentho se arma con módulos, y cada módulo puede ser un agente (Claris es uno de ellos), una base de datos o un conector a un servicio externo como WhatsApp, Kommo o Tienda Nube. Construyo módulos de los tres tipos, con agentes en LangGraph y Deep Agents, además de servidores MCP y evals. También armé un pipeline agéntico que convierte lo que hay en el RAG en videos terminados, renderizados en GPUs propias con modelos locales cuantizados. Alrededor de todo: caché de prompts pensada para cache hits, contexto y loops de agentes más cortos, y un ruteo que decide cuándo una tarea corre en local y cuándo vale la pena pagar una API.',
      outcome:
        'Los videos generados ya se usan en las cuentas de Bentho y con clientes internos. Personas no técnicas operan las herramientas a diario y pueden cambiar variables desde la interfaz sin programar. Parte del trabajo con clientes es confidencial; lo puedo mostrar en una llamada.',
      team: 'Equipo fundador de Bentho'
    }
  },
  1: {
    en: {
      context:
        'Hospital San Rafael, through the Living Labs program, wanted to run language models on clinical information. Patient data cannot leave for external APIs, and a single local GPU did not have enough memory for models worth using.',
      role:
        'Developer on the hardware side of the project, April to September 2026: managing and synchronizing the GPUs that run inference, quantization and fine-tuning.',
      built:
        'Synchronized several local GPUs so they work as one inference setup, compared GGUF, FP16 and int8 quantization to find what fits in memory without losing too much quality, and prepared fine-tuning jobs that run inside the institution.',
      outcome:
        'Language models running on the hospital\'s own hardware with predictable memory use. This is the same GPU work I now do at Bentho.',
      team: 'Living Labs · Universidad Santo Tomás'
    },
    es: {
      context:
        'El Hospital San Rafael, a través del programa Living Labs, quería usar modelos de lenguaje sobre información clínica. Los datos de pacientes no pueden salir a APIs externas, y una sola GPU local no tenía memoria suficiente para modelos que valieran la pena.',
      role:
        'Desarrollador en la parte de hardware del proyecto, de abril a septiembre de 2026: gestión y sincronización de las GPUs que corren inferencia, cuantización y fine-tuning.',
      built:
        'Sincronicé varias GPUs locales para que funcionaran como un solo montaje de inferencia, comparé cuantizaciones GGUF, FP16 e int8 para ver qué cabía en memoria sin perder demasiada calidad, y dejé listos trabajos de fine-tuning que corren dentro de la institución.',
      outcome:
        'Modelos de lenguaje corriendo en el hardware del propio hospital, con un uso de memoria predecible. Es el mismo trabajo con GPUs que hoy hago en Bentho.',
      team: 'Living Labs · Universidad Santo Tomás'
    }
  },
  2: {
    en: {
      context:
        'Everwood works on sales optimization. Their messages to customers went out at random times, and the history needed to do better was incomplete and spread across separate tables.',
      role:
        'Technical lead of a 16-student team through Living Labs, April to September 2026.',
      built:
        'I split the work between data cleaning and modeling, reviewed what each group delivered, and trained the final model myself: a LightGBM model that estimates the best time window to contact each customer from their past interactions.',
      outcome:
        'The model was delivered to Everwood together with the cleaned data it was trained on.',
      team: '16 students · Living Labs'
    },
    es: {
      context:
        'Everwood se dedica a optimizar ventas. Sus mensajes a clientes salían a cualquier hora, y el historial necesario para hacerlo mejor estaba incompleto y repartido en tablas distintas.',
      role:
        'Líder técnico de un equipo de 16 estudiantes a través de Living Labs, de abril a septiembre de 2026.',
      built:
        'Repartí el trabajo entre limpieza de datos y modelado, revisé lo que entregaba cada grupo y entrené yo mismo el modelo final: un LightGBM que estima la mejor franja horaria para contactar a cada cliente a partir de sus interacciones pasadas.',
      outcome:
        'El modelo se entregó a Everwood junto con los datos depurados con los que se entrenó.',
      team: '16 estudiantes · Living Labs'
    }
  },
  3: {
    en: {
      context:
        'At Tecnológico de Monterrey, a Chinese graduate student in data science chose, as her thesis, to look for patterns in the social media activity of people with depression and other mental illnesses, with permission from a hospital and from the patients themselves.',
      role:
        'Research fellow in the 31st summer of the Programa Delfín, June to July 2026. My job was data collection.',
      built:
        'With a teammate from Tec I built the extraction for TikTok, Instagram and Facebook: getting as much consented data as possible out of three platforms with very different formats and leaving it in one structure ready for modeling.',
      outcome:
        'A unified dataset the team used to train a model looking for links between social media behavior and these conditions.',
      team: '3 undergrads (Tec, Colima and me from Colombia), an advisor and the project lead from Tec, and the graduate student'
    },
    es: {
      context:
        'En el Tecnológico de Monterrey, una estudiante china de posgrado en ciencia de datos eligió como proyecto de grado buscar patrones en la actividad en redes sociales de personas con depresión y otras enfermedades mentales, con permiso de un hospital y de los propios pacientes.',
      role:
        'Investigador en el XXXI Verano del Programa Delfín, de junio a julio de 2026. Mi trabajo fue la recolección de datos.',
      built:
        'Con un compañero del Tec construí la extracción de TikTok, Instagram y Facebook: sacar la mayor cantidad posible de datos consentidos de tres plataformas con formatos muy distintos y dejarlos en una sola estructura lista para modelar.',
      outcome:
        'Un dataset unificado con el que el equipo entrenó un modelo para buscar relaciones entre el comportamiento en redes y estas enfermedades.',
      team: '3 estudiantes de pregrado (Tec, Colima y yo desde Colombia), un asesor y el líder del proyecto del Tec, y la estudiante de posgrado'
    }
  },
  4: {
    en: {
      context:
        'Proyecto Tri asks whether you can locate a person in a room using only Wi-Fi, with no cameras. The signal changes are tiny compared with the noise of the environment.',
      role: 'Research leader at the SYNTHESIS group, 2025 to 2026.',
      built:
        'A capture rig with four ESP32-S3 boards inside a Faraday cavity, synchronized by a Raspberry Pi, recording Wi-Fi channel state information. On top of it, 3D Voxel Cross-Attention models that map those readings to positions in space.',
      outcome:
        'The capture system and the 2D localization are published as open repositories; the 3D reconstruction is the current line of work.',
      team: 'SYNTHESIS research group · Universidad Santo Tomás'
    },
    es: {
      context:
        'Proyecto Tri pregunta si se puede ubicar a una persona en un cuarto usando solo Wi-Fi, sin cámaras. Los cambios en la señal son mínimos comparados con el ruido del entorno.',
      role: 'Líder de investigación en el semillero SYNTHESIS, 2025 a 2026.',
      built:
        'Una captura con cuatro ESP32-S3 dentro de una cavidad de Faraday, sincronizadas por una Raspberry Pi, que registra la información de estado del canal Wi-Fi. Encima, modelos 3D Voxel Cross-Attention que llevan esas lecturas a posiciones en el espacio.',
      outcome:
        'La captura y la localización 2D están publicadas como repositorios abiertos; la reconstrucción 3D es la línea en la que sigo trabajando.',
      team: 'Semillero SYNTHESIS · Universidad Santo Tomás'
    }
  },
  5: {
    en: {
      context:
        'Many rural schools in Colombia have no stable internet. An AI tutor that depends on the cloud simply does not work during class.',
      role: 'ML researcher at SEEDIA, 2025 to 2026.',
      built:
        'Packaged a quantized Gemma 4 to run entirely on a phone, offline, with prompts that guide students with questions instead of handing them the answer.',
      outcome:
        'A working mobile prototype that runs on modest school hardware without any connection.',
      team: 'SEEDIA research group · Universidad Santo Tomás'
    },
    es: {
      context:
        'Muchos colegios rurales en Colombia no tienen internet estable. Un tutor de IA que depende de la nube simplemente no funciona en clase.',
      role: 'Investigador ML en SEEDIA, 2025 a 2026.',
      built:
        'Empaqueté Gemma 4 cuantizado para correr completo en el celular, sin conexión, con prompts que guían al estudiante con preguntas en vez de darle la respuesta.',
      outcome:
        'Un prototipo móvil funcional que corre en el hardware modesto de un colegio sin ninguna conexión.',
      team: 'Semillero SEEDIA · Universidad Santo Tomás'
    }
  },
  6: {
    en: {
      context:
        'headroom is a very useful tool for keeping track of how much quota is left on AI coding assistants, but it only ran on Apple and Unix systems.',
      role: 'Author of the Windows port, open source.',
      built:
        'Replaced the Unix file locking with msvcrt.locking, integrated Windows Keyring and PowerShell, and added things the original did not have: Grok and Antigravity tracking, share-history rotation, account rotation and a live dashboard.',
      outcome: 'It runs natively on Windows and I use it every day to rotate between accounts.',
      team: 'Personal project'
    },
    es: {
      context:
        'headroom es una herramienta muy útil para saber cuánta cuota queda en los asistentes de código con IA, pero solo funcionaba en sistemas Apple y Unix.',
      role: 'Autor del port a Windows, open source.',
      built:
        'Reemplacé el bloqueo de archivos de Unix por msvcrt.locking, integré Keyring y PowerShell de Windows y le sumé cosas que el original no tenía: seguimiento de Grok y Antigravity, rotación de share-history, rotación de cuentas y un dashboard en vivo.',
      outcome: 'Corre nativo en Windows y lo uso a diario para rotar entre cuentas.',
      team: 'Proyecto personal'
    }
  },
  7: {
    en: {
      context:
        'Fact-checkers built on a language model answer from what the model remembers, which may be outdated, and do not show which source supports the verdict.',
      role: 'Author, open source (MIT).',
      built:
        'A FastAPI service that reads live pages, filters sources by country and by the stance the model detects, points out named logical fallacies, and returns the verdict in English or Spanish together with the excerpts that back it. Covered by pytest.',
      outcome:
        'A public, tested repository. What I learned here about sourcing and verification went into later work at Bentho.',
      team: 'Personal project'
    },
    es: {
      context:
        'Los verificadores hechos sobre un modelo de lenguaje responden con lo que el modelo recuerda, que puede estar desactualizado, y no muestran qué fuente sostiene el veredicto.',
      role: 'Autor, open source (MIT).',
      built:
        'Un servicio en FastAPI que consulta páginas en vivo, filtra fuentes por país y por la postura que detecta el modelo, señala falacias con nombre y devuelve el veredicto en inglés o español junto con los extractos que lo respaldan. Con pruebas en pytest.',
      outcome:
        'Un repositorio público y probado. Lo que aprendí aquí sobre fuentes y verificación lo llevé después al trabajo en Bentho.',
      team: 'Proyecto personal'
    }
  },
  8: {
    en: {
      context:
        'Summaries generated over transcripts tend to paraphrase a quote while presenting it as literal, or attach it to the wrong timestamp. Nobody notices until someone checks.',
      role: 'Author, open source (MIT). It started as a non-critical internal piece at Bentho.',
      built:
        'A Python library with no dependencies that checks each quote word for word against the source, snaps it to its exact time window, and validates the JSON output against a closed schema.',
      outcome: 'A small evaluation step that catches invented quotes and broken timestamps before anything is published.',
      team: 'Personal project'
    },
    es: {
      context:
        'Los resúmenes generados sobre transcripciones suelen parafrasear una cita y presentarla como literal, o pegarla a la marca de tiempo equivocada. Nadie lo nota hasta que alguien revisa.',
      role: 'Autor, open source (MIT). Nació como una pieza interna no crítica de Bentho.',
      built:
        'Una librería en Python sin dependencias que compara cada cita palabra por palabra con la fuente, la ajusta a su ventana de tiempo exacta y valida la salida JSON contra un esquema cerrado.',
      outcome: 'Un paso de evaluación pequeño que atrapa citas inventadas y tiempos rotos antes de publicar.',
      team: 'Proyecto personal'
    }
  },
  9: {
    en: {
      context:
        'Running Whisper on PyTorch inflates container images and asks for a GPU even when there are only a few voice notes to transcribe.',
      role: 'Author, open source (MIT). It started from Bentho\'s internal speech service, renamed and published.',
      built:
        'A speech-to-text microservice in FastAPI and Docker that runs on CPU with ONNX Parakeet and Silero VAD, streams audio through ffmpeg in memory and exposes /metrics.',
      outcome: 'A light container that transcribes voice notes on ordinary CPU servers without installing PyTorch.',
      team: 'Personal project'
    },
    es: {
      context:
        'Correr Whisper sobre PyTorch infla las imágenes de los contenedores y pide GPU aunque solo haya unas pocas notas de voz por transcribir.',
      role: 'Autor, open source (MIT). Salió del servicio interno de voz de Bentho, renombrado y publicado.',
      built:
        'Un microservicio de voz a texto en FastAPI y Docker que corre en CPU con ONNX Parakeet y Silero VAD, pasa el audio por ffmpeg en memoria y expone /metrics.',
      outcome: 'Un contenedor liviano que transcribe notas de voz en servidores CPU comunes sin instalar PyTorch.',
      team: 'Proyecto personal'
    }
  },
  10: {
    en: {
      context:
        'Connecting face recognition to physical devices gets stuck when detection, state and device commands all run in the same loop: one slow step freezes the rest.',
      role: 'Author, public repository.',
      built:
        'Split YOLOv8 detection and DeepFace recognition into Docker workers, kept shared state in Redis and sent commands to the actuators over MQTT.',
      outcome: 'A decoupled vision pipeline that drives hardware without dropping camera frames.',
      team: 'Personal project'
    },
    es: {
      context:
        'Conectar reconocimiento facial con dispositivos físicos se traba cuando la detección, el estado y los comandos corren en el mismo ciclo: un paso lento congela al resto.',
      role: 'Autor, repositorio público.',
      built:
        'Separé la detección con YOLOv8 y el reconocimiento con DeepFace en workers de Docker, guardé el estado compartido en Redis y envié los comandos a los actuadores por MQTT.',
      outcome: 'Un pipeline de visión desacoplado que mueve hardware sin perder cuadros de la cámara.',
      team: 'Proyecto personal'
    }
  },
  11: {
    en: {
      context:
        'Typing invoices by hand from PDFs and phone photos causes errors in amounts and slows down closing the books.',
      role: 'Author, public repository.',
      built:
        'Python OCR scripts that read mixed PDFs and images and pull out vendor, dates, totals and line items into normalized tables.',
      outcome: 'Clean tables ready to load into accounting or an ETL process.',
      team: 'Personal project'
    },
    es: {
      context:
        'Digitar facturas a mano desde PDFs y fotos del celular genera errores en los montos y frena el cierre contable.',
      role: 'Autor, repositorio público.',
      built:
        'Scripts de OCR en Python que leen PDFs e imágenes mezclados y extraen proveedor, fechas, totales e ítems a tablas normalizadas.',
      outcome: 'Tablas limpias listas para cargar en contabilidad o en un proceso ETL.',
      team: 'Proyecto personal'
    }
  }
};
