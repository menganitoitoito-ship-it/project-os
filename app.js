const STORE_KEY = "project-os-v1";

const seedData = {
  "projects": [
    {
      "id": "p-project-os",
      "name": "Project OS",
      "status": "Activo",
      "progress": 40,
      "priority": "Alta",
      "client": "Organizacion personal",
      "link": "",
      "description": "Sistema operativo personal: gestiona todos los proyectos, bugs, tareas y decisiones desde un solo punto.",
      "next": "Mantener actualizado el inventario y crear ritual semanal de revision.",
      "folder": "."
    },
    {
      "id": "p-trading-hub-pro",
      "name": "Trading Hub Pro",
      "status": "Activo",
      "progress": 72,
      "priority": "Alta",
      "client": "Trading / finanzas",
      "link": "",
      "folder": "Trading_Hub_Pro_Projects",
      "description": "Plataforma de trading con agentes, bots y análisis de mercado. La carpeta local disponible contiene respaldos y comandos asociados.",
      "next": "Localizar la carpeta fuente principal y comparar su versión con la app instalada."
    },
    {
      "id": "p-fiscalflow",
      "name": "FiscalFlow Tax Suite",
      "status": "Activo",
      "progress": 78,
      "priority": "Alta",
      "client": "Finanzas / fiscalidad",
      "link": "",
      "description": "Suite fiscal con servidor local, datos SQLite y documentacion AEAT.",
      "next": "Revisar integridad de datos, preparar checklist de lanzamiento y ordenar backups.",
      "folder": "fiscalflow-tax-suite"
    },
    {
      "id": "p-crypto-tax",
      "name": "Crypto-Tax",
      "status": "Activo",
      "progress": 50,
      "priority": "Alta",
      "client": "Crypto / fiscalidad",
      "link": "",
      "description": "Herramienta para calculo y declaracion de impuestos sobre criptomonedas.",
      "next": "Revisar compatibilidad con DECLARACION RENTA 2025 y exportar informe.",
      "folder": "Crypto-Tax"
    },
    {
      "id": "p-renta-2025",
      "name": "Declaración Renta 2025",
      "status": "Activo",
      "progress": 60,
      "priority": "Alta",
      "client": "Fiscalidad personal",
      "link": "",
      "description": "Carpeta de documentacion y calculos para la declaracion de la renta del ejercicio 2025.",
      "next": "Cerrar calculos pendientes y preparar documentos para presentacion.",
      "folder": "DECLARACIÓN RENTA 2025"
    },
    {
      "id": "p-nocturnal",
      "name": "The Nocturnal (Music Pro)",
      "status": "Activo",
      "progress": 85,
      "priority": "Media",
      "client": "Personal / Audio",
      "link": "https://menganitoitoito-ship-it.github.io/Music-Pro/",
      "description": "Reproductor de música avanzado con modo fiesta, ecualizador y soporte PWA.",
      "next": "Revisar el flujo de instalación y la experiencia móvil de la versión publicada.",
      "folder": "Music Pro",
      "githubLink": "https://github.com/menganitoitoito-ship-it/Music-Pro"
    },
    {
      "id": "p-ingresos-extra",
      "name": "Ingresos Extra",
      "status": "Activo",
      "progress": 95,
      "priority": "Alta",
      "client": "Finanzas",
      "link": "",
      "description": "Dashboard para control de ingresos adicionales y sincronización con Trading Hub. Incluye base de datos en la nube (Firestore) para ingresos manuales y gráficos detallados.",
      "next": "Añadir más fuentes de ingresos.",
      "folder": "Ingresos Extra",
      "githubLink": "https://github.com/menganitoitoito-ship-it/Ingresos-extras"
    },
    {
      "id": "p-comandos",
      "name": "comandos",
      "status": "Prototipo",
      "progress": 0,
      "priority": "Baja",
      "client": "Utilidades",
      "link": "",
      "description": "Carpeta adicional de comandos.",
      "next": "Unificar con Comandos-terminal.",
      "folder": "comandos"
    },
    {
      "id": "p-oracle",
      "name": "Oracle Free Tier ARM",
      "status": "Activo",
      "progress": 15,
      "priority": "Alta",
      "client": "Infraestructura",
      "link": "",
      "description": "Scripts de aprovisionamiento automático de servidor ARM gratuito en Oracle Cloud. Incluye launcher multi-región con launchd.",
      "next": "Conseguir capacidad ARM en alguna región de Oracle.",
      "folder": "ORACLE"
    },
    {
      "id": "p-compliance",
      "name": "Compliance",
      "status": "Prototipo",
      "progress": 0,
      "priority": "Media",
      "client": "Regulatorio",
      "link": "",
      "description": "Proyecto de cumplimiento normativo.",
      "next": "Revisar contenido y definir alcance.",
      "folder": "Compliance"
    },
    {
      "id": "p-ingresos-horizon",
      "name": "Ingresos Extra - Horizon",
      "status": "Prototipo",
      "progress": 0,
      "priority": "Media",
      "client": "Finanzas",
      "link": "",
      "description": "Nueva visión o expansión del proyecto Ingresos Extra.",
      "next": "Definir diferenciación con Ingresos Extra principal.",
      "folder": "Ingresos Extra - Horizon"
    },
    {
      "id": "p-training",
      "name": "Training",
      "status": "Prototipo",
      "progress": 0,
      "priority": "Media",
      "client": "Salud",
      "link": "",
      "description": "App o plan de entrenamiento físico.",
      "next": "Aclarar relación con Entrenamiento.",
      "folder": "Training"
    },
    {
      "id": "p-davin-v4",
      "name": "DaViN IA Studio Pro v4",
      "status": "En pausa",
      "progress": 0,
      "priority": "Baja",
      "client": "IA creativa",
      "link": "",
      "description": "Ficha de una versión v4 que no aparece en las carpetas disponibles.",
      "next": "Localizar la versión v4 o archivar esta ficha.",
      "folder": ""
    },
    {
      "id": "p-davin-v3",
      "name": "DaViN IA Studio Pro v3",
      "status": "En pausa",
      "progress": 55,
      "priority": "Media",
      "client": "IA creativa",
      "link": "",
      "description": "Ficha histórica de DaViN v3; la carpeta local no está disponible.",
      "next": "Localizar la versión o mantenerla como referencia histórica.",
      "folder": ""
    },
    {
      "id": "p-davin-pro",
      "name": "DaViN IA Studio Pro",
      "status": "En pausa",
      "progress": 42,
      "priority": "Baja",
      "client": "IA creativa",
      "link": "",
      "description": "Iteracion Pro previa. Auditar antes de archivar.",
      "next": "Marcar funcionalidades rescatables y eliminar duplicados.",
      "folder": "DaViN-IA-studio-pro"
    },
    {
      "id": "p-davin-base",
      "name": "DaViN IA Studio",
      "status": "En pausa",
      "progress": 38,
      "priority": "Baja",
      "client": "IA creativa",
      "link": "",
      "description": "Ficha histórica de DaViN IA Studio; la carpeta local no está disponible.",
      "next": "Localizar la versión o mantenerla como referencia histórica.",
      "folder": ""
    },
    {
      "id": "p-davin-premium",
      "name": "DaViN IA Premium",
      "status": "En pausa",
      "progress": 48,
      "priority": "Baja",
      "client": "IA premium",
      "link": "",
      "description": "Ficha histórica de DaViN IA Premium; la carpeta local no está disponible.",
      "next": "Localizar la versión o mantenerla como referencia histórica.",
      "folder": ""
    },
    {
      "id": "p-nexus-pwa",
      "name": "Nexus v38 PWA",
      "status": "Activo",
      "progress": 60,
      "priority": "Alta",
      "client": "Sistema personal",
      "link": "",
      "description": "PWA del sistema Nexus en su version 38. Hub central personal.",
      "next": "Verificar service worker, auditar rendimiento y preparar actualizacion.",
      "folder": "nexus-v38-pwa"
    },
    {
      "id": "p-nexus-system",
      "name": "Nexus System Actualizado",
      "status": "Activo",
      "progress": 55,
      "priority": "Alta",
      "client": "Sistema personal",
      "link": "",
      "folder": "Nexus system actualizado",
      "description": "Version actualizada del sistema Nexus como plataforma central de productividad.",
      "next": "Sincronizar con Nexus v38 PWA y decidir cual es la version maestra."
    },
    {
      "id": "p-nexus-docs",
      "name": "Nexus Webs Documental",
      "status": "En pausa",
      "progress": 35,
      "priority": "Media",
      "client": "Documentacion",
      "link": "",
      "description": "Capa documental del sistema Nexus para gestionar webs y recursos.",
      "next": "Integrar con Link Organizer y definir estructura de contenidos.",
      "folder": "Nexus Webs documental"
    },
    {
      "id": "p-nexus-docs2",
      "name": "NEXUS",
      "status": "En pausa",
      "progress": 40,
      "priority": "Media",
      "client": "Sistema personal",
      "link": "",
      "description": "Repositorio principal del sistema Nexus en Documents.",
      "next": "Aclarar relacion con Nexus v38 y versiones del Desktop.",
      "folder": "NEXUS"
    },
    {
      "id": "p-agentes-bots",
      "name": "Agentes y Bots Pro",
      "status": "Activo",
      "progress": 50,
      "priority": "Alta",
      "client": "IA / automatizacion",
      "link": "",
      "description": "Sistema de agentes inteligentes y bots para automatizacion de tareas.",
      "next": "Definir arquitectura de comunicacion entre agentes y testear flujos.",
      "folder": "Agentes y Bots Pro",
      "netlifyLink": "https://agentesybotspro.netlify.app/"
    },
    {
      "id": "p-multi-agente",
      "name": "Multi Agente",
      "status": "Prototipo",
      "progress": 30,
      "priority": "Media",
      "client": "IA multi-agente",
      "link": "",
      "description": "Experimento de sistema multi-agente para tareas complejas.",
      "next": "Comparar con 'Multi Agentes' y fusionar en una sola implementacion.",
      "folder": "Multi Agente",
      "netlifyLink": "https://multiagente.netlify.app/"
    },
    {
      "id": "p-multi-agentes",
      "name": "Multi Agentes",
      "status": "Prototipo",
      "progress": 30,
      "priority": "Media",
      "client": "IA multi-agente",
      "link": "",
      "description": "Segunda iteracion del sistema multi-agente.",
      "next": "Comparar con 'Multi Agente' y elegir version canonica.",
      "folder": "Multi Agentes",
      "netlifyLink": "https://multiagentes.netlify.app/"
    },
    {
      "id": "p-bot-simulator",
      "name": "Bot Simulator",
      "status": "Prototipo",
      "progress": 25,
      "priority": "Baja",
      "client": "Testing / bots",
      "link": "",
      "description": "Simulador de bots para pruebas de logica y flujos automatizados.",
      "next": "Definir casos de uso y conectar con Agentes y Bots Pro.",
      "folder": "Bot-Simulator"
    },
    {
      "id": "p-combot",
      "name": "Combot",
      "status": "Prototipo",
      "progress": 20,
      "priority": "Baja",
      "client": "Bots / comunicacion",
      "link": "",
      "description": "Bot de comunicacion para automatizar mensajes y notificaciones.",
      "next": "Evaluar si integrar con el bot de WhatsApp de Trading Hub Pro.",
      "folder": "Combot"
    },
    {
      "id": "p-automatizacion-web",
      "name": "Automatizacion Web",
      "status": "En pausa",
      "progress": 35,
      "priority": "Media",
      "client": "Automatizacion",
      "link": "",
      "description": "Suite de herramientas para automatizacion de tareas web.",
      "next": "Evaluar si usar n8n como backend de orquestacion.",
      "folder": "Automatización web"
    },
    {
      "id": "p-n8n",
      "name": "n8n Automation",
      "status": "Activo",
      "progress": 45,
      "priority": "Alta",
      "client": "Automatizacion / flujos",
      "link": "",
      "folder": "n8n_Automation",
      "description": "Flujos de automatizacion con n8n como orquestador central.",
      "next": "Documentar flujos activos y conectar con agentes y bots."
    },
    {
      "id": "p-user-proxy",
      "name": "UserProxy",
      "status": "Prototipo",
      "progress": 20,
      "priority": "Media",
      "client": "IA / proxy",
      "link": "",
      "description": "Sistema proxy de usuario para delegar tareas a agentes IA.",
      "next": "Definir protocolo de comunicacion y casos de uso prioritarios.",
      "folder": "UserProxy"
    },
    {
      "id": "p-link-organizer",
      "name": "Link Organizer Refresh",
      "status": "Activo",
      "progress": 70,
      "priority": "Media",
      "client": "Productividad",
      "link": "",
      "description": "Organizador de enlaces, posible modulo de documentacion del sistema personal.",
      "next": "Conectar con Project OS como modulo de fuentes y recursos.",
      "folder": "link-organizer-refresh 3"
    },
    {
      "id": "p-documemory",
      "name": "DocuMemory",
      "status": "Prototipo",
      "progress": 58,
      "priority": "Alta",
      "client": "Documentos / memoria",
      "link": "https://menganitoitoito-ship-it.github.io/Documemory/",
      "description": "Herramienta HTML para memoria documental con version strict y fixed.",
      "next": "Elegir version canonica entre fixed y strict-v2.",
      "folder": "Documemory",
      "githubLink": "https://github.com/menganitoitoito-ship-it/Documemory"
    },
    {
      "id": "p-flow",
      "name": "Flow",
      "status": "Prototipo",
      "progress": 30,
      "priority": "Media",
      "client": "Productividad / foco",
      "link": "https://menganitoitoito-ship-it.github.io/flow/",
      "description": "App de gestion de flujo y foco personal.",
      "next": "Definir diferenciacion frente a Project OS y otros gestores.",
      "folder": "Flow",
      "githubLink": "https://github.com/menganitoitoito-ship-it/flow"
    },
    {
      "id": "p-fix-total",
      "name": "Fix Total",
      "status": "En pausa",
      "progress": 20,
      "priority": "Baja",
      "client": "Mantenimiento",
      "link": "",
      "description": "Herramienta para registro y seguimiento de correcciones tecnicas.",
      "next": "Evaluar si integrar en la seccion de bugs de Project OS.",
      "folder": "Fix Total"
    },
    {
      "id": "p-comandos-terminal",
      "name": "Comandos Terminal",
      "status": "En pausa",
      "progress": 40,
      "priority": "Baja",
      "client": "Productividad / CLI",
      "link": "",
      "description": "Coleccion de comandos y scripts de terminal reutilizables.",
      "next": "Organizar por categoria y documentar cada comando clave.",
      "folder": "Comandos-terminal"
    },
    {
      "id": "p-comando-thp",
      "name": "Comando THP",
      "status": "Activo",
      "progress": 45,
      "priority": "Media",
      "client": "Trading Hub Pro",
      "link": "",
      "description": "Sistema de comandos ampliable para Trading Hub Pro.",
      "next": "Ampliar repertorio de comandos y conectar con agentes de THP.",
      "folder": "Comando THP( ampliable)"
    },
    {
      "id": "p-proyecto-pro",
      "name": "Proyecto Pro Multiherramientas",
      "status": "Prototipo",
      "progress": 30,
      "priority": "Media",
      "client": "Herramientas",
      "link": "",
      "description": "Suite de multiples herramientas integradas en un unico proyecto.",
      "next": "Definir arquitectura modular y priorizar herramientas a desarrollar.",
      "folder": "Proyecto Pro multiherramientas"
    },
    {
      "id": "p-webhub-proto",
      "name": "Prototipos WebHub Pro",
      "status": "En pausa",
      "progress": 25,
      "priority": "Baja",
      "client": "Prototipos web",
      "link": "",
      "description": "Banco de prototipos para WebHub Pro.",
      "next": "Evaluar cuales prototipos merecen continuar y archivar el resto.",
      "folder": "Prototipos WebHub Pro"
    },
    {
      "id": "p-wbhub-total",
      "name": "WbHub Total",
      "status": "En pausa",
      "progress": 30,
      "priority": "Media",
      "client": "WebHub",
      "link": "",
      "description": "Version completa del WebHub con todas las herramientas integradas.",
      "next": "Definir relacion con Prototipos WebHub Pro y Nexus.",
      "folder": "WbHub Total"
    },
    {
      "id": "p-thp-projects",
      "name": "Trading Hub Pro Projects",
      "status": "Activo",
      "progress": 50,
      "priority": "Alta",
      "client": "Trading Hub Pro",
      "link": "",
      "description": "Subproyectos y experimentos asociados a Trading Hub Pro.",
      "next": "Catalogar subproyectos activos y archivar los obsoletos.",
      "folder": "Trading_Hub_Pro_Projects"
    },
    {
      "id": "p-nutritrack",
      "name": "NutriTrack Pro",
      "status": "Activo",
      "progress": 64,
      "priority": "Media",
      "client": "Salud / nutricion",
      "link": "https://menganitoitoito-ship-it.github.io/nutritrackpro/",
      "description": "App de seguimiento nutricional con PWA y estilos propios.",
      "next": "Anadir panel de objetivos semanales y revisar experiencia movil.",
      "folder": "nutritrack-pro",
      "githubLink": "https://github.com/menganitoitoito-ship-it/nutritrackpro",
      "netlifyLink": "https://nutritrackpropaco.netlify.app/"
    },
    {
      "id": "p-batchcooking",
      "name": "Batchcooking Firebase",
      "status": "Prototipo",
      "progress": 35,
      "priority": "Media",
      "client": "Cocina / nutricion",
      "link": "https://menganitoitoito-ship-it.github.io/batchcookingleo/",
      "description": "App de planificacion de batch cooking con backend Firebase.",
      "next": "Conectar con NutriTrack Pro o decidir si son productos separados.",
      "folder": "Batchcooking_firebase",
      "githubLink": "https://github.com/menganitoitoito-ship-it/batchcookingleo",
      "netlifyLink": "https://batchcookingleo.netlify.app/"
    },
    {
      "id": "p-chefsense",
      "name": "ChefSense Final",
      "status": "Lanzado",
      "progress": 85,
      "priority": "Media",
      "client": "Cocina / IA",
      "link": "",
      "description": "App de recetas y sugerencias culinarias con IA. Version final.",
      "next": "Publicar y evaluar si integrar con Batchcooking.",
      "folder": "chefsense-final"
    },
    {
      "id": "p-entrenamiento",
      "name": "Entrenamiento",
      "status": "Prototipo",
      "progress": 20,
      "priority": "Baja",
      "client": "Salud / deporte",
      "link": "https://menganitoitoito-ship-it.github.io/Entrenamiento-Pro/",
      "description": "App de seguimiento de rutinas de entrenamiento.",
      "next": "Definir flujo minimo y conectar con NutriTrack si aplica.",
      "folder": "Entrenamiento",
      "githubLink": "https://github.com/menganitoitoito-ship-it/Entrenamiento-Pro"
    },
    {
      "id": "p-family-calendar",
      "name": "FamilyCalendar",
      "status": "Activo",
      "progress": 55,
      "priority": "Media",
      "client": "Familia",
      "link": "",
      "description": "Calendario compartido familiar con sincronizacion de eventos.",
      "next": "Anadir notificaciones y probar sincronizacion con todos los miembros.",
      "folder": "FamilyCalendar"
    },
    {
      "id": "p-audio-app",
      "name": "Audio App",
      "status": "Prototipo",
      "progress": 25,
      "priority": "Baja",
      "client": "Media / audio",
      "link": "",
      "description": "Aplicacion de reproduccion o gestion de audio.",
      "next": "Definir caso de uso principal y diferenciacion respecto a soluciones existentes.",
      "folder": "Audio App"
    },
    {
      "id": "p-vozia",
      "name": "VOZIA + Biblioteca",
      "status": "Prototipo",
      "progress": 30,
      "priority": "Media",
      "client": "Voz / biblioteca",
      "link": "",
      "description": "Sistema de voz con biblioteca de contenidos integrada.",
      "next": "Definir arquitectura de voz y conexion con biblioteca de contenidos.",
      "folder": "VOZIA+BIBLIOTECA",
      "githubLink": "https://github.com/menganitoitoito-ship-it/vozia-biblioteca",
      "netlifyLink": "https://fjramos-biblioteca.netlify.app/"
    },
    {
      "id": "p-bookshelf",
      "name": "BookShelf",
      "status": "Prototipo",
      "progress": 40,
      "priority": "Baja",
      "client": "Lectura / conocimiento",
      "link": "",
      "description": "Gestor de libros y lecturas con seguimiento de progreso.",
      "next": "Definir integracion con biblioteca de VOZIA y sistema de notas.",
      "folder": "BookShelf"
    },
    {
      "id": "p-news-intel",
      "name": "News Intelligence",
      "status": "Activo",
      "progress": 45,
      "priority": "Alta",
      "client": "Informacion / IA",
      "link": "",
      "description": "Sistema de analisis de noticias con IA para extraer senales relevantes.",
      "next": "Conectar con Trading Hub Pro como fuente de alertas de mercado.",
      "folder": "News_Intelligence"
    },
    {
      "id": "p-personal-apps",
      "name": "Personal Apps",
      "status": "Activo",
      "progress": 40,
      "priority": "Media",
      "client": "Personal",
      "link": "",
      "description": "Conjunto de aplicaciones personales de uso diario.",
      "next": "Catalogar apps activas y archivar las obsoletas.",
      "folder": "Personal_Apps"
    },
    {
      "id": "p-trading-hub-docs",
      "name": "Trading Hub",
      "status": "En pausa",
      "progress": 35,
      "priority": "Media",
      "client": "Trading",
      "link": "",
      "description": "Version anterior de Trading Hub en Documents. Posible base de la version Pro.",
      "next": "Evaluar que rescatar y archivar lo que ya esta en Trading Hub Pro.",
      "folder": "Trading_Hub"
    },
    {
      "id": "p-loteria-navidad",
      "name": "Lotería Navidad",
      "status": "Prototipo",
      "progress": 25,
      "priority": "Baja",
      "client": "Utilidades",
      "folder": "LOTERIA NAVIDAD",
      "link": "",
      "description": "Proyecto local con servidor y una interfaz en public; su alcance requiere revisión.",
      "next": "Revisar la interfaz y definir el uso principal antes de publicarlo."
    },
    {
      "id": "p-mindmetric",
      "name": "Mindmetric",
      "status": "Activo",
      "progress": 70,
      "priority": "Media",
      "client": "PWA / exploración cognitiva",
      "folder": "",
      "link": "https://menganitoitoito-ship-it.github.io/mindmetric/",
      "githubLink": "https://github.com/menganitoitoito-ship-it/mindmetric",
      "description": "PWA en español con ejercicios cognitivos originales, resultados orientativos y datos guardados en el navegador.",
      "next": "Mantener claras las limitaciones de la evaluación y revisar la experiencia móvil."
    },
    {
      "id": "p-panel-multipantalla",
      "name": "Panel Multipantalla",
      "status": "Activo",
      "progress": 50,
      "priority": "Media",
      "client": "Utilidades / escritorio",
      "folder": "App instalada: Panel Multipantalla",
      "link": "",
      "description": "Aplicación instalada de Panel Multipantalla; la carpeta fuente no aparece en el inventario de proyectos revisado.",
      "next": "Localizar la fuente del proyecto y comprobar si existe un repositorio o una URL pública."
    },
    {
      "id": "p-ai-tools-hub-directory",
      "name": "AI Tools Hub — Directorio Inteligente (Next.js)",
      "status": "Activo",
      "progress": 70,
      "priority": "Alta",
      "client": "IA / catálogo de herramientas",
      "folder": "ACTUALIDAD PERIÓDICA IA (Next.js)",
      "link": "",
      "description": "Versión Next.js del directorio de herramientas de IA. Incluye interfaz PWA y scripts locales de desarrollo, build y pruebas.",
      "next": "Comparar con la variante Python y decidir si publicarlas por separado o consolidarlas."
    },
    {
      "id": "p-ai-tools-hub-discovery",
      "name": "AI Tools Hub — Directorio personal (Python/SQLite)",
      "status": "Prototipo",
      "progress": 35,
      "priority": "Media",
      "client": "IA / catálogo de herramientas",
      "folder": "ACTUALIDAD PERIÓDICA IA (Python/SQLite)",
      "link": "",
      "description": "Versión Python con SQLite, búsqueda, fichas enlazadas, comparación, favoritos y un panel privado. El repositorio local aún no tiene commits.",
      "next": "Comparar funciones y datos con la versión Next.js; decidir si mantenerla como variante."
    }
  ],
  "tasks": [
    {
      "id": "t-1",
      "projectId": "p-project-os",
      "title": "Mantener actualizado el inventario de proyectos",
      "notes": "Rutas locales verificadas, repositorios actuales y estado de publicación.",
      "level": "Alta",
      "done": false
    },
    {
      "id": "t-2",
      "projectId": "p-davin-v3",
      "title": "Fusionar versiones duplicadas",
      "notes": "Detectar diferencias entre Studio, Pro, v2 y v3.",
      "level": "Alta",
      "done": false
    },
    {
      "id": "t-3",
      "projectId": "p-fiscalflow",
      "title": "Crear checklist de lanzamiento",
      "notes": "Datos, docs, tests, servidor local y backups.",
      "level": "Media",
      "done": false
    },
    {
      "id": "t-4",
      "projectId": "p-link-organizer",
      "title": "Definir integracion con documentos",
      "notes": "Podria actuar como modulo de fuentes para Project OS.",
      "level": "Media",
      "done": false
    },
    {
      "id": "t-panel-multipantalla",
      "projectId": "p-panel-multipantalla",
      "title": "Localizar la fuente de Panel Multipantalla",
      "notes": "La aplicación está instalada; falta relacionarla con su carpeta de proyecto y posible publicación.",
      "level": "Media",
      "done": false
    },
    {
      "id": "t-ai-tools-hub",
      "projectId": "p-ai-tools-hub-directory",
      "title": "Decidir cómo publicar las dos versiones de AI Tools Hub",
      "notes": "Hay una versión Next.js y otra Python/SQLite. Ninguna tiene un remote de GitHub configurado; compararlas antes de crear repositorios públicos.",
      "level": "Media",
      "done": false
    }
  ],
  "bugs": [
    {
      "id": "b-1",
      "projectId": "p-fiscalflow",
      "title": "Validar estado de SQLite y backup",
      "notes": "Hay base principal y backup spot-fix. Confirmar cual es fuente de verdad.",
      "level": "Alta",
      "done": false
    },
    {
      "id": "b-2",
      "projectId": "p-documemory",
      "title": "Dos HTML compiten como version final",
      "notes": "fixed y strict-v2 necesitan decision.",
      "level": "Media",
      "done": false
    },
    {
      "id": "b-3",
      "projectId": "p-davin-pro",
      "title": "Demasiadas versiones paralelas",
      "notes": "Riesgo de perder mejoras entre carpetas.",
      "level": "Alta",
      "done": false
    },
    {
      "id": "b-4",
      "projectId": "p-batchcooking",
      "title": "Verificar la publicación actual de Batchcooking",
      "notes": "El repositorio y un sitio Netlify están activos; confirmar si la URL antigua de Pages sigue siendo válida.",
      "level": "Alta",
      "done": false
    },
    {
      "id": "b-5",
      "projectId": "p-davin-base",
      "title": "DaViN-IA antiguo sin repositorio público actual",
      "notes": "La cuenta publica DaViN-IA-2; la URL antigua de DaViN-IA se conserva como incidencia histórica.",
      "level": "Media",
      "done": false
    },
    {
      "id": "b-6",
      "projectId": "p-davin-v4",
      "title": "DaViN v4 no aparece en las carpetas disponibles",
      "notes": "La ficha se ha puesto en pausa hasta localizar una copia de la versión v4.",
      "level": "Alta",
      "done": false
    },
    {
      "id": "b-7",
      "projectId": "p-flow",
      "title": "Revisar la URL antigua de Flow Pages",
      "notes": "La cuenta publica el repositorio flow; comprobar si la URL antigua Flow-Gestor-de-tareas aún corresponde.",
      "level": "Media",
      "done": false
    },
    {
      "id": "b-8",
      "projectId": "p-davin-base",
      "title": "DaViN IA Studio no aparece en las carpetas disponibles",
      "notes": "La carpeta DaViN-IA-studio no está disponible; queda como ficha histórica.",
      "level": "Media",
      "done": false
    },
    {
      "id": "b-9",
      "projectId": "p-nocturnal",
      "title": "Enlace antiguo de Musica sustituido por Music-Pro",
      "notes": "El repositorio vigente es Music-Pro; la URL antigua Musica se retiró del catálogo de Pages.",
      "level": "Baja",
      "done": false
    },
    {
      "id": "b-10",
      "projectId": "p-davin-premium",
      "title": "DaViN IA Premium no aparece en las carpetas disponibles",
      "notes": "La carpeta DaViN-IA-premium no está disponible; queda como ficha histórica.",
      "level": "Media",
      "done": false
    }
  ],
  "decisions": [
    {
      "id": "d-1",
      "projectId": "p-project-os",
      "title": "Project OS sera el indice maestro",
      "notes": "Todas las apps deben tener estado, avance, prioridad, proximo paso y registro de calidad.",
      "level": "Alta",
      "date": "2026-05-14"
    },
    {
      "id": "d-2",
      "projectId": "p-davin-v3",
      "title": "Elegir una version canonica de DaViN",
      "notes": "Comparar variantes antes de seguir construyendo nuevas capas.",
      "level": "Media",
      "date": "2026-05-14"
    }
  ],
  "experiments": [
    {
      "id": "e-1",
      "projectId": "p-project-os",
      "title": "Revision semanal de 30 minutos",
      "notes": "Viernes: cerrar bugs pequenos, mover avances y decidir foco.",
      "level": "Probando"
    },
    {
      "id": "e-2",
      "projectId": "p-nutritrack",
      "title": "Panel de habitos nutricionales",
      "notes": "Probar si ayuda mas un resumen semanal que un historico largo.",
      "level": "Idea"
    },
    {
      "id": "e-3",
      "projectId": "p-link-organizer",
      "title": "Inbox universal de recursos",
      "notes": "Guardar links, docs y notas para vincularlas a proyectos.",
      "level": "Validado"
    }
  ],
  "ideas": [
    {
      "id": "i-1",
      "projectId": "p-project-os",
      "title": "Modo archivo",
      "notes": "Separar proyectos vivos, pausados y cementerio elegante.",
      "level": "Idea"
    },
    {
      "id": "i-2",
      "projectId": "p-project-os",
      "title": "Puntuacion de energia",
      "notes": "No solo prioridad: medir esfuerzo, impacto y bloqueo.",
      "level": "Idea"
    },
    {
      "id": "i-3",
      "projectId": "p-fiscalflow",
      "title": "Asistente de preguntas fiscales",
      "notes": "Capa de consulta sobre documentos AEAT y datos del usuario.",
      "level": "Idea"
    }
  ],
  "pages": [
    {
      "id": "gp-1",
      "name": "Aprender-ingles-",
      "repo": "https://github.com/menganitoitoito-ship-it/Aprender-ingles-",
      "url": "https://menganitoitoito-ship-it.github.io/Aprender-ingles-/"
    },
    {
      "id": "gp-2",
      "name": "Automatizacion-Academy",
      "repo": "https://github.com/menganitoitoito-ship-it/Automatizacion-Academy",
      "url": "https://menganitoitoito-ship-it.github.io/Automatizacion-Academy/"
    },
    {
      "id": "gp-3",
      "name": "batchcookingleo",
      "repo": "https://github.com/menganitoitoito-ship-it/batchcookingleo",
      "url": "https://menganitoitoito-ship-it.github.io/batchcookingleo/"
    },
    {
      "id": "gp-4",
      "name": "Calcula-todo",
      "repo": "https://github.com/menganitoitoito-ship-it/Calcula-todo",
      "url": "https://menganitoitoito-ship-it.github.io/Calcula-todo/"
    },
    {
      "id": "gp-5",
      "name": "Chef-AI",
      "repo": "https://github.com/menganitoitoito-ship-it/Chef-AI",
      "url": "https://menganitoitoito-ship-it.github.io/Chef-AI/"
    },
    {
      "id": "gp-7",
      "name": "DaViN-IA-2",
      "repo": "https://github.com/menganitoitoito-ship-it/DaViN-IA-2",
      "url": "https://menganitoitoito-ship-it.github.io/DaViN-IA-2/"
    },
    {
      "id": "gp-8",
      "name": "Documemory",
      "repo": "https://github.com/menganitoitoito-ship-it/Documemory",
      "url": "https://menganitoitoito-ship-it.github.io/Documemory/"
    },
    {
      "id": "gp-9",
      "name": "Entrenamiento-Pro",
      "repo": "https://github.com/menganitoitoito-ship-it/Entrenamiento-Pro",
      "url": "https://menganitoitoito-ship-it.github.io/Entrenamiento-Pro/"
    },
    {
      "id": "gp-10",
      "name": "Flow-2",
      "repo": "https://github.com/menganitoitoito-ship-it/Flow-2",
      "url": "https://menganitoitoito-ship-it.github.io/Flow-2/"
    },
    {
      "id": "gp-12",
      "name": "Gastos-Lista-compra-",
      "repo": "https://github.com/menganitoitoito-ship-it/Gastos-Lista-compra-",
      "url": "https://menganitoitoito-ship-it.github.io/Gastos-Lista-compra-/"
    },
    {
      "id": "gp-13",
      "name": "Gestor-de-contrase-as",
      "repo": "https://github.com/menganitoitoito-ship-it/Gestor-de-contrase-as",
      "url": "https://menganitoitoito-ship-it.github.io/Gestor-de-contrase-as/"
    },
    {
      "id": "gp-14",
      "name": "Gestor-de-Links",
      "repo": "https://github.com/menganitoitoito-ship-it/Gestor-de-Links",
      "url": "https://menganitoitoito-ship-it.github.io/Gestor-de-Links/"
    },
    {
      "id": "gp-15",
      "name": "Ingresos-extras",
      "repo": "https://github.com/menganitoitoito-ship-it/Ingresos-extras",
      "url": "https://menganitoitoito-ship-it.github.io/Ingresos-extras/"
    },
    {
      "id": "gp-16",
      "name": "Lector-Rss",
      "repo": "https://github.com/menganitoitoito-ship-it/Lector-Rss",
      "url": "https://menganitoitoito-ship-it.github.io/Lector-Rss/"
    },
    {
      "id": "gp-17",
      "name": "Memo",
      "repo": "https://github.com/menganitoitoito-ship-it/Memo",
      "url": "https://menganitoitoito-ship-it.github.io/Memo/"
    },
    {
      "id": "gp-18",
      "name": "Music-Pro",
      "repo": "https://github.com/menganitoitoito-ship-it/Music-Pro",
      "url": "https://menganitoitoito-ship-it.github.io/Music-Pro/"
    },
    {
      "id": "gp-20",
      "name": "Nexus-Lite",
      "repo": "https://github.com/menganitoitoito-ship-it/Nexus-Lite",
      "url": "https://menganitoitoito-ship-it.github.io/Nexus-Lite/"
    },
    {
      "id": "gp-21",
      "name": "Nexus-Pro",
      "repo": "https://github.com/menganitoitoito-ship-it/Nexus-Pro",
      "url": "https://menganitoitoito-ship-it.github.io/Nexus-Pro/"
    },
    {
      "id": "gp-22",
      "name": "Nexus-Pro-2",
      "repo": "https://github.com/menganitoitoito-ship-it/Nexus-Pro-2",
      "url": "https://menganitoitoito-ship-it.github.io/Nexus-Pro-2/"
    },
    {
      "id": "gp-23",
      "name": "nutritrackpro",
      "repo": "https://github.com/menganitoitoito-ship-it/nutritrackpro",
      "url": "https://menganitoitoito-ship-it.github.io/nutritrackpro/"
    },
    {
      "id": "gp-24",
      "name": "Pap-entrenamiento-",
      "repo": "https://github.com/menganitoitoito-ship-it/Pap-entrenamiento-",
      "url": "https://menganitoitoito-ship-it.github.io/Pap-entrenamiento-/"
    },
    {
      "id": "gp-25",
      "name": "PDF-Reader",
      "repo": "https://github.com/menganitoitoito-ship-it/PDF-Reader",
      "url": "https://menganitoitoito-ship-it.github.io/PDF-Reader/"
    },
    {
      "id": "gp-26",
      "name": "Temporizador-Pomodoro-",
      "repo": "https://github.com/menganitoitoito-ship-it/Temporizador-Pomodoro-",
      "url": "https://menganitoitoito-ship-it.github.io/Temporizador-Pomodoro-/"
    },
    {
      "id": "gp-27",
      "name": "Temporizador-Pomodoro-2",
      "repo": "https://github.com/menganitoitoito-ship-it/Temporizador-Pomodoro-2",
      "url": "https://menganitoitoito-ship-it.github.io/Temporizador-Pomodoro-2/"
    },
    {
      "id": "gp-28",
      "name": "vozia-biblioteca",
      "repo": "https://github.com/menganitoitoito-ship-it/vozia-biblioteca",
      "url": "https://menganitoitoito-ship-it.github.io/vozia-biblioteca/"
    },
    {
      "id": "gp-29",
      "name": "flow",
      "repo": "https://github.com/menganitoitoito-ship-it/flow",
      "url": "https://menganitoitoito-ship-it.github.io/flow/"
    },
    {
      "id": "gp-30",
      "name": "mindmetric",
      "repo": "https://github.com/menganitoitoito-ship-it/mindmetric",
      "url": "https://menganitoitoito-ship-it.github.io/mindmetric/"
    }
  ]
};

