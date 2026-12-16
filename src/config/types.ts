export type IconName =
  | "leaf"
  | "sprout"
  | "tree"
  | "scissors"
  | "drop"
  | "bug"
  | "spray"
  | "shield"
  | "truck"
  | "grid"
  | "layers"
  | "check"
  | "compass"
  | "clock"
  | "wrench"
  | "home"
  | "whatsapp"
  | "instagram"
  | "facebook"
  | "tiktok";

/** `position` = object-position CSS para ajustar el recorte */
export type Img = { src: string; alt: string; position?: string };

/** Foto del hero. `position` = object-position CSS (ej. "center 30%", "left center") */
export type HeroPhoto = Img;

export type Review = {
  texto: string;
  /** Nombre, o nombre e inicial del apellido */
  nombre: string;
  /** Barrio o ciudad */
  localidad?: string;
  estrellas?: 1 | 2 | 3 | 4 | 5;
  origen: "Google" | "Instagram" | "WhatsApp";
  /** Muestra la etiqueta "Prueba". Solo para ver el diseño en local */
  prueba?: boolean;
};

export type SiteConfig = {
  /** Datos del negocio */
  brand: {
    name: string;
    /** Texto del logo (navbar y footer). */
    logoText: string;
    tagline: string;
    /** Si logo es null se muestra el nombre en texto */
    logo: Img | null;
    /** Versión sin el nombre secundario, para espacios bajos (navbar) */
    logoEmblema?: string;
    /** Ícono opcional de la pestaña. */
    favicon?: string;
    instagram?: { handle: string; url: string };
    tiktok?: { handle: string; url: string };
    /** Si no hay URL, el dato no se muestra en Contacto */
    facebook?: { handle: string; url: string };
    location?: string;
    /** Dirección física. `country` es el código ISO (ej. "UY") */
    address?: { street: string; locality: string; region: string; postalCode: string; country: string; mapsUrl: string };
    phone?: { display: string; href: string };
    email?: { display: string; href: string };
  };

  /** Metadata / SEO */
  meta: {
    title: string;
    description: string;
    lang: string;
  };

  seo: {
    /** false = noindex/nofollow (sitio en construcción). true = indexable */
    indexar: boolean;
    /** Dominio público, sin barra final. NEXT_PUBLIC_SITE_URL lo pisa. */
    url: string;
  };

  /** Colores (se inyectan como variables CSS) */
  theme: {
    background: string;
    surface: string;
    surfaceAlt: string;
    /** Fondo de las cards (sobre las bandas blanca/gris) */
    card: string;
    border: string;
    text: string;
    muted: string;
    accent: string;
    accentHover: string;
    /** Acento más claro, para usar sobre fotos oscuras */
    accentLight: string;
    /** Capa oscura sobre fotos (hero, cards) y color del texto encima */
    overlay: string;
    onImage: string;
    /** Color del texto sobre botones de acento */
    onAccent: string;
    /** Footer oscuro (carbón), su texto y su texto secundario */
    footer: string;
    onFooter: string;
    onFooterMuted: string;
  };

  whatsapp: {
    /** Solo dígitos, con código de país. */
    number: string;
    /** Cómo se muestra el número en Contacto. */
    display: string;
    /** Texto del botón del header / flotante */
    buttonLabel: string;
    /** aria-label del botón flotante */
    floatingAriaLabel: string;
    /** Botón flotante */
    floating: {
      /** Texto de la píldora (solo desktop) */
      pillLabel: string;
      /** Globito que aparece una vez */
      bubbleText: string;
      bubbleCloseLabel: string;
      bubbleDelaySeconds: number;
      /** Px de scroll para que aparezca el botón */
      showAfterScroll: number;
    };
    /** Mensajes prearmados */
    messages: {
      general: string;
      floating: string;
      /** Se usa {producto} como variable en las cards */
      product: string;
      business: string;
    };
  };

  /** Textos de la navegación del header */
  nav: {
    ariaLabel: string;
    servicios: string;
    trabajos: string;
    nosotros: string;
    empresas: string;
    contacto: string;
    menuOpenLabel: string;
    menuCloseLabel: string;
  };

  /** Prender / apagar secciones */
  sections: {
    header: boolean;
    hero: boolean;
    marquee: boolean;
    clients: boolean;
    categories: boolean;
    gallery: boolean;
    whyUs: boolean;
    kpis: boolean;
    reviews: boolean;
    contact: boolean;
    footer: boolean;
    floatingWhatsapp: boolean;
  };

  /** Cinta que se desplaza bajo el hero (fondo = acento) */
  marquee: {
    items: string[];
    /** Segundos por vuelta completa (default 30; más alto = más lento) */
    durationSeconds?: number;
  };

  /** Tira de logos de clientes (se desliza sola, arriba de "Proyectos destacados") */
  clients: {
    title: string;
    /** Segundos por vuelta completa (más alto = más lento) */
    durationSeconds?: number;
    items: {
      name: string;
      /** false = no se muestra (ej. aún sin logo) */
      visible: boolean;
      /** width/height = tamaño en pantalla (px, escritorio) ya emparejado visualmente */
      logo?: { src: string; width: number; height: number };
    }[];
  };

  hero: {
    title: string;
    highlight: string; // parte del título resaltada con el acento
    subtitle: string;
    /** Una sola foto = fija. Varias = carrusel (crossfade). */
    fotos: HeroPhoto[];
    /** Segundos entre fotos (default 5) */
    intervalSeconds?: number;
    /** aria-label de los puntitos. {n} = número de foto */
    dotLabel: string;
    cta: string;
    secondaryCta?: { label: string; href: string };
  };

  categories: {
    title: string;
    /** Párrafo bajo el título (opcional; vacío = no se muestra) */
    intro?: string;
    cardCta: string;
    items: {
      name: string;
      description: string;
      image?: Img;
      /** object-position CSS de la foto en la card (ej. "30% center") */
      position?: string;
      /** Mensaje de WhatsApp propio; si falta usa whatsapp.messages.product */
      message?: string;
    }[];
  };

  companyIntro: {
    title: string;
    text: string;
    highlight: string;
  };

  servicesPreview: {
    title: string;
    intro: string;
    items: { name: string; description: string; href: string; image: Img }[];
  };

  sectors: {
    title: string;
    intro: string;
    items: { name: string; description: string; icon: IconName }[];
  };

  featuredProjects: {
    title: string;
    intro: string;
    background: Img;
    items: { name: string; type: string; href: string; image: Img; position?: string }[];
  };

  faq: {
    title: string;
    items: { question: string; answer: string }[];
  };

  gallery: {
    title: string;
    /** Párrafo bajo el título (opcional; vacío = no se muestra) */
    intro?: string;
    items: Img[];
  };

  whyUs: {
    title: string;
    /** Párrafo bajo el título (opcional; vacío = no se muestra) */
    intro?: string;
    items: { icon: IconName; title: string; text: string }[];
  };

  /** Franja de números (fondo = acento). Si valor tiene dígitos, se anima de 0 al valor */
  kpis: { valor: string; etiqueta: string }[];
  /** Párrafo sobre los números (opcional; vacío = no se muestra) */
  kpisIntro?: string;

  /** Reseñas reales de clientes. Si el array está vacío, la sección no se muestra. */
  reviews: Review[];
  reviewsSection: {
    title: string;
    /** Botón de WhatsApp al final */
    cta: string;
    starsLabel: string; // {n} = cantidad
    /** Link a la ficha de Google. Vacío = no se muestra */
    googleUrl: string;
    googleLabel: string;
  };

  /** Sección "Servicios para empresas" (antes de las preguntas frecuentes) */
  businessServices: {
    title: string;
    text: string;
    points: string[];
    cta: string;
  };

  /** Página /empresas */
  empresasPage: {
    metaTitle: string;
    metaDescription: string;
    heroTitle: string;
    heroText: string;
    cta: string;
    forWhomTitle: string;
    forWhom: { title: string; text: string; icon: IconName }[];
    includesTitle: string;
    /** `slug` = servicio al que enlaza; el texto sale del resumen de ese servicio */
    includes: { title: string; slug: string; icon: IconName }[];
    stepsTitle: string;
    steps: string[];
    whyTitle: string;
    why: { title: string; text: string; icon: IconName }[];
    faqTitle: string;
    faq: { question: string; answer: string }[];
    finalTitle: string;
    finalText: string;
  };

  contact: {
    title: string;
    text: string;
    /** Foto a sangre, columna izquierda */
    foto?: Img & { position?: string };
    form: {
      nameLabel: string;
      messageLabel: string;
      messagePlaceholder: string;
      submit: string;
      requiredError: string;
      /** Variables: {nombre} {mensaje} */
      messageTemplate: string;
    };
  };

  footer: {
    text: string;
    contactTitle: string;
    /** Variables: {year} {name} */
    copyright: string;
    shipping: string;
  };
};
