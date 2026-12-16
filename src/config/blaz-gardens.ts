import type { Review, SiteConfig } from "./types";
import { projects } from "@/data/projects";
import { services } from "@/data/services";

const CTA = "Consultas y presupuestos sin costo";

// Reseñas de prueba: salen de .env.local (fuera de git) y solo con `npm run dev`
const resenasDePrueba: Review[] =
  process.env.NODE_ENV === "development" ? JSON.parse(process.env.NEXT_PUBLIC_RESENAS_PRUEBA || "[]") : [];

export const blazGardens: SiteConfig = {
  brand: {
    name: "BLAZ Gardens",
    logoText: "BLAZ",
    tagline: "Gardens",
    // logo: completo (footer). logoEmblema: sin "Gardens", para que se lea en el navbar
    logo: { src: "/marca/logo.png", alt: "Logo de BLAZ Gardens" },
    logoEmblema: "/marca/logo-emblema.png",
    // Pegar la URL completa de cada red. Mientras esté vacía, el ícono no se muestra.
    instagram: { handle: "@blaz_gardens", url: "https://www.instagram.com/blaz_gardens/" },
    tiktok: { handle: "@blaz.gardens", url: "" }, // https://www.tiktok.com/@blaz.gardens (confirmar)
    facebook: { handle: "BLAZ Gardens", url: "" },
    location: "Trabajamos en Uruguay",
    phone: { display: "+598 91 961 959", href: "tel:+59891961959" },
  },

  meta: {
    title: "BLAZ Gardens | Jardinería y paisajismo en Uruguay",
    description: "Jardinería y paisajismo en Uruguay: mantenimiento, decks y mantenimiento de jardines para empresas. Consultas y presupuestos sin costo.",
    lang: "es-UY",
  },

  // url: dominio pendiente. Completarlo (ej. "https://midominio.uy") antes de activar indexar.
  seo: { indexar: false, url: "" },

  theme: {
    background: "#ffffff",
    surface: "#f4f6f0",
    surfaceAlt: "#e4ebdd",
    card: "#ffffff",
    border: "#d3ddcb",
    text: "#0c0f0c", // negro
    muted: "#4c574d",
    accent: "#3d741f", // verde hoja
    accentHover: "#2f5c17",
    accentLight: "#a8d672",
    overlay: "#0d2418",
    onImage: "#ffffff",
    onAccent: "#ffffff",
    footer: "#12301f", // verde bosque
    onFooter: "#ffffff",
    onFooterMuted: "#c6d6c8",
  },

  whatsapp: {
    number: "59891961959",
    display: "+598 91 961 959",
    buttonLabel: "Presupuesto sin costo",
    floatingAriaLabel: "Consultá por WhatsApp",
    floating: {
      pillLabel: "Hablemos de tu jardín",
      bubbleText: "",
      bubbleCloseLabel: "Cerrar mensaje",
      bubbleDelaySeconds: 8,
      showAfterScroll: -1, // visible desde que carga la página
    },
    messages: {
      general: "Hola, vi la página de BLAZ Gardens y quiero pedir un presupuesto.",
      floating: "Hola, vi la página de BLAZ Gardens y quiero hacer una consulta.",
      product: "Hola, quiero consultar por {producto}.",
      business: "Hola, quiero un presupuesto de mantenimiento para mi empresa.",
    },
  },

  nav: {
    ariaLabel: "Principal",
    servicios: "Servicios",
    trabajos: "Proyectos",
    nosotros: "Nosotros",
    empresas: "Empresas",
    contacto: "Contacto",
    menuOpenLabel: "Abrir menú",
    menuCloseLabel: "Cerrar menú",
  },

  sections: {
    header: true,
    hero: true,
    marquee: true,
    clients: false,
    categories: true,
    gallery: true,
    whyUs: true,
    kpis: false,
    reviews: true,
    contact: true,
    footer: true,
    floatingWhatsapp: true,
  },

  marquee: { items: [CTA, "Jardinería y paisajismo en Uruguay"], durationSeconds: 60 },

  // Logos de empresas clientes: agregar { name, visible: true, logo: { src, width, height } }.
  // Mientras no haya ninguno visible, la tira no se muestra.
  clients: { title: "Empresas que confían en nosotros", items: [] },

  hero: {
    title: "Transformamos y cuidamos tus",
    highlight: "espacios verdes",
    subtitle: "Tu jardín, nuestro compromiso. Calidad, experiencia y pasión por lo verde.",
    fotos: [{ src: "/blaz/hero-blaz", alt: "Jardín con césped, cantero de borde ondulado, lavandas y agapantos junto a una casa" }],
    dotLabel: "Ver foto {n}",
    cta: CTA,
    secondaryCta: { label: "Ver servicios", href: "#servicios" },
  },

  categories: { title: "", cardCta: "", items: [] },

  companyIntro: {
    title: "Tu jardín, nuestro compromiso",
    text: "Somos BLAZ Gardens: hacemos jardinería y paisajismo en Uruguay. Desde el mantenimiento de todos los días hasta un jardín nuevo desde cero, trabajamos para que tu espacio verde se vea prolijo y se disfrute.",
    highlight: "Calidad, experiencia y pasión por lo verde",
  },

  servicesPreview: {
    title: "Servicios",
    intro: "",
    items: services.map((service) => ({
      name: service.title,
      description: service.summary,
      href: `/servicios/${service.slug}`,
      image: service.intro.image,
    })),
  },

  sectors: { title: "", intro: "", items: [] },

  featuredProjects: {
    title: "Proyectos",
    intro: "Algunos de los jardines y canteros en los que trabajamos.",
    background: { src: "", alt: "" },
    // Proyectos que se muestran en la home, en este orden (el resto está en /proyectos)
    items: ["jardin-desde-cero", "poda-y-puesta-a-punto-de-pino", "sistema-de-riego-y-colocacion-de-cesped"]
      .map((slug) => projects.find((project) => project.slug === slug))
      .filter((project) => project !== undefined)
      .map((project) => ({
      name: project.title,
      type: project.category,
      href: `/proyectos/${project.slug}`,
      image: project.coverImage,
      position: project.coverPosition,
    })),
  },

  businessServices: {
    title: "Servicios para empresas",
    text: "Mantenimiento periódico de espacios verdes para empresas, edificios, comercios y complejos, con planes a medida.",
    points: ["Mantenimiento programado", "Un responsable de contacto", "Presupuesto según el espacio y la frecuencia", "Facturación para empresas"],
    cta: "Pedí presupuesto para tu empresa",
  },

  empresasPage: {
    metaTitle: "Mantenimiento de espacios verdes para empresas | BLAZ Gardens",
    metaDescription: "Mantenimiento periódico de espacios verdes para empresas, edificios, comercios y complejos en Uruguay, con planes a medida. Presupuesto sin costo.",
    heroTitle: "Mantenimiento de espacios verdes para empresas",
    heroText: "Planes a medida para empresas, edificios, comercios y complejos.",
    cta: "Pedí un presupuesto para tu empresa",
    forWhomTitle: "Para quién",
    forWhom: [
      { title: "Empresas y oficinas", text: "Espacios verdes cuidados para el lugar donde trabajás.", icon: "layers" },
      { title: "Edificios y consorcios", text: "Mantenimiento de los espacios verdes de uso común.", icon: "home" },
      { title: "Comercios", text: "Un frente y un entorno verde siempre prolijos.", icon: "grid" },
      { title: "Complejos y barrios", text: "Cuidado de los espacios verdes compartidos.", icon: "tree" },
    ],
    includesTitle: "Qué incluye",
    includes: [
      { title: "Mantenimiento periódico", slug: "mantenimiento-de-jardines", icon: "leaf" },
      { title: "Poda y cercos", slug: "poda-talas-y-cercos", icon: "scissors" },
      { title: "Riego", slug: "sistema-de-riego", icon: "drop" },
      { title: "Fumigación", slug: "fumigacion-y-control-de-plagas", icon: "spray" },
      { title: "Retiro de residuos", slug: "retiro-de-residuos", icon: "truck" },
      { title: "Colocación de césped", slug: "colocacion-de-panes-de-pasto", icon: "grid" },
    ],
    stepsTitle: "Cómo trabajamos",
    steps: [
      "Visita al lugar",
      "Propuesta según el espacio y la frecuencia",
      "Plan de mantenimiento programado",
      "Un responsable de contacto durante todo el servicio",
    ],
    whyTitle: "Por qué elegirnos",
    why: [
      { title: "Mantenimiento programado", text: "Un plan de trabajo ordenado para que el espacio esté siempre cuidado.", icon: "clock" },
      { title: "Un responsable de contacto", text: "Una sola persona a quien consultar durante todo el servicio.", icon: "check" },
      { title: "Presupuesto a medida", text: "Lo armamos según tu espacio y la frecuencia que necesites.", icon: "compass" },
      { title: "Facturación para empresas", text: "Trabajamos con facturación para empresas.", icon: "shield" },
    ],
    faqTitle: "Preguntas frecuentes para empresas",
    faq: [
      { question: "¿Cada cuánto hacen las visitas?", answer: "La frecuencia la definimos según tu espacio y lo que necesite. Armamos un plan de visitas programadas a medida." },
      { question: "¿Trabajan con contrato mensual?", answer: "Armamos planes de mantenimiento a medida. Escribinos y vemos juntos qué modalidad se ajusta mejor a tu espacio." },
      { question: "¿Facturan?", answer: "Sí, trabajamos con facturación para empresas." },
      { question: "¿Qué zonas cubren?", answer: "Trabajamos en Uruguay. Escribinos y te confirmamos si llegamos a tu zona." },
    ],
    finalTitle: "Pedí un presupuesto para tu empresa",
    finalText: "Contanos cómo es tu espacio y qué necesitás. Las consultas y los presupuestos son sin costo.",
  },

  faq: {
    title: "Preguntas frecuentes",
    items: [
      { question: "¿La consulta o el presupuesto tienen costo?", answer: "No. Las consultas y los presupuestos son sin costo." },
      { question: "¿Cómo pido un presupuesto?", answer: "Escribinos por WhatsApp al +598 91 961 959 y contanos qué necesitás para tu jardín." },
      { question: "¿Qué trabajos hacen?", answer: "Mantenimiento y arreglo de jardines, fumigación y control de plagas, poda, talas y cercos, retiro de residuos, colocación de panes de pasto, sistemas de riego e instalación y armado de decks." },
      { question: "¿Hacen mantenimiento de jardines para empresas?", answer: "Sí. Hacemos mantenimiento periódico de espacios verdes para empresas, edificios, comercios y complejos, con planes a medida." },
    ],
  },

  gallery: { title: "", items: [] },
  whyUs: { title: "", items: [] },
  kpisIntro: "",
  kpis: [],
  // Solo reseñas reales, copiadas tal cual las escribió cada cliente. Ejemplo de una:
  // { texto: "...", nombre: "Nombre I.", localidad: "Barrio", estrellas: 5, origen: "Google" },
  reviews: [...resenasDePrueba],
  reviewsSection: {
    title: "Lo que dicen nuestros clientes",
    cta: "Pedí tu presupuesto sin costo",
    starsLabel: "{n} de 5 estrellas",
    googleUrl: "", // link a la ficha de Google (pendiente)
    googleLabel: "Ver todas las reseñas en Google",
  },

  contact: {
    title: "Contanos sobre tu jardín",
    text: `${CTA}. Escribinos y contanos qué necesitás.`,
    foto: { src: "/blaz/servicios/servicio-mantenimiento-alt", alt: "Jardinero perfilando el césped junto a un camino de baldosas", position: "30% center" },
    form: {
      nameLabel: "Nombre",
      messageLabel: "¿Qué necesita tu jardín?",
      messagePlaceholder: "Ej: poda y limpieza de canteros",
      submit: "Enviar consulta por WhatsApp",
      requiredError: "Completá este campo",
      messageTemplate: "Hola, soy {nombre}. Quiero consultar por lo siguiente: {mensaje}",
    },
  },

  footer: {
    text: "Jardinería y paisajismo en Uruguay.",
    contactTitle: "Contacto",
    copyright: "© {year} {name}",
    shipping: CTA,
  },
};