let state = loadState();
let activeProjectFilter = "all";
let activeStatusFilter = "all";

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => Array.from(document.querySelectorAll(selector));

const views = {
  dashboard: $("#dashboardView"),
  projects: $("#projectsView"),
  lab: $("#labView"),
  tasks: $("#tasksView"),
  bugs: $("#bugsView"),
  decisions: $("#decisionsView"),
  pages: $("#pagesView")
};

function loadState() {
  const raw = localStorage.getItem(STORE_KEY);
  if (!raw) return structuredClone(seedData);
  try {
    const saved = JSON.parse(raw) || {};
    const projectAliases = new Map([["p-familycalendar", "p-family-calendar"]]);
    const remapProjectId = (id) => projectAliases.get(id) || id;

    const projectMap = new Map();
    for (const project of saved.projects || []) {
      const id = remapProjectId(project.id);
      const previous = projectMap.get(id);
      projectMap.set(id, { ...previous, ...project, id });
    }

    const projects = [...projectMap.values()].map((project) => {
      const canonical = seedData.projects.find((item) => item.id === project.id);
      if (!canonical) return project;
      return {
        ...project,
        ...canonical,
        status: project.status ?? canonical.status,
        progress: project.progress ?? canonical.progress,
        priority: project.priority ?? canonical.priority,
        next: project.next ?? canonical.next
      };
    });
    const projectIds = new Set(projects.map((project) => project.id));
    for (const project of seedData.projects) {
      if (!projectIds.has(project.id)) projects.push(structuredClone(project));
    }

    const retiredPageIds = new Set(["gp-6", "gp-11", "gp-19"]);
    const pageMap = new Map();
    for (const page of saved.pages || []) {
      if (retiredPageIds.has(page.id)) continue;
      const canonical = seedData.pages.find((item) => item.id === page.id);
      pageMap.set(page.id, canonical ? { ...page, ...canonical } : page);
    }
    for (const page of seedData.pages) {
      if (!pageMap.has(page.id)) pageMap.set(page.id, structuredClone(page));
    }
    const remapItems = (items = []) => items.map((item) => ({
      ...item,
      projectId: remapProjectId(item.projectId)
    }));

    return {
      ...structuredClone(seedData),
      ...saved,
      projects,
      pages: [...pageMap.values()],
      tasks: remapItems(saved.tasks ?? seedData.tasks),
      bugs: remapItems(saved.bugs ?? seedData.bugs),
      decisions: remapItems(saved.decisions ?? seedData.decisions),
      experiments: remapItems(saved.experiments ?? seedData.experiments),
      ideas: remapItems(saved.ideas ?? seedData.ideas)
    };
  } catch {
    return structuredClone(seedData);
  }
}

