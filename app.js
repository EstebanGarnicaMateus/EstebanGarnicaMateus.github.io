(() => {
  'use strict';

  const EMAIL = 'egarnicamateus@gmail.com';

  const I18N = {
    en: {
      'nav.projects': 'Projects',
      'nav.experience': 'Experience',
      'nav.credentials': 'Credentials',
      'nav.contact': 'Contact',
      'hero.eyebrow': 'Physics · Data Analysis · Automation',
      'hero.subtitle': 'Physicist · Junior Data Analyst & Process Automation',
      'hero.lead':
        'I graduated in Physics from Universidad Pedagógica y Tecnológica de Colombia (UPTC) and work across Python, SQL, Power BI, and Microsoft Power Automate. Most of my projects started from a concrete bottleneck: turning hours of manual reporting into clean scripts, checking messy datasets safely, or building small web tools people actually use.',
      'hero.ctaProjects': 'Explore Projects',
      'hero.ctaCvEn': 'Download CV (EN)',
      'hero.ctaCvEs': 'CV (ES)',
      'hero.ledgerTitle': 'Field Notes · Verified Outcomes',
      'metric1.label': 'Recurring time saved',
      'metric1.desc': 'Monthly report prep and Teams scheduling cut from 30 hours to 2 hours.',
      'metric2.label': 'Active users supported',
      'metric2.desc': 'Around 100 students and 4 teachers using the internal Spark CEES Firebase app.',
      'metric3.label': 'Storage audited offline',
      'metric3.desc': 'Checked with SQLite (WAL), SHA-256, dry-run previews, and 0% accidental loss.',
      'hero.fieldHint': 'Move cursor gently to perturb the background dipole field.',
      'projects.eyebrow': 'Selected Archive · 19 Entries',
      'projects.title': 'Projects & Notebooks',
      'projects.note':
        'Automation tools, desktop utilities, mobile/3D builds, and data science notebooks. Click any card for architecture notes and direct links.',
      'filter.all': 'All',
      'filter.automation': 'Automation & ETL',
      'filter.data': 'Data & ML',
      'filter.edtech': 'EdTech & Apps',
      'filter.extensions': 'Extensions & 3D',
      'search.placeholder': 'Search title or stack…',
      'projects.empty': 'No projects match that search or filter. Try clearing the search box.',
      'projects.details': 'Details →',
      'projects.repo': 'Repository',
      'projects.notebook': 'Notebook',
      'projects.private': 'Internal / Private',
      'projects.countSingular': '1 project shown',
      'projects.countPlural': '{n} projects shown',
      'exp.eyebrow': 'Timeline · 2022–Present',
      'exp.title': 'Experience',
      'exp.note': 'Select any role to expand details, tools used, and concrete outcomes.',
      'cred.eyebrow': 'Education & Verification',
      'cred.title': 'Degree & Certifications',
      'cred.note': 'Every specialization and language exam links directly to its official verification page.',
      'edu.dates': 'Feb 2016 — Dec 2023',
      'edu.degree': 'B.S. in Physics',
      'edu.detail':
        'Materials Physics research on cationic substitution in perovskite semiconductors (XRD, EDS, SEM, VSM). Presented results at the I Congreso Internacional de Ciencias Básicas “La ciencia en la frontera” (Sep 2023).',
      'edu.gpaLabel': 'Final Grade',
      'edu.langLabel': 'Languages',
      'edu.langVal': 'ES Native · EN B2',
      'cert.verify': 'Verify ↗',
      'contact.eyebrow': 'Open to Junior Remote Roles',
      'contact.title': 'Get in touch',
      'contact.lead':
        'Available for junior opportunities in Data Analysis, Business Intelligence, Process Automation, EdTech operations, and STEM evaluation.',
      'contact.copyEmail': 'Copy egarnicamateus@gmail.com',
      'contact.cvEn': 'CV (EN)',
      'contact.cvEs': 'CV (ES)',
      'footer.note': 'Plain HTML, CSS & JS · Live dipole vector field',
      'modal.problem': 'Context / Problem',
      'modal.outcome': 'Outcome / What It Shows',
      'modal.stack': 'Stack',
      'modal.openLink': 'Open on GitHub ↗',
      'modal.privateNote': 'Internal school deployment — source kept private to protect user data.',
      'toast.copied': 'Email copied: egarnicamateus@gmail.com',
    },
    es: {
      'nav.projects': 'Proyectos',
      'nav.experience': 'Experiencia',
      'nav.credentials': 'Credenciales',
      'nav.contact': 'Contacto',
      'hero.eyebrow': 'Física · Análisis de Datos · Automatización',
      'hero.subtitle': 'Físico · Analista de Datos Junior y Automatización',
      'hero.lead':
        'Soy Físico graduado de la Universidad Pedagógica y Tecnológica de Colombia (UPTC) y trabajo con Python, SQL, Power BI y Microsoft Power Automate. Casi todos mis proyectos nacieron de un problema concreto: pasar horas de reportes manuales a scripts limpios, validar datos sin perder archivos o crear herramientas web sencillas que la gente sí usa.',
      'hero.ctaProjects': 'Ver Proyectos',
      'hero.ctaCvEn': 'Descargar CV (EN)',
      'hero.ctaCvEs': 'CV (ES)',
      'hero.ledgerTitle': 'Notas de Campo · Resultados Verificados',
      'metric1.label': 'Tiempo recurrente ahorrado',
      'metric1.desc': 'Preparación mensual de reportes y envíos en Teams de 30 horas a 2 horas.',
      'metric2.label': 'Usuarios activos',
      'metric2.desc': 'Alrededor de 100 estudiantes y 4 docentes usando la app interna Spark CEES.',
      'metric3.label': 'Almacenamiento auditado',
      'metric3.desc': 'Revisado offline con SQLite (WAL), SHA-256, modo prueba y 0% pérdida accidental.',
      'hero.fieldHint': 'Mueve el cursor suavemente para perturbar el campo dipolar del fondo.',
      'projects.eyebrow': 'Archivo Seleccionado · 19 Entradas',
      'projects.title': 'Proyectos y Notebooks',
      'projects.note':
        'Herramientas de automatización, utilidades locales, apps/3D y notebooks de ciencia de datos. Haz clic en cualquier tarjeta para ver arquitectura y enlaces.',
      'filter.all': 'Todos',
      'filter.automation': 'Automatización & ETL',
      'filter.data': 'Datos & ML',
      'filter.edtech': 'EdTech & Apps',
      'filter.extensions': 'Extensiones & 3D',
      'search.placeholder': 'Buscar título o tecnología…',
      'projects.empty': 'Ningún proyecto coincide con ese filtro o búsqueda. Prueba limpiar el texto.',
      'projects.details': 'Detalles →',
      'projects.repo': 'Repositorio',
      'projects.notebook': 'Notebook',
      'projects.private': 'Interno / Privado',
      'projects.countSingular': '1 proyecto visible',
      'projects.countPlural': '{n} proyectos visibles',
      'exp.eyebrow': 'Trayectoria · 2022–Actualidad',
      'exp.title': 'Experiencia',
      'exp.note': 'Haz clic en cada rol para ver herramientas y resultados concretos.',
      'cred.eyebrow': 'Educación y Verificación',
      'cred.title': 'Título y Certificaciones',
      'cred.note': 'Cada especialización y examen de idioma enlaza directamente a su verificación oficial.',
      'edu.dates': 'Feb 2016 — Dic 2023',
      'edu.degree': 'Pregrado en Física',
      'edu.detail':
        'Investigación en Física de Materiales sobre sustitución catiónica en semiconductores tipo perovskita (XRD, EDS, SEM, VSM). Ponencia en el I Congreso Internacional de Ciencias Básicas “La ciencia en la frontera” (Sep 2023).',
      'edu.gpaLabel': 'Promedio final',
      'edu.langLabel': 'Idiomas',
      'edu.langVal': 'ES Nativo · EN B2',
      'cert.verify': 'Verificar ↗',
      'contact.eyebrow': 'Disponible para Roles Junior Remotos',
      'contact.title': 'Contacto',
      'contact.lead':
        'Abierto a oportunidades junior en Análisis de Datos, Business Intelligence, Automatización de Procesos, EdTech y evaluación STEM.',
      'contact.copyEmail': 'Copiar egarnicamateus@gmail.com',
      'contact.cvEn': 'CV (EN)',
      'contact.cvEs': 'CV (ES)',
      'footer.note': 'HTML, CSS y JS puros · Campo dipolar en vivo',
      'modal.problem': 'Contexto / Problema',
      'modal.outcome': 'Resultado / Qué demuestra',
      'modal.stack': 'Tecnologías',
      'modal.openLink': 'Abrir en GitHub ↗',
      'modal.privateNote': 'Despliegue escolar interno: código privado para proteger datos de usuarios.',
      'toast.copied': 'Correo copiado: egarnicamateus@gmail.com',
    },
  };

  const CATEGORY_LABELS = {
    en: {
      automation: 'Automation & ETL',
      data: 'Data & ML',
      edtech: 'EdTech & Apps',
      extensions: 'Extensions & 3D',
    },
    es: {
      automation: 'Automatización & ETL',
      data: 'Datos & ML',
      edtech: 'EdTech & Apps',
      extensions: 'Extensiones & 3D',
    },
  };

  const PROJECTS = [
    {
      id: 'm365-etl',
      cat: 'automation',
      svg: 'etl',
      year: '2026',
      title: {
        en: 'm365-document-etl-automation',
        es: 'm365-document-etl-automation',
      },
      summary: {
        en: 'Python ETL and programmatic Microsoft Power Automate / Teams flow packaging with OneDrive state logs.',
        es: 'ETL en Python y generación programática de flujos Power Automate / Teams con bitácora en OneDrive.',
      },
      problem: {
        en: 'Preparing individual reports from CSV, PDF, and Word inputs plus scheduling posts across 6 Teams groups took about 30 hours each cycle.',
        es: 'Armar reportes individuales desde CSV, PDF y Word y programar avisos en 6 grupos de Teams tomaba unas 30 horas por ciclo.',
      },
      outcome: {
        en: 'Reduced monthly work from about 30 hours to 2 hours (nearly 93% saved) across around 140 users while preventing duplicate channel posts.',
        es: 'Bajó el trabajo mensual de unas 30 horas a unas 2 horas (cerca del 93% menos) para alrededor de 140 usuarios, evitando mensajes duplicados.',
      },
      stack: ['Python', 'python-docx', 'Power Automate', 'Teams', 'OneDrive', 'JSON'],
      links: [{ labelKey: 'projects.repo', url: 'https://github.com/EstebanGarnicaMateus/m365-document-etl-automation' }],
    },
    {
      id: 'forensic-dedup',
      cat: 'automation',
      svg: 'audit',
      year: '2026',
      title: {
        en: 'forensic-storage-deduplicator',
        es: 'forensic-storage-deduplicator',
      },
      summary: {
        en: 'Offline Python + SQLite (WAL) pipeline using SHA-256 and perceptual dHash across 5 TB+ of multi-device files.',
        es: 'Pipeline offline en Python + SQLite (WAL) con SHA-256 y dHash para revisar más de 5 TB en varios discos.',
      },
      problem: {
        en: 'Years of backups scattered across laptops, external drives, and phones created thousands of duplicate copies with high risk of accidental deletion.',
        es: 'Respaldos repartidos entre portátil, discos externos y celular generaron miles de duplicados con riesgo de borrar archivos importantes.',
      },
      outcome: {
        en: 'Resumable read-only SQLite catalog, mandatory dry-run preview, JSONL audit trail, and full undo script achieving 0% accidental data loss.',
        es: 'Catálogo SQLite reanudable, simulación previa obligatoria, bitácora JSONL y script de reversión con 0% de pérdida accidental.',
      },
      stack: ['Python', 'SQLite (WAL)', 'SHA-256', 'dHash', 'Pillow', 'JSONL'],
      links: [{ labelKey: 'projects.repo', url: 'https://github.com/EstebanGarnicaMateus/forensic-storage-deduplicator' }],
    },
    {
      id: 'encuesta-forms',
      cat: 'automation',
      svg: 'xml',
      year: '2026',
      title: {
        en: 'encuesta-forms-excel-analytics',
        es: 'encuesta-forms-excel-analytics',
      },
      summary: {
        en: 'Dependency-light Python ETL parsing Microsoft Forms .xlsx exports via XML into a formatted 5-sheet Excel report.',
        es: 'ETL ligero en Python que lee el XML de Microsoft Forms (.xlsx) y genera un reporte Excel de 5 hojas con xlsxwriter.',
      },
      problem: {
        en: 'Raw survey spreadsheets had inconsistent spelling, accents, and spacing that slowed down departmental summaries.',
        es: 'Las exportaciones crudas llegaban con acentos, espacios y respuestas inconsistentes que hacían lento resumir por área.',
      },
      outcome: {
        en: 'Clean, repeatable XML parsing using only Python stdlib plus xlsxwriter, shipped with a synthetic sample dataset.',
        es: 'Limpieza reproducible sin dependencias pesadas y libro ejecutivo listo para compartir con datos ficticios de muestra.',
      },
      stack: ['Python', 'XML / zipfile', 'ElementTree', 'xlsxwriter', 'Excel'],
      links: [{ labelKey: 'projects.repo', url: 'https://github.com/EstebanGarnicaMateus/encuesta-forms-excel-analytics' }],
    },
    {
      id: 'offline-gui',
      cat: 'automation',
      svg: 'desktop',
      year: '2026',
      title: {
        en: 'offline-duplicate-finder-gui',
        es: 'offline-duplicate-finder-gui',
      },
      summary: {
        en: 'Local desktop GUI built with CustomTkinter, Pillow, ImageHash, OpenCV, and NumPy for safe duplicate quarantine.',
        es: 'App de escritorio offline en CustomTkinter, Pillow, ImageHash, OpenCV y NumPy con cuarentena segura.',
      },
      problem: {
        en: 'Non-technical users needed a visual, privacy-first way to inspect similar photos and move copies without touching the terminal.',
        es: 'Se necesitaba una interfaz visual y 100% local para comparar imágenes parecidas y apartar copias sin usar terminal.',
      },
      outcome: {
        en: 'Side-by-side preview window, automatic quality scoring, and non-destructive quarantine workflow running strictly offline.',
        es: 'Vista previa lado a lado, puntaje automático para conservar la mejor versión y cuarentena reversible sin red.',
      },
      stack: ['Python', 'CustomTkinter', 'Pillow', 'ImageHash', 'OpenCV', 'NumPy'],
      links: [{ labelKey: 'projects.repo', url: 'https://github.com/EstebanGarnicaMateus/offline-duplicate-finder-gui' }],
    },
    {
      id: 'spark-cees',
      cat: 'edtech',
      svg: 'firebase',
      year: '2026',
      title: {
        en: 'Spark CEES (Internal Platform)',
        es: 'Spark CEES (Plataforma Interna)',
      },
      summary: {
        en: 'Firebase + React/TypeScript web platform supporting around 100 students and 4 teachers with quarterly risk tracking.',
        es: 'Plataforma web en Firebase + React/TypeScript usada por cerca de 100 estudiantes y 4 docentes con alertas trimestrales.',
      },
      problem: {
        en: 'Tracking grades and identifying struggling students across parallel groups relied on scattered spreadsheets updated late each term.',
        es: 'Hacer seguimiento y detectar rezago entre varios cursos dependía de hojas sueltas actualizadas al final del periodo.',
      },
      outcome: {
        en: 'Role-based Auth + Firestore security rules with quarterly progress views so teachers can support at-risk students early.',
        es: 'Acceso por roles en Auth/Firestore y vistas trimestrales para intervenir a tiempo antes del cierre de ciclo.',
      },
      stack: ['Firebase', 'Cloud Firestore', 'React', 'TypeScript'],
      private: true,
      links: [],
    },
    {
      id: 'sparkegm',
      cat: 'edtech',
      svg: 'widgets',
      year: '2026',
      title: {
        en: 'sparkegm (Spark Edu)',
        es: 'sparkegm (Spark Edu)',
      },
      summary: {
        en: 'Interactive React 19 + TypeScript + Vite math and geometry micro-learning app featuring 30+ custom widgets.',
        es: 'App interactiva de micro-aprendizaje en React 19 + TypeScript + Vite con más de 30 widgets de matemáticas y geometría.',
      },
      problem: {
        en: 'Static PDF worksheets make it hard for students to build geometric and algebraic intuition.',
        es: 'Las guías estáticas en PDF dificultan visualizar relaciones geométricas y algebraicas.',
      },
      outcome: {
        en: 'Fast browser-based interactive components helping learners manipulate concepts directly.',
        es: 'Componentes ligeros en el navegador que permiten explorar conceptos matemáticos de forma visual.',
      },
      stack: ['React 19', 'TypeScript', 'Vite', 'HTML/CSS'],
      links: [{ labelKey: 'projects.repo', url: 'https://github.com/EstebanGarnicaMateus/sparkegm' }],
    },
    {
      id: 'monoblock',
      cat: 'edtech',
      svg: 'grid8',
      year: '2026',
      title: {
        en: 'monoblock-android-puzzle',
        es: 'monoblock-android-puzzle',
      },
      summary: {
        en: 'Minimalist 8×8 Android block puzzle in Kotlin & Jetpack Compose with a bitboard engine, procedural audio, and widget.',
        es: 'Puzle Android 8×8 minimalista en Kotlin y Jetpack Compose con motor bitboard, audio procedural y widget.',
      },
      problem: {
        en: 'Practice building clean native Android state management, custom canvas rendering, and responsive touch mechanics.',
        es: 'Practicar arquitectura Android nativa, renderizado en Canvas y animaciones fluidas sin depender de assets pesados.',
      },
      outcome: {
        en: 'Pure-Kotlin engine module (:core:engine), synthesized sound/haptics, local SQLite saves, and home-screen widget.',
        es: 'Motor en Kotlin puro, efectos sonoros/hápticos generados por código, persistencia SQLite y widget de inicio.',
      },
      stack: ['Kotlin', 'Jetpack Compose', 'Android', 'SQLite'],
      links: [{ labelKey: 'projects.repo', url: 'https://github.com/EstebanGarnicaMateus/monoblock-android-puzzle' }],
    },
    {
      id: 'mv3-extensions',
      cat: 'extensions',
      svg: 'stream',
      year: '2026',
      title: {
        en: 'video-batch-grabber-mv3 & image-harvester-mv3',
        es: 'video-batch-grabber-mv3 e image-harvester-mv3',
      },
      summary: {
        en: 'Chromium Manifest V3 extensions for batch media extraction (DOM/srcset, HLS/DASH parsing, Offscreen API, ZIP export).',
        es: 'Extensiones Chromium Manifest V3 para extracción por lotes (DOM/srcset, HLS/DASH, Offscreen API y ZIP).',
      },
      problem: {
        en: 'Manual right-click saving misses highest-resolution srcset URLs and struggles with adaptive streaming manifests.',
        es: 'Guardar archivos uno a uno omite la máxima resolución en srcset y falla con streams adaptativos.',
      },
      outcome: {
        en: 'Clean MV3 service worker and offscreen document separation with client-side ZIP bundling.',
        es: 'Arquitectura MV3 modular con service worker, offscreen document y empaquetado ZIP local.',
      },
      stack: ['Manifest V3', 'JavaScript', 'HLS / DASH', 'Offscreen API', 'ZIP'],
      links: [
        { label: 'video-batch-grabber', url: 'https://github.com/EstebanGarnicaMateus/video-batch-grabber-mv3' },
        { label: 'image-harvester', url: 'https://github.com/EstebanGarnicaMateus/image-harvester-mv3' },
      ],
    },
    {
      id: 'lowpoly-islands',
      cat: 'extensions',
      svg: 'mesh3d',
      year: '2026',
      title: {
        en: 'lowpoly-islands-blender-unity',
        es: 'lowpoly-islands-blender-unity',
      },
      summary: {
        en: 'Procedural 32-island Blender Python (bpy) generation and batch-export pipeline integrated with Unity URP (C#) Android tooling.',
        es: 'Pipeline procedural en Blender Python (bpy) para 32 islas low-poly y exportación a Unity URP (C#) Android.',
      },
      problem: {
        en: 'Exporting and configuring dozens of 3D scenes manually introduces inconsistent scales, transforms, and metadata.',
        es: 'Exportar decenas de escenas 3D a mano introduce errores de escala, rotaciones y metadatos.',
      },
      outcome: {
        en: 'Automated Python export scripts plus custom Unity Editor C# tooling for reproducible mobile builds.',
        es: 'Scripts Python de exportación por lotes y herramientas de Editor en C# para compilaciones móviles reproducibles.',
      },
      stack: ['Blender Python', 'Unity URP', 'C#', 'Android'],
      links: [{ labelKey: 'projects.repo', url: 'https://github.com/EstebanGarnicaMateus/lowpoly-islands-blender-unity' }],
    },
    {
      id: 'looker-studio',
      cat: 'data',
      svg: 'bi',
      year: '2024',
      title: {
        en: 'Looker Studio Dashboard Overview',
        es: 'Dashboard en Looker Studio',
      },
      summary: {
        en: 'Three-page business intelligence report built from developer survey data highlighting KPIs and comparisons.',
        es: 'Reporte de BI de tres páginas construido con datos de encuesta para desarrolladores y KPIs clave.',
      },
      problem: {
        en: 'Condense multi-column survey results into clear visuals a non-technical reader can scan quickly.',
        es: 'Resumir resultados de encuesta en gráficos claros para una lectura rápida.',
      },
      outcome: {
        en: 'Structured 3-page dashboard showcasing filtering, segmentation, and clear chart hierarchy.',
        es: 'Tablero de 3 páginas con filtros, segmentación y jerarquía visual limpia.',
      },
      stack: ['Looker Studio', 'BI', 'Data Visualization'],
      links: [{ labelKey: 'projects.repo', url: 'https://github.com/EstebanGarnicaMateus/Looker-studio' }],
    },
    {
      id: 'nb-attrition',
      cat: 'data',
      svg: 'bars',
      year: '2024',
      title: { en: 'Employee Attrition Analysis', es: 'Análisis de Rotación de Empleados' },
      summary: {
        en: 'Explores historical HR records to highlight patterns tied to turnover and estimate resignation risk.',
        es: 'Analiza registros históricos de personal para detectar patrones de rotación y estimar riesgo de salida.',
      },
      problem: {
        en: 'Identify which workplace factors correlate most strongly with employees leaving early.',
        es: 'Detectar qué factores se relacionan con la renuncia de empleados.',
      },
      outcome: {
        en: 'EDA visuals plus baseline classification notebook documenting feature patterns clearly.',
        es: 'Notebook de EDA y clasificación base explicando los hallazgos paso a paso.',
      },
      stack: ['Python', 'Pandas', 'Scikit-learn', 'Seaborn'],
      links: [{ labelKey: 'projects.notebook', url: 'https://github.com/EstebanGarnicaMateus/EstebanGarnicaMateus.github.io/blob/main/Projects/Abandonment_Employees/Abandonment_employees.ipynb' }],
    },
    {
      id: 'nb-glassdoor',
      cat: 'data',
      svg: 'bars',
      year: '2024',
      title: { en: 'Data Science Job Market (Glassdoor)', es: 'Mercado Laboral de Datos (Glassdoor)' },
      summary: {
        en: 'Examines Glassdoor job postings to compare the most requested languages and tools for junior data roles.',
        es: 'Explora ofertas de Glassdoor para comparar los lenguajes y herramientas más pedidos en roles junior.',
      },
      problem: {
        en: 'Prioritize practical learning around tools that actually appear in job descriptions.',
        es: 'Priorizar el aprendizaje en herramientas que sí aparecen en las ofertas reales.',
      },
      outcome: {
        en: 'Clear frequency breakdowns showing demand for SQL, Python, and BI tooling.',
        es: 'Gráficos de frecuencia mostrando la demanda real de SQL, Python y BI.',
      },
      stack: ['Python', 'Pandas', 'Matplotlib', 'Seaborn'],
      links: [{ labelKey: 'projects.notebook', url: 'https://github.com/EstebanGarnicaMateus/EstebanGarnicaMateus.github.io/blob/main/Projects/Glassdoor_Data_Jobs/DS_glassdoor.ipynb' }],
    },
    {
      id: 'nb-advertising',
      cat: 'data',
      svg: 'curve',
      year: '2024',
      title: { en: 'Advertising Click Prediction', es: 'Predicción de Clics en Anuncios' },
      summary: {
        en: 'Logistic regression classifier predicting whether a visitor clicks an online advertisement.',
        es: 'Clasificador de regresión logística para predecir si un usuario hará clic en un anuncio.',
      },
      problem: {
        en: 'Estimate ad engagement from basic browsing and demographic attributes.',
        es: 'Estimar la probabilidad de clic a partir de variables de sesión y perfil.',
      },
      outcome: {
        en: 'End-to-end binary classification workflow with train/test split and evaluation metrics.',
        es: 'Flujo completo de clasificación binaria con partición entrenamiento/prueba y métricas.',
      },
      stack: ['Python', 'Scikit-learn', 'Pandas', 'Logistic Regression'],
      links: [{ labelKey: 'projects.notebook', url: 'https://github.com/EstebanGarnicaMateus/EstebanGarnicaMateus.github.io/blob/main/Projects/Advertaising/ML_LR_microproject.ipynb' }],
    },
    {
      id: 'nb-knn',
      cat: 'data',
      svg: 'scatter',
      year: '2024',
      title: { en: 'KNN Classification Microproject', es: 'Microproyecto de Clasificación KNN' },
      summary: {
        en: 'Applies K-Nearest Neighbors to tabular data and compares error rates across neighbor counts.',
        es: 'Aplica K-Nearest Neighbors a datos tabulares evaluando el error según el valor de K.',
      },
      problem: {
        en: 'Understand distance scaling and bias-variance tradeoffs when choosing K.',
        es: 'Entender el escalado de variables y el compromiso sesgo-varianza al elegir K.',
      },
      outcome: {
        en: 'Concise experiment comparing standardized features and elbow-style error curves.',
        es: 'Experimento claro comparando estandarización y curvas de error.',
      },
      stack: ['Python', 'Scikit-learn', 'NumPy', 'KNN'],
      links: [{ labelKey: 'projects.notebook', url: 'https://github.com/EstebanGarnicaMateus/EstebanGarnicaMateus.github.io/blob/main/Projects/KNN/ML_KNN_microproject.ipynb' }],
    },
    {
      id: 'nb-bikes',
      cat: 'data',
      svg: 'line',
      year: '2024',
      title: { en: 'London Bike Sharing EDA', es: 'EDA de Bicicletas en Londres' },
      summary: {
        en: 'Data cleaning and visual exploration of hourly demand, seasonality, and weather effects.',
        es: 'Limpieza y exploración visual de demanda horaria, estacionalidad y efecto del clima.',
      },
      problem: {
        en: 'Turn raw bike-sharing timestamps and weather codes into readable demand trends.',
        es: 'Convertir registros de tiempo y clima en tendencias legibles de uso.',
      },
      outcome: {
        en: 'Cleaned dataset and clear time-series plots highlighting peak commuting hours.',
        es: 'Dataset limpio y gráficos temporales mostrando horas pico y estacionalidad.',
      },
      stack: ['Python', 'Pandas', 'Matplotlib', 'Seaborn'],
      links: [{ labelKey: 'projects.notebook', url: 'https://github.com/EstebanGarnicaMateus/EstebanGarnicaMateus.github.io/blob/main/Projects/Bike_Sharing_London/Bike_sharing.ipynb' }],
    },
    {
      id: 'nb-titanic',
      cat: 'data',
      svg: 'bars',
      year: '2024',
      title: { en: 'Titanic Passenger Visualization', es: 'Visualización del Titanic' },
      summary: {
        en: 'Visual exploratory analysis of passenger demographics, ticket class, and survival rates.',
        es: 'Análisis exploratorio visual sobre demografía, clase de boleto y tasas de supervivencia.',
      },
      problem: {
        en: 'Practice clear storytelling with missing values, grouping, and categorical plots.',
        es: 'Practicar visualización clara manejando nulos, agrupaciones y variables categóricas.',
      },
      outcome: {
        en: 'Readable multi-panel charts showing demographic survival differences.',
        es: 'Gráficos comparativos claros sobre diferencias de supervivencia.',
      },
      stack: ['Python', 'Pandas', 'Matplotlib', 'Seaborn'],
      links: [{ labelKey: 'projects.notebook', url: 'https://github.com/EstebanGarnicaMateus/EstebanGarnicaMateus.github.io/blob/main/Projects/Titanic/Titanic.ipynb' }],
    },
    {
      id: 'nb-credit',
      cat: 'data',
      svg: 'curve',
      year: '2024',
      title: { en: 'Credit Approval Potential', es: 'Potencial de Aprobación de Crédito' },
      summary: {
        en: 'Evaluates applicant financial features using a baseline predictive credit approval model.',
        es: 'Evalúa atributos financieros de solicitantes con un modelo predictivo base.',
      },
      problem: {
        en: 'Assess how income, history, and ratios separate approved vs. rejected profiles.',
        es: 'Explorar qué variables diferencian perfiles aprobados frente a rechazados.',
      },
      outcome: {
        en: 'Clean preprocessing and model evaluation notebook on tabular financial records.',
        es: 'Preprocesamiento ordenado y evaluación de modelo en datos tabulares financieros.',
      },
      stack: ['Python', 'Pandas', 'Scikit-learn'],
      links: [{ labelKey: 'projects.notebook', url: 'https://github.com/EstebanGarnicaMateus/EstebanGarnicaMateus.github.io/blob/main/Projects/Credit_Bank_Potential/Credit_bank.ipynb' }],
    },
    {
      id: 'nb-imdb',
      cat: 'data',
      svg: 'scatter',
      year: '2024',
      title: { en: 'IMDb Movie Revenue Forecast', es: 'Estimación de Taquilla IMDb' },
      summary: {
        en: 'Regression modeling to estimate box-office gross from film budgets and metadata.',
        es: 'Modelado de regresión para estimar ingresos en taquilla según metadatos de películas.',
      },
      problem: {
        en: 'Explore how skewed revenue distributions behave under regression features.',
        es: 'Explorar el comportamiento de distribuciones sesgadas de ingresos en regresión.',
      },
      outcome: {
        en: 'Feature cleaning, correlation checks, and baseline regression evaluation.',
        es: 'Limpieza de variables, correlaciones y evaluación de regresión base.',
      },
      stack: ['Python', 'NumPy', 'Pandas', 'Scikit-learn'],
      links: [{ labelKey: 'projects.notebook', url: 'https://github.com/EstebanGarnicaMateus/EstebanGarnicaMateus.github.io/blob/main/Projects/Forecast_IMDB/Forecast_ML.ipynb' }],
    },
    {
      id: 'nb-life',
      cat: 'data',
      svg: 'line',
      year: '2024',
      title: { en: 'Life Expectancy Modeling', es: 'Modelado de Esperanza de Vida' },
      summary: {
        en: 'Examines public health and demographic indicators to model life expectancy trends.',
        es: 'Analiza indicadores de salud y demografía para modelar esperanza de vida.',
      },
      problem: {
        en: 'Compare socio-economic and health variables across countries with missing records.',
        es: 'Comparar variables socioeconómicas y sanitarias lidiando con datos faltantes.',
      },
      outcome: {
        en: 'Imputation workflow, correlation heatmaps, and interpretable baseline model.',
        es: 'Flujo de imputación, mapas de correlación y modelo base interpretable.',
      },
      stack: ['Python', 'Pandas', 'Seaborn', 'Scikit-learn'],
      links: [{ labelKey: 'projects.notebook', url: 'https://github.com/EstebanGarnicaMateus/EstebanGarnicaMateus.github.io/blob/main/Projects/Life_Expectancy/Life_expectancy.ipynb' }],
    },
  ];

  const EXPERIENCE = [
    {
      dates: { en: 'Jun 2024 — Present', es: 'Jun 2024 — Actualidad' },
      role: { en: 'Bilingual Teacher & Internal Automation', es: 'Docente Bilingüe y Automatización Interna' },
      org: 'Ciudad Educadora Espíritu Santo (CEES)',
      bullets: {
        en: [
          'Teach bilingual mathematics and physics and adapt learning materials for diverse student levels.',
          'Automated recurring reports and Microsoft Teams / Power Automate workflows, cutting monthly prep from about 30 hours to 2 hours.',
          'Built and maintained the internal Spark CEES Firebase app used by around 100 students and 4 teachers for quarterly tracking.',
        ],
        es: [
          'Dicto clases bilingües de matemáticas y física y adapto materiales y guías para distintos niveles.',
          'Automaticé reportes recurrentes y flujos en Microsoft Teams / Power Automate, reduciendo la carga mensual de cerca de 30 horas a unas 2 horas.',
          'Construí y mantengo la app interna Spark CEES en Firebase usada por cerca de 100 estudiantes y 4 docentes.',
        ],
      },
    },
    {
      dates: { en: 'Jun 2025 — Present', es: 'Jun 2025 — Actualidad' },
      role: { en: 'Bilingual Math & Physics Tutor', es: 'Tutor Bilingüe de Matemáticas y Física' },
      org: 'TutorHR.co',
      bullets: {
        en: [
          'Deliver remote tutoring in English and Spanish for students ages 10 to 17.',
          'Share clear progress updates with parents and prepare structured practice guides in LaTeX.',
        ],
        es: [
          'Imparto tutorías remotas en inglés y español para estudiantes entre 10 y 17 años.',
          'Envío reportes claros de progreso a familias y preparo guías estructuradas en LaTeX.',
        ],
      },
    },
    {
      dates: { en: 'Apr 2024 — Jan 2026', es: 'Abr 2024 — Ene 2026' },
      role: { en: 'Associate Teacher (Diagnostics & Exam Prep)', es: 'Docente Asociado (Diagnósticos y Preparación)' },
      org: 'Asesorías Académicas Milton Ochoa',
      bullets: {
        en: [
          'Taught math, physics, and statistics for standardized exam preparation (ICFES / Saber 11).',
          'Wrote diagnostic group reports highlighting strengths and learning gaps.',
        ],
        es: [
          'Dicté clases de matemáticas, física y estadística enfocadas en pruebas ICFES / Saber 11.',
          'Elaboré informes diagnósticos de fortalezas y debilidades por grupo.',
        ],
      },
    },
    {
      dates: { en: 'Jan 2022 — Jun 2024', es: 'Ene 2022 — Jun 2024' },
      role: { en: 'Research Assistant (Materials Physics Group)', es: 'Asistente de Investigación (Física de Materiales)' },
      org: 'Universidad Pedagógica y Tecnológica de Colombia (UPTC)',
      bullets: {
        en: [
          'Tested, fixed, and updated laboratory Python scripts (NumPy, Pandas, Scikit-learn) through GitHub.',
          'Compared perovskite material records in SQL databases and presented findings with Power BI and Tableau.',
          'Documented experimental models and presented results at an international basic sciences congress (Sep 2023).',
        ],
        es: [
          'Probé, corregí y actualicé scripts de laboratorio en Python (NumPy, Pandas, Scikit-learn) usando GitHub.',
          'Comparé datos de materiales en bases SQL y presenté resultados con Power BI y Tableau.',
          'Documenté modelos experimentales y presenté resultados en congreso internacional (Sep 2023).',
        ],
      },
    },
    {
      dates: { en: 'Jun 2022 — Mar 2024', es: 'Jun 2022 — Mar 2024' },
      role: { en: 'Mathematics & Physics Teacher', es: 'Docente de Matemáticas y Física' },
      org: 'CorteOrinoquia',
      bullets: {
        en: [
          'Designed applied math and physics classes for technical-program students using digital tools.',
        ],
        es: [
          'Diseñé clases aplicadas de matemáticas y física para estudiantes técnicos integrando recursos digitales.',
        ],
      },
    },
    {
      dates: { en: 'Aug 2022 — Sep 2022', es: 'Ago 2022 — Sep 2022' },
      role: { en: 'Customer Service Associate', es: 'Customer Service Associate' },
      org: 'Teleperformance',
      bullets: {
        en: [
          'Handled omnichannel inquiries with strict confidentiality, accurate CRM logging, and first-contact resolution.',
        ],
        es: [
          'Atendí consultas omnicanal cuidando información confidencial, registro en CRM y resolución en primer contacto.',
        ],
      },
    },
  ];

  const CERTS = [
    {
      issuer: 'British Council',
      title: 'Aptis For Teachers — English B2',
      date: 'Jan 2026',
      url: 'https://credentials.britishcouncil.org/d39e8324-96cb-4a6b-bd54-964a6228b713?key=7b564f3394a63772a839b9ba60604e61d1b97f78fbf76b9e83d58d55a095f093#acc.u9rQOeSB',
    },
    {
      issuer: 'Microsoft / Coursera',
      title: 'Microsoft Power BI Data Analyst Specialization',
      date: 'Jun 2024',
      url: 'https://www.coursera.org/account/accomplishments/specialization/83F7RCRQYJLZ',
    },
    {
      issuer: 'Google / Coursera',
      title: 'Google Advanced Data Analytics Specialization',
      date: 'Jun 2024',
      url: 'https://www.coursera.org/account/accomplishments/specialization/7Y7AXC88FLZD',
    },
    {
      issuer: 'Google / Coursera',
      title: 'Google Data Analytics Specialization',
      date: 'May 2024',
      url: 'https://www.coursera.org/account/accomplishments/specialization/9QF36KJAEWV9',
    },
    {
      issuer: 'IBM / Coursera',
      title: 'IBM Data Analyst Specialization',
      date: 'Jun 2024',
      url: 'https://www.coursera.org/account/accomplishments/specialization/9U3WYKCM7TWW',
    },
    {
      issuer: 'IBM / Coursera',
      title: 'IBM Data Science Specialization',
      date: 'Jun 2024',
      url: 'https://www.coursera.org/account/accomplishments/specialization/9A6H8JF6WAFF',
    },
    {
      issuer: 'IBM / Coursera',
      title: 'IBM Machine Learning Specialization',
      date: 'Jun 2024',
      url: 'https://www.coursera.org/account/accomplishments/specialization/6A2UWLKCBZUN',
    },
    {
      issuer: 'EF SET',
      title: 'English B2 Upper Intermediate Certificate',
      date: 'Verified',
      url: 'https://www.efset.org/cert/BVTDAu',
    },
  ];

  // Minimal technical SVG schematics (theme-aware via CSS variables)
  function renderProjectSvg(type) {
    const stroke = 'var(--svg-stroke)';
    const accent = 'var(--svg-accent)';
    const muted = 'var(--svg-muted)';
    const surf = 'var(--svg-surface)';
    const fill1 = 'var(--svg-fill-1)';
    const fill2 = 'var(--svg-fill-2)';
    const fill3 = 'var(--svg-fill-3)';
    const text = 'var(--svg-text)';
    const greenStroke = 'var(--svg-green-stroke)';
    const greenFill = 'var(--svg-green-fill)';
    const areaFill = 'var(--svg-area-fill)';
    const common = 'fill="none" stroke-linecap="round" stroke-linejoin="round"';
    const map = {
      etl: `<svg viewBox="0 0 280 96" ${common}>
        <rect x="14" y="18" width="52" height="18" rx="3" stroke="${muted}" fill="${surf}"/>
        <rect x="14" y="42" width="52" height="18" rx="3" stroke="${muted}" fill="${surf}"/>
        <rect x="14" y="66" width="52" height="18" rx="3" stroke="${muted}" fill="${surf}"/>
        <text x="40" y="30" text-anchor="middle" font-size="8" font-family="JetBrains Mono" fill="${text}">CSV</text>
        <text x="40" y="54" text-anchor="middle" font-size="8" font-family="JetBrains Mono" fill="${text}">PDF</text>
        <text x="40" y="78" text-anchor="middle" font-size="8" font-family="JetBrains Mono" fill="${text}">DOCX</text>
        <path d="M66 27 L104 48 M66 51 L104 48 M66 75 L104 48" stroke="${muted}" stroke-width="1.2"/>
        <rect x="104" y="30" width="72" height="36" rx="5" stroke="${stroke}" stroke-width="1.5" fill="${fill1}"/>
        <text x="140" y="46" text-anchor="middle" font-size="8.5" font-family="JetBrains Mono" fill="${stroke}">PYTHON ETL</text>
        <text x="140" y="58" text-anchor="middle" font-size="7" font-family="JetBrains Mono" fill="${text}">state log</text>
        <path d="M176 48 L206 34 M176 48 L206 62" stroke="${accent}" stroke-width="1.3"/>
        <rect x="206" y="20" width="60" height="24" rx="3" stroke="${accent}" fill="${fill2}"/>
        <rect x="206" y="52" width="60" height="24" rx="3" stroke="${stroke}" fill="${surf}"/>
        <text x="236" y="35" text-anchor="middle" font-size="7.5" font-family="JetBrains Mono" fill="${accent}">FLOW JSON</text>
        <text x="236" y="67" text-anchor="middle" font-size="7.5" font-family="JetBrains Mono" fill="${stroke}">TEAMS</text>
      </svg>`,
      audit: `<svg viewBox="0 0 280 96" ${common}>
        <ellipse cx="52" cy="30" rx="28" ry="10" stroke="${stroke}" stroke-width="1.4" fill="${fill1}"/>
        <path d="M24 30 v34 c0 6 12 10 28 10 s28-4 28-10 V30" stroke="${stroke}" stroke-width="1.4"/>
        <text x="52" y="52" text-anchor="middle" font-size="7.5" font-family="JetBrains Mono" fill="${stroke}">SQLite</text>
        <path d="M80 48 H112" stroke="${muted}" stroke-width="1.3"/>
        <rect x="112" y="22" width="68" height="52" rx="4" stroke="${stroke}" fill="${surf}"/>
        <text x="146" y="42" text-anchor="middle" font-size="8" font-family="JetBrains Mono" fill="${stroke}">SHA-256</text>
        <line x1="124" y1="50" x2="168" y2="50" stroke="${muted}" stroke-dasharray="3 2"/>
        <text x="146" y="63" text-anchor="middle" font-size="8" font-family="JetBrains Mono" fill="${accent}">dHash</text>
        <path d="M180 48 H210" stroke="${accent}" stroke-width="1.3"/>
        <rect x="210" y="28" width="56" height="40" rx="4" stroke="${accent}" fill="${fill2}"/>
        <text x="238" y="46" text-anchor="middle" font-size="7.5" font-family="JetBrains Mono" fill="${accent}">DRY-RUN</text>
        <text x="238" y="59" text-anchor="middle" font-size="7" font-family="JetBrains Mono" fill="${text}">UNDO LOG</text>
      </svg>`,
      xml: `<svg viewBox="0 0 280 96" ${common}>
        <rect x="18" y="24" width="68" height="48" rx="4" stroke="${muted}" fill="${surf}"/>
        <text x="52" y="45" text-anchor="middle" font-size="8" font-family="JetBrains Mono" fill="${text}">&lt;xml/&gt;</text>
        <text x="52" y="59" text-anchor="middle" font-size="7" font-family="JetBrains Mono" fill="${muted}">Forms</text>
        <path d="M86 48 H120" stroke="${stroke}" stroke-width="1.3"/>
        <circle cx="140" cy="48" r="20" stroke="${stroke}" fill="${fill1}" stroke-width="1.4"/>
        <text x="140" y="51" text-anchor="middle" font-size="7.5" font-family="JetBrains Mono" fill="${stroke}">CLEAN</text>
        <path d="M160 48 H194" stroke="${accent}" stroke-width="1.3"/>
        <rect x="194" y="22" width="68" height="52" rx="3" stroke="${greenStroke}" fill="${greenFill}"/>
        <path d="M194 36 H262 M194 50 H262 M194 64 H262 M218 36 V74 M242 36 V74" stroke="${greenStroke}" stroke-width="0.9"/>
        <text x="228" y="32" text-anchor="middle" font-size="7" font-family="JetBrains Mono" fill="${greenStroke}">5 SHEETS</text>
      </svg>`,
      desktop: `<svg viewBox="0 0 280 96" ${common}>
        <rect x="44" y="14" width="192" height="68" rx="6" stroke="${stroke}" stroke-width="1.4" fill="${surf}"/>
        <line x1="44" y1="28" x2="236" y2="28" stroke="${muted}" stroke-width="1"/>
        <circle cx="56" cy="21" r="2.2" fill="${accent}"/>
        <circle cx="65" cy="21" r="2.2" fill="${muted}"/>
        <circle cx="74" cy="21" r="2.2" fill="${stroke}"/>
        <rect x="58" y="36" width="76" height="36" rx="3" stroke="${stroke}" fill="${fill1}"/>
        <rect x="146" y="36" width="76" height="36" rx="3" stroke="${muted}" stroke-dasharray="4 3" fill="${fill3}"/>
        <text x="96" y="57" text-anchor="middle" font-size="7.5" font-family="JetBrains Mono" fill="${stroke}">KEEP 98%</text>
        <text x="184" y="57" text-anchor="middle" font-size="7.5" font-family="JetBrains Mono" fill="${accent}">REVIEW</text>
      </svg>`,
      firebase: `<svg viewBox="0 0 280 96" ${common}>
        <rect x="20" y="20" width="90" height="56" rx="5" stroke="${stroke}" fill="${surf}"/>
        <rect x="30" y="48" width="12" height="18" fill="${stroke}" opacity="0.7"/>
        <rect x="48" y="38" width="12" height="28" fill="${stroke}"/>
        <rect x="66" y="54" width="12" height="12" fill="${accent}"/>
        <rect x="84" y="33" width="12" height="33" fill="${stroke}" opacity="0.8"/>
        <path d="M110 48 H152" stroke="${muted}" stroke-width="1.3" stroke-dasharray="3 2"/>
        <polygon points="184,18 214,68 154,68" stroke="${accent}" stroke-width="1.4" fill="${fill2}"/>
        <text x="184" y="61" text-anchor="middle" font-size="7" font-family="JetBrains Mono" fill="${accent}">DB</text>
        <rect x="224" y="28" width="38" height="40" rx="4" stroke="${stroke}" fill="${fill1}"/>
        <text x="243" y="51" text-anchor="middle" font-size="7.5" font-family="JetBrains Mono" fill="${stroke}">100+</text>
      </svg>`,
      widgets: `<svg viewBox="0 0 280 96" ${common}>
        <circle cx="80" cy="48" r="28" stroke="${stroke}" stroke-width="1.3" fill="${fill1}"/>
        <polygon points="80,20 104,62 56,62" stroke="${accent}" stroke-width="1.3"/>
        <line x1="80" y1="20" x2="80" y2="62" stroke="${muted}" stroke-dasharray="3 2"/>
        <path d="M140 70 Q180 12 220 70 T260 28" stroke="${stroke}" stroke-width="1.6"/>
        <circle cx="180" cy="41" r="3.5" fill="${accent}"/>
        <line x1="132" y1="70" x2="262" y2="70" stroke="${muted}" stroke-width="1"/>
      </svg>`,
      grid8: `<svg viewBox="0 0 280 96" ${common}>
        <g transform="translate(96,10)">
          <rect x="0" y="0" width="76" height="76" rx="4" stroke="${stroke}" stroke-width="1.3" fill="${surf}"/>
          ${[0,1,2,3].map(r => [0,1,2,3].map(c => {
            const on = (r === 1 && c < 3) || (r === 2 && c === 1) || (r === 0 && c === 3) || (r === 3 && c > 1);
            return `<rect x="${4+c*17.5}" y="${4+r*17.5}" width="15" height="15" rx="2" fill="${on ? (r === 1 ? accent : stroke) : fill3}" opacity="${on ? 0.85 : 0.7}"/>`;
          }).join('')).join('')}
        </g>
        <text x="52" y="51" text-anchor="middle" font-size="8" font-family="JetBrains Mono" fill="${text}">8 × 8</text>
        <text x="224" y="51" text-anchor="middle" font-size="8" font-family="JetBrains Mono" fill="${stroke}">KOTLIN</text>
      </svg>`,
      stream: `<svg viewBox="0 0 280 96" ${common}>
        <rect x="18" y="24" width="60" height="48" rx="4" stroke="${stroke}" fill="${fill1}"/>
        <text x="48" y="45" text-anchor="middle" font-size="7.5" font-family="JetBrains Mono" fill="${stroke}">DOM</text>
        <text x="48" y="57" text-anchor="middle" font-size="7" font-family="JetBrains Mono" fill="${text}">HLS/DASH</text>
        <path d="M78 36 H118 M78 60 H118" stroke="${muted}" stroke-width="1.2"/>
        <rect x="118" y="18" width="64" height="60" rx="4" stroke="${accent}" fill="${fill2}"/>
        <text x="150" y="45" text-anchor="middle" font-size="7.5" font-family="JetBrains Mono" fill="${accent}">MV3</text>
        <text x="150" y="58" text-anchor="middle" font-size="7" font-family="JetBrains Mono" fill="${text}">Worker</text>
        <path d="M182 48 H208" stroke="${stroke}" stroke-width="1.3"/>
        <rect x="208" y="28" width="54" height="40" rx="4" stroke="${stroke}" fill="${surf}"/>
        <text x="235" y="51" text-anchor="middle" font-size="8" font-family="JetBrains Mono" fill="${stroke}">.ZIP</text>
      </svg>`,
      mesh3d: `<svg viewBox="0 0 280 96" ${common}>
        <g transform="translate(88,16)">
          <polygon points="52,4 100,26 52,48 4,26" stroke="${stroke}" stroke-width="1.3" fill="${fill1}"/>
          <polygon points="4,26 52,48 52,66 4,44" stroke="${stroke}" stroke-width="1.2" fill="${surf}"/>
          <polygon points="100,26 52,48 52,66 100,44" stroke="${accent}" stroke-width="1.2" fill="${fill2}"/>
          <circle cx="52" cy="18" r="5" fill="${accent}" opacity="0.8"/>
          <line x1="28" y1="15" x2="76" y2="37" stroke="${muted}" stroke-width="0.9"/>
        </g>
        <text x="44" y="51" text-anchor="middle" font-size="7.5" font-family="JetBrains Mono" fill="${text}">BPY</text>
        <text x="236" y="51" text-anchor="middle" font-size="7.5" font-family="JetBrains Mono" fill="${stroke}">UNITY</text>
      </svg>`,
      bi: `<svg viewBox="0 0 280 96" ${common}>
        <rect x="30" y="14" width="220" height="68" rx="5" stroke="${stroke}" fill="${surf}"/>
        <rect x="44" y="26" width="58" height="18" rx="2" fill="${fill1}" stroke="${stroke}" stroke-width="0.8"/>
        <rect x="111" y="26" width="58" height="18" rx="2" fill="${fill2}" stroke="${accent}" stroke-width="0.8"/>
        <rect x="178" y="26" width="58" height="18" rx="2" fill="${fill3}" stroke="${muted}" stroke-width="0.8"/>
        <path d="M46 72 L80 60 L118 66 L154 54 L192 61 L234 48" stroke="${stroke}" stroke-width="1.6"/>
        <circle cx="154" cy="54" r="3" fill="${accent}"/>
      </svg>`,
      bars: `<svg viewBox="0 0 280 96" ${common}>
        <line x1="48" y1="74" x2="232" y2="74" stroke="${muted}" stroke-width="1.2"/>
        <rect x="64" y="42" width="22" height="32" fill="${stroke}" opacity="0.55"/>
        <rect x="98" y="24" width="22" height="50" fill="${stroke}"/>
        <rect x="132" y="34" width="22" height="40" fill="${accent}"/>
        <rect x="166" y="18" width="22" height="56" fill="${stroke}" opacity="0.85"/>
        <rect x="200" y="48" width="22" height="26" fill="${muted}" opacity="0.6"/>
      </svg>`,
      curve: `<svg viewBox="0 0 280 96" ${common}>
        <line x1="44" y1="74" x2="236" y2="74" stroke="${muted}" stroke-width="1"/>
        <line x1="44" y1="18" x2="44" y2="74" stroke="${muted}" stroke-width="1"/>
        <path d="M48 70 C 110 70, 128 22, 232 22" stroke="${stroke}" stroke-width="2"/>
        <line x1="138" y1="18" x2="138" y2="74" stroke="${accent}" stroke-dasharray="4 3"/>
        <circle cx="138" cy="46" r="4" fill="${accent}"/>
      </svg>`,
      scatter: `<svg viewBox="0 0 280 96" ${common}>
        <line x1="44" y1="76" x2="236" y2="76" stroke="${muted}" stroke-width="1"/>
        <line x1="44" y1="16" x2="44" y2="76" stroke="${muted}" stroke-width="1"/>
        <line x1="54" y1="68" x2="226" y2="24" stroke="${accent}" stroke-width="1.3" stroke-dasharray="4 3"/>
        ${[[68,62],[84,54],[96,60],[112,48],[128,44],[144,39],[158,46],[172,34],[188,30],[206,28],[118,58],[162,28]].map(([x,y],i) => `<circle cx="${x}" cy="${y}" r="3.4" fill="${i%3===0 ? accent : stroke}" opacity="0.85"/>`).join('')}
      </svg>`,
      line: `<svg viewBox="0 0 280 96" ${common}>
        <line x1="44" y1="74" x2="236" y2="74" stroke="${muted}" stroke-width="1"/>
        <path d="M48 64 L78 52 L106 58 L136 32 L166 42 L198 22 L230 30" stroke="${stroke}" stroke-width="1.8"/>
        <path d="M48 64 L78 52 L106 58 L136 32 L166 42 L198 22 L230 30 L230 74 L48 74 Z" fill="${areaFill}" stroke="none"/>
        <circle cx="136" cy="32" r="3.5" fill="${accent}"/>
        <circle cx="198" cy="22" r="3.5" fill="${accent}"/>
      </svg>`,
    };
    return map[type] || map.bars;
  }

  // State
  let lang = localStorage.getItem('egm_lang') === 'es' ? 'es' : 'en';
  let activeFilter = 'all';
  let searchQuery = '';

  const gridEl = document.getElementById('projects-grid');
  const countEl = document.getElementById('projects-count');
  const emptyEl = document.getElementById('empty-state');
  const searchInput = document.getElementById('project-search');
  const modal = document.getElementById('project-modal');
  const toastEl = document.getElementById('toast');

  function t(key) {
    return (I18N[lang] && I18N[lang][key]) || I18N.en[key] || key;
  }

  function applyI18n() {
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const k = el.getAttribute('data-i18n');
      el.textContent = t(k);
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      el.setAttribute('placeholder', t(el.getAttribute('data-i18n-placeholder')));
    });
    document.querySelectorAll('.lang-btn').forEach((btn) => {
      const active = btn.dataset.lang === lang;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });
    renderProjects();
    renderExperience();
    renderCerts();
  }

  function tagClassForCat(cat) {
    if (cat === 'data') return 'tag tag-data';
    if (cat === 'edtech') return 'tag tag-edtech';
    if (cat === 'extensions') return 'tag tag-extensions';
    return 'tag';
  }

  function renderProjects() {
    const q = searchQuery.trim().toLowerCase();
    const filtered = PROJECTS.filter((p) => {
      if (activeFilter !== 'all' && p.cat !== activeFilter) return false;
      if (!q) return true;
      const hay = [p.title.en, p.title.es, p.summary.en, p.summary.es, ...p.stack].join(' ').toLowerCase();
      return hay.includes(q);
    });

    countEl.textContent =
      filtered.length === 1
        ? t('projects.countSingular')
        : t('projects.countPlural').replace('{n}', String(filtered.length));

    emptyEl.hidden = filtered.length > 0;

    gridEl.innerHTML = filtered
      .map((p) => {
        const catLabel = CATEGORY_LABELS[lang][p.cat];
        const primaryLink = p.links && p.links[0];
        const rightAction = primaryLink
          ? `<a class="card-link" href="${primaryLink.url}" target="_blank" rel="noopener noreferrer">${primaryLink.label || t(primaryLink.labelKey)} ↗</a>`
          : `<span class="private-badge">${t('projects.private')}</span>`;
        return `
          <article class="project-card">
            <div class="card-diagram">${renderProjectSvg(p.svg)}</div>
            <div class="card-body">
              <div class="card-top">
                <span class="${tagClassForCat(p.cat)}">${catLabel}</span>
                <span class="mono-label">${p.year}</span>
              </div>
              <h3 class="card-title">${p.title[lang]}</h3>
              <p class="card-desc">${p.summary[lang]}</p>
              <div class="tag-list">${p.stack.slice(0, 4).map((s) => `<span>${s}</span>`).join('')}</div>
              <div class="card-actions">
                <button type="button" class="card-detail-btn" data-id="${p.id}">${t('projects.details')}</button>
                ${rightAction}
              </div>
            </div>
          </article>`;
      })
      .join('');

    gridEl.querySelectorAll('.card-detail-btn').forEach((btn) => {
      btn.addEventListener('click', () => openModal(btn.dataset.id));
    });
  }

  function openModal(id) {
    const p = PROJECTS.find((item) => item.id === id);
    if (!p) return;
    document.getElementById('modal-diagram').innerHTML = renderProjectSvg(p.svg);
    const catEl = document.getElementById('modal-category');
    catEl.className = tagClassForCat(p.cat);
    catEl.textContent = CATEGORY_LABELS[lang][p.cat];
    document.getElementById('modal-year').textContent = p.year;
    document.getElementById('modal-title').textContent = p.title[lang];
    document.getElementById('modal-summary').textContent = p.summary[lang];
    document.getElementById('modal-problem').textContent = p.problem[lang];
    document.getElementById('modal-outcome').textContent = p.outcome[lang];
    document.getElementById('modal-stack').innerHTML = p.stack.map((s) => `<span>${s}</span>`).join('');
    const linksEl = document.getElementById('modal-links');
    if (p.links && p.links.length) {
      linksEl.innerHTML = p.links
        .map(
          (lnk) =>
            `<a class="btn btn-primary" href="${lnk.url}" target="_blank" rel="noopener noreferrer">${lnk.label ? `${lnk.label} ↗` : t('modal.openLink')}</a>`
        )
        .join('');
    } else {
      linksEl.innerHTML = `<span class="mono-label">${t('modal.privateNote')}</span>`;
    }
    if (typeof modal.showModal === 'function') modal.showModal();
  }

  function renderExperience() {
    const el = document.getElementById('experience-timeline');
    el.innerHTML = EXPERIENCE.map((item, idx) => {
      const isOpen = idx === 0;
      return `
        <div class="timeline-item ${isOpen ? 'is-open' : ''}">
          <button type="button" class="timeline-trigger" aria-expanded="${isOpen}">
            <span class="timeline-dates">${item.dates[lang]}</span>
            <span>
              <span class="timeline-role">${item.role[lang]}</span>
              <span class="timeline-org">${item.org}</span>
            </span>
            <span class="timeline-icon" aria-hidden="true">${isOpen ? '−' : '+'}</span>
          </button>
          <div class="timeline-panel" ${isOpen ? '' : 'hidden'}>
            <ul>${item.bullets[lang].map((b) => `<li>${b}</li>`).join('')}</ul>
          </div>
        </div>`;
    }).join('');

    el.querySelectorAll('.timeline-trigger').forEach((btn) => {
      btn.addEventListener('click', () => {
        const parent = btn.closest('.timeline-item');
        const panel = parent.querySelector('.timeline-panel');
        const icon = btn.querySelector('.timeline-icon');
        const open = !parent.classList.contains('is-open');
        parent.classList.toggle('is-open', open);
        btn.setAttribute('aria-expanded', String(open));
        panel.hidden = !open;
        icon.textContent = open ? '−' : '+';
      });
    });
  }

  function renderCerts() {
    const el = document.getElementById('certs-grid');
    el.innerHTML = CERTS.map(
      (c) => `
      <a class="cert-card" href="${c.url}" target="_blank" rel="noopener noreferrer">
        <div>
          <span class="cert-issuer">${c.issuer}</span>
          <h3 class="cert-title">${c.title}</h3>
        </div>
        <div class="cert-foot">
          <span>${c.date}</span>
          <span>${t('cert.verify')}</span>
        </div>
      </a>`
    ).join('');
  }

  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.hidden = false;
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => {
      toastEl.hidden = true;
    }, 2600);
  }

  // Events
  document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      lang = btn.dataset.lang;
      localStorage.setItem('egm_lang', lang);
      applyI18n();
    });
  });

  document.querySelectorAll('.filter-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeFilter = btn.dataset.filter;
      document.querySelectorAll('.filter-btn').forEach((b) => {
        const act = b === btn;
        b.classList.toggle('is-active', act);
        b.setAttribute('aria-selected', String(act));
      });
      renderProjects();
    });
  });

  searchInput.addEventListener('input', (e) => {
    searchQuery = e.target.value;
    renderProjects();
  });

  document.getElementById('modal-close').addEventListener('click', () => modal.close());
  modal.addEventListener('click', (e) => {
    if (e.target === modal) modal.close();
  });

  document.getElementById('copy-email-btn').addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      showToast(t('toast.copied'));
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  });

  const menuToggle = document.getElementById('menu-toggle');
  const mobileNav = document.getElementById('mobile-nav');
  menuToggle.addEventListener('click', () => {
    const open = !mobileNav.classList.contains('is-open');
    mobileNav.classList.toggle('is-open', open);
    mobileNav.hidden = !open;
    menuToggle.setAttribute('aria-expanded', String(open));
  });
  mobileNav.querySelectorAll('a').forEach((a) => {
    a.addEventListener('click', () => {
      mobileNav.classList.remove('is-open');
      mobileNav.hidden = true;
      menuToggle.setAttribute('aria-expanded', 'false');
    });
  });

  // Scroll progress bar
  const progressBar = document.getElementById('scroll-progress');
  window.addEventListener(
    'scroll',
    () => {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      progressBar.style.width = h > 0 ? `${Math.min(100, (window.scrollY / h) * 100)}%` : '0%';
    },
    { passive: true }
  );

  // Subtle IntersectionObserver reveal
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08 }
  );
  document.querySelectorAll('.reveal').forEach((el) => io.observe(el));

  // Real-time 60fps physics dipole / magnetic vector field canvas (2A)
  function initFieldCanvas() {
    const canvas = document.getElementById('field-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let w = 0;
    let h = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    const pointer = { x: -9999, y: -9999, active: false };
    let scrollY = window.scrollY;

    function resize() {
      w = window.innerWidth;
      h = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function fieldAt(x, y, t) {
      const poles = [
        { x: w * 0.24 + Math.sin(t * 0.22) * 38, y: h * 0.32 + Math.cos(t * 0.18) * 28 - scrollY * 0.04, q: 1 },
        { x: w * 0.78 + Math.cos(t * 0.19) * 44, y: h * 0.64 + Math.sin(t * 0.24) * 32 - scrollY * 0.03, q: -1 },
      ];
      if (pointer.active) {
        poles.push({ x: pointer.x, y: pointer.y, q: 1.15 });
      }
      let vx = 0;
      let vy = 0;
      for (const p of poles) {
        const dx = x - p.x;
        const dy = y - p.y;
        const dist2 = dx * dx + dy * dy + 2400;
        const inv = (p.q * 1600) / Math.pow(dist2, 1.15);
        vx += dx * inv;
        vy += dy * inv;
      }
      // gentle uniform drift
      vx += 0.35 * Math.cos(t * 0.14);
      vy += 0.18 * Math.sin(t * 0.11);
      const mag = Math.hypot(vx, vy) || 1;
      return { ux: vx / mag, uy: vy / mag, mag };
    }

    function draw(now) {
      const t = now * 0.001;
      ctx.clearRect(0, 0, w, h);
      const isLight = document.documentElement.getAttribute('data-theme') === 'light';
      const spacing = w < 700 ? 92 : 106;
      const len = w < 700 ? 28 : 34;
      const headLen = w < 700 ? 7.5 : 9;
      const headAngle = Math.PI / 6;

      ctx.lineWidth = 1.35;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';

      for (let y = spacing * 0.5; y < h; y += spacing) {
        for (let x = spacing * 0.5; x < w; x += spacing) {
          const { ux, uy } = fieldAt(x, y, t);
          const nearCursor = pointer.active ? Math.max(0, 1 - Math.hypot(x - pointer.x, y - pointer.y) / 280) : 0;

          if (isLight) {
            const alpha = 0.14 + nearCursor * 0.28;
            ctx.strokeStyle = nearCursor > 0.35
              ? `rgba(184, 80, 42, ${alpha.toFixed(3)})`
              : `rgba(30, 78, 121, ${alpha.toFixed(3)})`;
          } else {
            const alpha = 0.16 + nearCursor * 0.42;
            ctx.strokeStyle = `rgba(255, 255, 255, ${alpha.toFixed(3)})`;
          }

          const sx = x - ux * len * 0.45;
          const sy = y - uy * len * 0.45;
          const tx = x + ux * len * 0.55;
          const ty = y + uy * len * 0.55;
          const ang = Math.atan2(uy, ux);

          ctx.beginPath();
          ctx.moveTo(sx, sy);
          ctx.lineTo(tx, ty);
          ctx.moveTo(tx - Math.cos(ang - headAngle) * headLen, ty - Math.sin(ang - headAngle) * headLen);
          ctx.lineTo(tx, ty);
          ctx.lineTo(tx - Math.cos(ang + headAngle) * headLen, ty - Math.sin(ang + headAngle) * headLen);
          ctx.stroke();
        }
      }

      if (!reduced) {
        requestAnimationFrame(draw);
      }
    }

    resize();
    window.addEventListener('resize', resize);
    window.addEventListener(
      'mousemove',
      (e) => {
        pointer.x = e.clientX;
        pointer.y = e.clientY;
        pointer.active = true;
      },
      { passive: true }
    );
    window.addEventListener('mouseleave', () => {
      pointer.active = false;
    });
    window.addEventListener(
      'scroll',
      () => {
        scrollY = window.scrollY;
      },
      { passive: true }
    );

    requestAnimationFrame(draw);
    return () => {
      if (reduced) requestAnimationFrame(draw);
    };
  }

  let redrawCanvas = () => {};
  let theme = 'dark';
  try {
    theme = localStorage.getItem('egm_theme') === 'light' ? 'light' : 'dark';
  } catch {}
  const themeToggle = document.getElementById('theme-toggle');

  function applyTheme() {
    document.documentElement.setAttribute('data-theme', theme);
    if (themeToggle) {
      const isDark = theme === 'dark';
      const label = isDark ? 'Switch to light mode' : 'Switch to dark mode';
      themeToggle.setAttribute('aria-label', label);
      themeToggle.setAttribute('title', label);
      themeToggle.setAttribute('aria-pressed', String(isDark));
    }
    redrawCanvas();
  }

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      theme = theme === 'dark' ? 'light' : 'dark';
      try {
        localStorage.setItem('egm_theme', theme);
      } catch {}
      applyTheme();
    });
  }

  document.getElementById('year').textContent = String(new Date().getFullYear());
  applyI18n();
  redrawCanvas = initFieldCanvas() || (() => {});
  applyTheme();
})();
