import type en from "./en";

/** Textos del portafolio en español (misma forma que en.ts) */
const es: typeof en = {
  meta: {
    title: "Diego Torres | Desarrollador Full Stack (React y Next.js)",
    description:
      "Desarrollador Full Stack especializado en React, Next.js y TypeScript. Fundador de Trendly Studio, un SaaS en producción con APIs de redes sociales, IA y suscripciones. Disponible para trabajo remoto.",
    ogTitle: "Diego Torres | Desarrollador Full Stack",
    ogDescription:
      "Desarrollador React y Next.js y fundador de Trendly Studio. Creo aplicaciones web rápidas y optimizadas para SEO. Disponible para trabajo remoto.",
    twitterDescription: "Desarrollador React y Next.js. Fundador de Trendly Studio. Disponible para trabajo remoto.",
    ogLocale: "es_PE",
    ogBadge: "Disponible para trabajo remoto",
  },
  nav: {
    items: [
      { title: "Sobre mí", url: "#about" },
      { title: "Experiencia", url: "#experience" },
      { title: "Trendly", url: "#featured" },
      { title: "Proyectos", url: "#projects" },
      { title: "Skills", url: "#skills" },
      { title: "Contacto", url: "#contact" },
    ],
    hireMe: "Contrátame",
    openMenu: "Abrir menú",
    backToTop: "Diego Torres, volver arriba",
    holidaysAlt: "Felices fiestas",
    language: "Idioma",
  },
  about: {
    available: "Disponible para roles remotos Full Stack / React",
    eyebrow: "Desarrollador Full Stack · Fundador de Trendly Studio",
    tagline: "Construyo productos web rápidos de principio a fin, y lanzo los míos.",
    intro: {
      before:
        "Desarrollador Full Stack especializado en React y Next.js. Diseñé, desarrollé y lancé ",
      after:
        ", un SaaS para publicar en varias redes sociales con IA, suscripciones y un modelo multiempresa con equipos. También he trabajado en remoto con clientes de EE. UU., logrando mejoras medibles en rendimiento, SEO y experiencia de usuario, además de un trabajo sólido en WordPress.",
    },
    downloadCv: "Descargar CV",
    cvFile: { href: "/CV-es.pdf", name: "Diego Torres Pacherres - CV.pdf" },
    contactMe: "Contáctame",
    founder: "Fundador",
    highlights: [
      { value: "1", label: "SaaS propio en producción con planes de pago" },
      { value: "5", label: "APIs de redes sociales integradas" },
      { value: "US · PE", label: "clientes, trabajando en remoto" },
      { value: "EN · ES", label: "productos y equipos bilingües" },
    ],
  },
  experience: {
    eyebrow: "Experiencia",
    title: { pre: "Dónde he ", hl: "entregado", post: "" },
    items: {
      trendly: {
        role: "Fundador y Desarrollador Full Stack",
        duration: "Oct 2026 – Actualidad",
        location: "Remoto · Perú",
        tasks: [
          "Diseñé, desarrollé y lancé un SaaS multiempresa con Next.js, React, TypeScript y Firebase, con acceso por roles (dueño, admin, editor, lector) aplicado en las reglas de seguridad de Firestore y en las rutas de la API",
          "Integré las APIs de OAuth y publicación de Facebook, Instagram, YouTube, LinkedIn y TikTok, con publicaciones programadas, renovación de tokens y las revisiones de apps de cada plataforma",
          "Implementé la facturación por suscripción con PayPal: webhooks, mejoras de plan inmediatas, bajadas y cancelaciones que mantienen el acceso hasta el fin del periodo pagado, y promociones por tiempo limitado",
          "Lancé la generación de textos e imágenes con IA (Gemini), con cupos mensuales por plan y un sistema de avisos por seguridad de contenido",
          "Entregué una web comercial bilingüe (EN/ES) con temas de temporada y SEO, correos transaccionales y un panel de administración interno aparte",
        ],
      },
      trainbeyond: {
        role: "Programador Web (Contratista)",
        duration: "Abr 2026 – Jul 2026",
        location: "Houston, TX · Remoto",
        tasks: [
          "Asumí un sitio web con bajo rendimiento y problemas de SEO sin resolver, y mejoré notablemente los Core Web Vitals, la velocidad de carga y la visibilidad en buscadores",
          "Diseñé y desarrollé desde cero nuevas secciones de industrias (Logística, Construcción, Manufactura, Química, Petróleo y Gas)",
          "Construí módulos de capacitación interactivos como Emergency on Rig Site, Coil Tubing y Risks & Hazards, con 4 ejercicios prácticos por módulo",
          "Automaticé el despliegue a producción y resolví problemas críticos de los temas personalizados, mejorando el flujo de publicación",
        ],
      },
      dhmont: {
        role: "Programador Web",
        duration: "Oct 2025 – Actualidad",
        location: "Perú",
        tasks: [
          "Gestioné y mejoré 7 sitios web con graves problemas de rendimiento y SEO",
          "Rediseñé páginas clave, creé nuevas secciones y reduje mucho la cantidad de plugins para mejorar la velocidad y el mantenimiento",
          "Lideré la optimización completa de Bidmont Villa (web de hotel): gestioné campañas de Google Ads, configuré Google Analytics y aumenté el tráfico orgánico",
          "Implementé WooCommerce con pagos de OpenPay y migré con éxito varios sitios de Elementor a Gutenberg",
        ],
      },
      nhl: {
        role: "Desarrollador Full Stack",
        duration: "May 2025 – Ago 2025",
        location: "Perú",
        tasks: [
          "Lideré un pequeño equipo full stack a cargo de dos sitios en producción hechos con Next.js y Laravel",
          "Desarrollé nuevas secciones y corregí fallos críticos en el manejo de errores de las peticiones a la API",
          "Implementé el envío automático de correos con tareas programadas (cron)",
          "Configuré un despliegue continuo conectando GitHub con Hostinger, con publicaciones automáticas a producción desde una rama “production”",
        ],
      },
    },
  },
  featured: {
    eyebrow: "Producto destacado",
    title: { pre: "Mi propio SaaS, ", hl: "en producción y vendiendo", post: "" },
    description:
      "Llevé Trendly Studio de la idea a producción por mi cuenta: producto, diseño, código, pagos, revisiones de las plataformas y marketing.",
    watchVideo: "Ver el video promocional de Trendly Studio",
    videoTitle: "Video promocional de Trendly Studio",
    subtitle: "Publicación en varias redes sociales",
    badge: "SaaS en producción",
    logoAlt: "Logo de Trendly Studio",
    summary:
      "Una plataforma para que equipos y agencias creen, programen y publiquen contenido en cinco redes sociales desde un solo lugar, con textos e imágenes generados con IA.",
    features: [
      "Publicación en Facebook, Instagram, YouTube, LinkedIn y TikTok",
      "Calendario de contenido y publicaciones programadas",
      "Textos e imágenes generados con IA",
      "Equipos con roles y permisos",
      "Suscripciones con PayPal y promociones",
      "Producto bilingüe (EN / ES)",
    ],
    plans: ["Gratis", "Básico", "Premium"],
    perMonth: "/mes",
    visit: "Visitar Trendly Studio",
  },
  projects: {
    eyebrow: "Proyectos",
    title: { pre: "Trabajo para clientes y ", hl: "proyectos propios", post: "" },
    description: "Problemas reales, mi rol y qué cambió después de entregar.",
    problem: "Problema: ",
    role: "Rol: ",
    result: "Resultado: ",
    liveDemo: "Ver en vivo",
    preview: "vista previa",
    items: {
      bidmont: {
        problem:
          "La web del hotel tenía bajo rendimiento, un diseño desactualizado y poca visibilidad en línea, lo que afectaba al tráfico orgánico y a los resultados de las campañas de pago.",
        role: "Desarrollador Frontend y WordPress",
        result:
          "Rediseñé y optimicé todo el sitio, mejorando mucho el rendimiento y el SEO. Implementé WooCommerce con pagos de OpenPay, migré el sitio de Elementor a Gutenberg y gestioné Google Ads y Google Analytics para aumentar el tráfico orgánico y las oportunidades de conversión.",
      },
      trainbeyond: {
        problem: "El sitio existente tenía una estructura desactualizada, bajo rendimiento y un SEO débil.",
        role: "Desarrollador Web (Contratista remoto – EE. UU.)",
        result:
          "Rediseñé y optimicé páginas clave, mejoré los Core Web Vitals y el SEO, y entregué experiencias interactivas para una empresa estadounidense de petróleo y gas, trabajando en remoto en un equipo ágil.",
      },
      bantel: {
        problem:
          "La web principal de la empresa estaba hecha con WordPress + Elementor y tenía muy bajo rendimiento por exceso de plugins, cargas lentas y falta de optimización. También tenía problemas de contenido y estructura que afectaban a la experiencia de usuario y al SEO.",
        role: "Desarrollador Frontend y WordPress",
        result:
          "Rediseñé secciones clave del sitio, mejoré mucho el rendimiento quitando plugins innecesarios y optimicé la velocidad de carga. Creé nuevas secciones, actualicé el contenido según las necesidades del negocio, apliqué buenas prácticas de seguridad y copias de seguridad periódicas, y aseguré la integración correcta con Google Analytics.",
      },
      imageLibrary: {
        problem:
          "Los equipos de marketing tenían sus recursos desordenados y no contaban con una forma clara de planificar el contenido.",
        role: "Desarrollador Full Stack",
        result:
          "Construí una plataforma completa con colaboración en tiempo real y un calendario de contenido integrado, que mejora la organización y la eficiencia del trabajo de los equipos de marketing.",
      },
      fastPdf: {
        problem: "Las herramientas de PDF existentes eran lentas y poco fiables para editar en el día a día.",
        role: "Desarrollador Full Stack",
        result:
          "Desarrollé una herramienta de PDF rápida y renderizada en el servidor, con muy buenos Core Web Vitals y una experiencia de uso limpia.",
      },
    },
  },
  skills: {
    eyebrow: "Skills",
    title: { pre: "El ", hl: "stack", post: " con el que trabajo" },
    groups: {
      frontend: "Frontend",
      backend: "Backend y bases de datos",
      ai: "IA",
      saas: "SaaS e integraciones",
      cms: "CMS y marketing",
      tools: "Herramientas y DevOps",
    },
    names: {
      generativeAi: "IA generativa",
      claudeCode: "Claude Code (desarrollo asistido por IA)",
      socialApis: "APIs de Meta / TikTok / YouTube / LinkedIn",
      paypal: "Suscripciones con PayPal",
    },
  },
  contact: {
    eyebrow: "Contacto",
    title: { pre: "Trabajemos ", hl: "juntos", post: "" },
    description: "Disponible para roles remotos y proyectos freelance. Respondo en menos de 24 horas.",
    info: [
      { key: "location", label: "Ubicación", value: "Perú (UTC-5)" },
      { key: "work", label: "Modalidad", value: "Remoto, cualquier país · Español e inglés" },
      { key: "response", label: "Tiempo de respuesta", value: "Menos de 24 horas" },
    ],
    name: "Nombre",
    namePlaceholder: "Tu nombre",
    email: "Correo",
    emailPlaceholder: "tu@correo.com",
    message: "Mensaje",
    messagePlaceholder: "Cuéntame sobre tu proyecto o el puesto...",
    send: "Enviar mensaje",
    sending: "Enviando...",
    toastLoading: "Enviando mensaje...",
    toastSuccess: "Mensaje enviado. ¡Te contactaré pronto!",
    toastError: "Error",
    failed: "No se pudo enviar el mensaje",
    successBefore: "Mensaje enviado, gracias por escribir.",
    successAfter: "Te contactaré pronto.",
    errorBefore: "Algo salió mal. Inténtalo de nuevo en unos minutos o escríbeme por ",
    errorAfter: ".",
  },
  footer: {
    available: "Disponible para trabajar",
    title: { pre: "Construyamos algo ", hl: "genial", post: " juntos." },
    rights: "Todos los derechos reservados.",
    founderOf: "Fundador de ",
  },
};

export default es;