function saveState() {
  localStorage.setItem(STORE_KEY, JSON.stringify(state));
}

function uid(prefix) {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
}

function projectName(id) {
  return state.projects.find((project) => project.id === id)?.name || "Sin proyecto";
}

function filteredProjects(filter = activeProjectFilter) {
  const query = $("#searchInput").value.trim().toLowerCase();
  return state.projects
    .filter((project) => filter === "all" || project.status === filter)
    .filter((project) => {
      if (!query) return true;
      return [project.name, project.status, project.client, project.description, project.next]
        .join(" ")
        .toLowerCase()
        .includes(query);
    })
    .sort((a, b) => priorityScore(b.priority) - priorityScore(a.priority) || b.progress - a.progress);
}

function priorityScore(priority) {
  return { Alta: 3, Media: 2, Baja: 1 }[priority] || 0;
}

function statusClass(status) {
  if (status === "En pausa") return "status pause";
  if (status === "Lanzado") return "status launch";
  return "status";
}

function priorityClass(level) {
  return level === "Alta" ? "priority high" : "priority";
}

function emptyNode() {
  return $("#emptyTemplate").content.firstElementChild.cloneNode(true);
}

function render() {
  renderMetrics();
  renderProjectLists();
  renderSmartQueue();
  renderLab();
  renderRows("tasks", $("#taskTable"), "task-row");
  renderRows("bugs", $("#bugTable"), "bug-row");
  renderDecisions();
  renderProjectOptions();
  renderFocus();
  renderPages();
}

function renderMetrics() {
  const openTasks = state.tasks.filter((item) => !item.done).length;
  const openBugs = state.bugs.filter((item) => !item.done).length;
  const activeProjects = state.projects.filter((project) => project.status === "Activo").length;
  const avgProgress = Math.round(state.projects.reduce((sum, project) => sum + Number(project.progress), 0) / Math.max(state.projects.length, 1));
  const metrics = [
    ["Proyectos", state.projects.length, `${activeProjects} activos ahora`],
    ["Avance medio", `${avgProgress}%`, "De todo el portfolio"],
    ["Tareas abiertas", openTasks, "Mejoras y siguientes pasos"],
    ["Bugs abiertos", openBugs, "Calidad pendiente"]
  ];
  $("#metricGrid").replaceChildren(...metrics.map(([label, value, hint]) => {
    const node = document.createElement("article");
    node.className = "metric";
    node.innerHTML = `<span>${label}</span><strong>${value}</strong><small>${hint}</small>`;
    return node;
  }));
}

function projectCard(project, compact = false) {
  const node = document.createElement("article");
  node.className = "project-card";
  const taskCount = state.tasks.filter((item) => item.projectId === project.id && !item.done).length;
  const bugCount = state.bugs.filter((item) => item.projectId === project.id && !item.done).length;
  const experimentCount = state.experiments.filter((item) => item.projectId === project.id).length;

  const openLink = isWebUrl(project.link) ? project.link : "";
  const githubLink = isWebUrl(project.githubLink) ? project.githubLink : "";
  const netlifyLink = isWebUrl(project.netlifyLink) ? project.netlifyLink : "";
  const folderLabel = project.folder && !isWebUrl(project.folder) ? project.folder : "";

  node.innerHTML = `
    <header>
      <div>
        <h3>${escapeHtml(project.name)}</h3>
        <div class="project-meta">
          <span class="${statusClass(project.status)}">${escapeHtml(project.status)}</span>
          <span class="${priorityClass(project.priority)}">${escapeHtml(project.priority)}</span>
          <span class="badge">${escapeHtml(project.client || "Sin cliente")}</span>
        </div>
      </div>
      <button class="mini-btn" title="Editar ${escapeHtml(project.name)}" aria-label="Editar ${escapeHtml(project.name)}" data-edit-project="${escapeAttribute(project.id)}">✎</button>
    </header>
    <div class="progress" role="img" aria-label="Avance ${Number(project.progress)}%"><span style="width: ${Number(project.progress)}%"></span></div>
    <p>${escapeHtml(compact ? project.next : project.description)}</p>
    <div class="tags">
      <span class="badge">${taskCount} tareas</span>
      <span class="badge">${bugCount} bugs</span>
      <span class="badge">${experimentCount} pruebas</span>
    </div>
    <div class="card-actions">
      <strong>${Number(project.progress)}%</strong>
      <div class="card-links">
        ${folderLabel ? `<span class="folder-label">Local · ${escapeHtml(folderLabel)}</span>` : ""}
        ${openLink ? `<a class="link-btn" href="${escapeAttribute(openLink)}" target="_blank" rel="noopener noreferrer">Abrir</a>` : ""}
        ${githubLink ? `<a class="link-btn github-link" href="${escapeAttribute(githubLink)}" target="_blank" rel="noopener noreferrer" title="Ver en GitHub">GitHub</a>` : ""}
        ${netlifyLink ? `<a class="link-btn netlify-link" href="${escapeAttribute(netlifyLink)}" target="_blank" rel="noopener noreferrer" title="Ver en Netlify">Netlify</a>` : ""}
      </div>
    </div>
  `;
  return node;
}

function renderProjectLists() {
  const dashboard = filteredProjects(activeStatusFilter);
  $("#dashboardProjects").replaceChildren(...(dashboard.length ? dashboard.slice(0, 6).map((project) => projectCard(project, true)) : [emptyNode()]));
  const projects = filteredProjects();
  $("#projectGrid").replaceChildren(...(projects.length ? projects.map((project) => projectCard(project)) : [emptyNode()]));
}

function renderSmartQueue() {
  const entries = [
    ...state.bugs.filter((item) => !item.done && item.level === "Alta").map((item) => ({ ...item, kind: "Bug critico" })),
    ...state.tasks.filter((item) => !item.done && item.level === "Alta").map((item) => ({ ...item, kind: "Tarea clave" })),
    ...state.projects.filter((project) => project.priority === "Alta").map((project) => ({ title: project.next, notes: project.description, projectId: project.id, kind: "Siguiente paso" }))
  ].slice(0, 7);

  $("#smartQueue").replaceChildren(...(entries.length ? entries.map((item) => {
    const node = document.createElement("article");
    node.className = "list-card";
    node.innerHTML = `
      <div class="row-meta">
        <span class="badge">${item.kind}</span>
        <span>${escapeHtml(projectName(item.projectId))}</span>
      </div>
      <strong>${escapeHtml(item.title)}</strong>
      <p>${escapeHtml(item.notes || "")}</p>
    `;
    return node;
  }) : [emptyNode()]));
}

function renderLab() {
  const stages = ["Idea", "Probando", "Validado"];
  const columns = stages.map((stage) => {
    const column = document.createElement("section");
    column.className = "kanban-column";
    const cards = state.experiments.filter((item) => item.level === stage);
    column.innerHTML = `<h3>${stage}</h3>`;
    column.append(...(cards.length ? cards.map((item) => simpleCard(item, "experiment-card")) : [emptyNode()]));
    return column;
  });
  $("#experimentBoard").replaceChildren(...columns);
  $("#ideaList").replaceChildren(...(state.ideas.length ? state.ideas.map((idea) => simpleCard(idea, "list-card")) : [emptyNode()]));
}

function renderRows(collection, container, className) {
  const rows = state[collection].filter((item) => !item.done);
  container.replaceChildren(...(rows.length ? rows.map((item) => {
    const row = document.createElement("article");
    row.className = className;
    row.innerHTML = `
      <div>
        <strong>${escapeHtml(item.title)}</strong>
        <span class="row-meta">${escapeHtml(item.notes || "")}</span>
      </div>
      <span>${escapeHtml(projectName(item.projectId))}</span>
      <span class="${priorityClass(item.level)}">${escapeHtml(item.level)}</span>
      <button class="mini-btn" title="Marcar como hecho" aria-label="Marcar como hecho" data-complete="${collection}:${item.id}">✓</button>
    `;
    return row;
  }) : [emptyNode()]));
}

function renderDecisions() {
  const decisions = state.decisions.slice().reverse();
  $("#decisionList").replaceChildren(...(decisions.length ? decisions.map((item) => simpleCard(item, "decision-card", item.date)) : [emptyNode()]));
}

function simpleCard(item, className, extra = "") {
  const node = document.createElement("article");
  node.className = className;
  node.innerHTML = `
    <div class="row-meta">
      <span class="badge">${escapeHtml(projectName(item.projectId))}</span>
      <span>${escapeHtml(extra || item.level || "")}</span>
    </div>
    <strong>${escapeHtml(item.title)}</strong>
    <p>${escapeHtml(item.notes || "")}</p>
  `;
  return node;
}

function renderProjectOptions() {
  $("#quickProject").replaceChildren(...state.projects.map((project) => {
    const option = document.createElement("option");
    option.value = project.id;
    option.textContent = project.name;
    return option;
  }));
}

function renderFocus() {
  const candidates = state.projects
    .filter((project) => project.status === "Activo")
    .sort((a, b) => priorityScore(b.priority) - priorityScore(a.priority) || a.progress - b.progress);
  const focus = candidates[0] || state.projects[0];
  if (!focus) return;
  $("#focusProject").textContent = focus.name;
  $("#focusText").textContent = focus.next;
}

function renderPages() {
  const grid = $("#pageGrid");
  const pages = state.pages || [];
  grid.replaceChildren(...(pages.length ? pages.map((page) => {
    const node = document.createElement("article");
    node.className = "project-card";
    const m = page.repo.match(/github\.com\/([^/]+)\/([^/]+?)(?:\/)?$/);
    const displayUrl = page.url || (m ? `https://${m[1]}.github.io/${m[2]}/` : page.repo);
    node.innerHTML = `
      <header>
        <div>
          <h3>${escapeHtml(page.name)}</h3>
          <div class="project-meta">
            <span class="badge">GitHub Pages</span>
          </div>
        </div>
        <button class="mini-btn" title="Editar ${escapeHtml(page.name)}" aria-label="Editar ${escapeHtml(page.name)}" data-edit-page="${page.id}">✎</button>
      </header>
      <div style="margin-top: 8px;">
        <a class="link-btn" href="${escapeAttribute(page.repo)}" target="_blank" rel="noreferrer" style="color: #6e5494; font-weight: 700;">Ver en GitHub</a>
        <a class="link-btn" href="${escapeAttribute(displayUrl)}" target="_blank" rel="noreferrer" style="margin-left: 12px;">Abrir Pages →</a>
      </div>
    `;
    return node;
  }) : [emptyNode()]));
}

function openPageDialog(pageId = "") {
  const page = state.pages.find((item) => item.id === pageId);
  const form = $("#pageForm");
  form.reset();
  $("#pageModalTitle").textContent = page ? "Editar página" : "Nueva página";
  form.elements.id.value = page?.id || "";
  form.elements.name.value = page?.name || "";
  form.elements.repo.value = page?.repo || "";
  form.elements.url.value = page?.url || "";

  const deleteBtn = $("#deletePageBtn");
  if (page) {
    deleteBtn.style.display = "inline-flex";
    deleteBtn.onclick = () => deletePage(page.id);
  } else {
    deleteBtn.style.display = "none";
    deleteBtn.onclick = null;
  }

  $("#pageDialog").showModal();
}

function savePage(event) {
  event.preventDefault();
  const form = event.currentTarget;
  const page = {
    id: form.elements.id.value || uid("gp"),
    name: form.elements.name.value.trim(),
    repo: form.elements.repo.value.trim(),
    url: form.elements.url.value.trim()
  };
  const index = state.pages.findIndex((item) => item.id === page.id);
  if (index >= 0) state.pages[index] = page;
  else state.pages.push(page);
  saveState();
  $("#pageDialog").close();
  render();
}

function deletePage(id) {
  if (!confirm("¿Seguro que quieres eliminar esta página?")) return;
  state.pages = state.pages.filter(p => p.id !== id);
  saveState();
  $("#pageDialog").close();
  render();
}

function openProjectDialog(projectId = "") {
  const project = state.projects.find((item) => item.id === projectId);
  const form = $("#projectForm");
  form.reset();
  $("#projectModalTitle").textContent = project ? "Editar proyecto" : "Nuevo proyecto";
  form.elements.id.value = project?.id || "";
  form.elements.name.value = project?.name || "";
  form.elements.status.value = project?.status || "Activo";
  form.elements.progress.value = project?.progress ?? 0;
  form.elements.priority.value = project?.priority || "Media";
  form.elements.client.value = project?.client || "";
  form.elements.link.value = project?.link || "";
  form.elements.githubLink.value = project?.githubLink || "";
  form.elements.netlifyLink.value = project?.netlifyLink || "";
  form.elements.next.value = project?.next || "";
  form.elements.description.value = project?.description || "";
  
  const deleteBtn = $("#deleteProjectBtn");
  if (project) {
    deleteBtn.style.display = "inline-flex";
    deleteBtn.onclick = () => deleteProject(project.id);
  } else {
    deleteBtn.style.display = "none";
    deleteBtn.onclick = null;
  }
  
  $("#projectDialog").showModal();
}

function deleteProject(id) {
  if (!confirm("¿Seguro que quieres eliminar este proyecto? También se borrarán sus tareas, bugs, decisiones e ideas asociadas.")) return;
  state.projects = state.projects.filter(p => p.id !== id);
  state.tasks = state.tasks.filter(t => t.projectId !== id);
  state.bugs = state.bugs.filter(b => b.projectId !== id);
  state.decisions = state.decisions.filter(d => d.projectId !== id);
  state.experiments = state.experiments.filter(e => e.projectId !== id);
  state.ideas = state.ideas.filter(i => i.projectId !== id);
  saveState();
  $("#projectDialog").close();
  render();
}

function openQuickDialog(kind, title, defaultLevel = "Media") {
  const form = $("#quickForm");
  form.reset();
  form.elements.kind.value = kind;
  form.elements.level.value = defaultLevel;
  $("#quickType").textContent = kind;
  $("#quickTitle").textContent = title;
  $("#quickDialog").showModal();
}

function saveProject(event) {
  event.preventDefault();
  const form = event.currentTarget;
  const project = {
    id: form.elements.id.value || uid("p"),
    name: form.elements.name.value.trim(),
    status: form.elements.status.value,
    progress: clamp(Number(form.elements.progress.value), 0, 100),
    priority: form.elements.priority.value,
    client: form.elements.client.value.trim(),
    link: form.elements.link.value.trim(),
    githubLink: form.elements.githubLink.value ? form.elements.githubLink.value.trim() : "",
    netlifyLink: form.elements.netlifyLink.value ? form.elements.netlifyLink.value.trim() : "",
    next: form.elements.next.value.trim(),
    description: form.elements.description.value.trim()
  };
  const index = state.projects.findIndex((item) => item.id === project.id);
  if (index >= 0) state.projects[index] = project;
  else state.projects.push(project);
  saveState();
  $("#projectDialog").close();
  render();
}

function saveQuick(event) {
  event.preventDefault();
  const form = event.currentTarget;
  const kind = form.elements.kind.value;
  const item = {
    id: uid(kind[0] || "x"),
    projectId: form.elements.projectId.value,
    title: form.elements.title.value.trim(),
    notes: form.elements.notes.value.trim(),
    level: form.elements.level.value,
    done: false
  };
  if (kind === "decisions") item.date = new Date().toISOString().slice(0, 10);
  state[kind].push(item);
  saveState();
  $("#quickDialog").close();
  render();
}

function completeItem(token) {
  const [collection, id] = token.split(":");
  const item = state[collection]?.find((entry) => entry.id === id);
  if (!item) return;
  item.done = true;
  saveState();
  render();
}

function exportData() {
  const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `project-os-${new Date().toISOString().slice(0, 10)}.json`;
  link.click();
  URL.revokeObjectURL(url);
}

async function importData(event) {
  const [file] = event.target.files;
  if (!file) return;
  const text = await file.text();
  try {
    const imported = JSON.parse(text);
    state = { ...structuredClone(seedData), ...imported };
    saveState();
    render();
  } catch {
    alert("No he podido leer ese JSON.");
  } finally {
    event.target.value = "";
  }
}

function switchView(viewName) {
  Object.entries(views).forEach(([name, node]) => node.classList.toggle("active", name === viewName));
  $$(".nav-item").forEach((item) => item.classList.toggle("active", item.dataset.view === viewName));
  $("#viewTitle").textContent = views[viewName].dataset.title;
}

function bindEvents() {
  $$(".nav-item").forEach((button) => button.addEventListener("click", () => switchView(button.dataset.view)));
  $("#newProjectBtn").addEventListener("click", () => openProjectDialog());
  $("#projectForm").addEventListener("submit", saveProject);
  $("#quickForm").addEventListener("submit", saveQuick);
  $("#searchInput").addEventListener("input", renderProjectLists);
  $("#statusFilter").addEventListener("change", (event) => {
    activeStatusFilter = event.target.value;
    renderProjectLists();
  });
  $$(".chip").forEach((chip) => chip.addEventListener("click", () => {
    activeProjectFilter = chip.dataset.filter;
    $$(".chip").forEach((item) => item.classList.toggle("active", item === chip));
    renderProjectLists();
  }));
  $("#newTaskBtn").addEventListener("click", () => openQuickDialog("tasks", "Nueva tarea", "Alta"));
  $("#newBugBtn").addEventListener("click", () => openQuickDialog("bugs", "Nuevo bug", "Alta"));
  $("#newDecisionBtn").addEventListener("click", () => openQuickDialog("decisions", "Nueva decision", "Media"));
  $("#newExperimentBtn").addEventListener("click", () => openQuickDialog("experiments", "Nueva prueba", "Idea"));
  $("#newIdeaBtn").addEventListener("click", () => openQuickDialog("ideas", "Nueva idea", "Idea"));
  $("#newPageBtn").addEventListener("click", () => openPageDialog());
  $("#pageForm").addEventListener("submit", savePage);
  $("#rebalanceBtn").addEventListener("click", () => {
    state.projects.sort((a, b) => priorityScore(b.priority) - priorityScore(a.priority) || a.progress - b.progress);
    saveState();
    render();
  });
  $("#exportBtn").addEventListener("click", exportData);
  $("#importInput").addEventListener("change", importData);
  $("#installAppBtn").addEventListener("click", async () => {
    if (!deferredInstallPrompt) {
      $("#installHelpDialog").showModal();
      return;
    }
    deferredInstallPrompt.prompt();
    const choice = await deferredInstallPrompt.userChoice;
    if (choice.outcome === "accepted") $("#installAppBtn").hidden = true;
    deferredInstallPrompt = null;
  });
  document.body.addEventListener("click", (event) => {
    const editButton = event.target.closest("[data-edit-project]");
    if (editButton) openProjectDialog(editButton.dataset.editProject);
    const editPageButton = event.target.closest("[data-edit-page]");
    if (editPageButton) openPageDialog(editPageButton.dataset.editPage);
    const completeButton = event.target.closest("[data-complete]");
    if (completeButton) completeItem(completeButton.dataset.complete);
  });
}

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, Number.isFinite(value) ? value : min));
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (char) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  })[char]);
}

function escapeAttribute(value) {
  return escapeHtml(value).replace(/`/g, "&#096;");
}

function isWebUrl(value) {
  try {
    const url = new URL(String(value));
    return (url.protocol === "https:" || url.protocol === "http:") &&
      !["localhost", "127.0.0.1"].includes(url.hostname);
  } catch {
    return false;
  }
}

let deferredInstallPrompt = null;

function setupPwa() {
  const installButton = $("#installAppBtn");
  const isStandalone = window.matchMedia("(display-mode: standalone)").matches || navigator.standalone === true;
  if (isStandalone || location.protocol === "file:") installButton.hidden = true;

  window.addEventListener("beforeinstallprompt", (event) => {
    event.preventDefault();
    deferredInstallPrompt = event;
  });
  window.addEventListener("appinstalled", () => {
    installButton.hidden = true;
    deferredInstallPrompt = null;
  });

  if ("serviceWorker" in navigator && location.protocol !== "file:") {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("./service-worker.js", { scope: "./" }).catch(() => {});
    }, { once: true });
  }
}

bindEvents();
setupPwa();
render();
