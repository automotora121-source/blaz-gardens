import type { IconName, Img } from "@/config/types";

export type Project = {
  slug: string;
  title: string;
  category: string;
  summary: string;
  description: string;
  coverImage: Img;
  /** object-position CSS de la portada (ej. "center 70%") */
  coverPosition?: string;
  /** "Sobre el proyecto" */
  introParagraphs: string[];
  /** "El trabajo realizado" */
  workParagraphs: string[];
  details: { label: string; value: string; icon: IconName }[];
  scopeItems?: { title: string; description?: string; icon: IconName }[];
  /** Todas las fotos del proyecto, incluida la portada */
  gallery: Img[];
  metadata: { title: string; description: string };
  /** Reel de Instagram (opcional): si falta, no se muestra la sección de video */
  instagramReel?: string;
};

type Base = Omit<Project, "description" | "metadata">;

function project(p: Base): Project {
  return {
    ...p,
    description: p.summary,
    metadata: { title: `${p.title} | BLAZ Gardens`, description: p.summary },
  };
}

const P = "/blaz/proyectos/proyecto-";
const foto = (name: string, alt: string): Img => ({ src: `${P}${name}`, alt });

// Todas las fotos, por proyecto, en el orden en que se muestran en la galería
const fotos = {
  jardinCero: [
    foto("jardin-cero-01-antes", "Terreno de tierra preparado junto al muro de ladrillos calados, antes de colocar el césped"),
    foto("jardin-cero-02-trabajo", "Integrante del equipo trabajando la tierra del jardín con una pala"),
    foto("jardin-cero-03-panes", "Panes de césped colocados junto al terreno de tierra, con una carretilla al costado"),
    foto("jardin-cero-04-terminado", "Jardín terminado con césped parejo junto a un muro de ladrillos calados"),
    foto("jardin-cero-05-riego", "Aspersor regando el césped recién colocado"),
  ],
  cantero: [
    foto("cantero-01-durante", "Cantero con borde curvo de adoquines blancos y arbustos, durante el trabajo"),
    foto("cantero-02-terminado", "Cantero terminado junto a una pared de ladrillos, con borde curvo de adoquines y plantas"),
  ],
  canteros: [
    foto("canteros-entrada-01-antes", "Cantero de entrada antes del trabajo, con el césped sin plantas"),
    foto("canteros-entrada-02-despues", "Cantero de entrada después del trabajo, con plantas altas y bojes redondeados"),
  ],
  pino: [
    foto("pino-01-antes", "Pino cubierto por una enredadera de gran porte, con una persona trabajando en el tronco"),
    foto("pino-02-poda", "Copa del pino durante la poda, con la enredadera seca debajo"),
    foto("pino-03-despues", "Pino después de la poda, con el tronco limpio y la copa liberada"),
  ],
  riego: [
    foto("riego-cesped-01-valvulas", "Caja de válvulas del riego con cañerías negras y conexiones azules, abierta en la tierra"),
    foto("riego-cesped-02-aspersor", "Aspersor emergente funcionando sobre la tierra preparada"),
    foto("riego-cesped-03-panes", "Integrante del equipo colocando panes de césped sobre la tierra nivelada"),
    foto("riego-cesped-04-cesped", "Césped recién colocado junto a un muro, con un poste en primer plano"),
  ],
};

export const projects: Project[] = [
  project({
    slug: "jardin-desde-cero",
    instagramReel: "https://www.instagram.com/reel/DaTCJukicsj/",
    coverImage: fotos.jardinCero[3],
    coverPosition: "center 20%",
    gallery: fotos.jardinCero,
    title: "Jardín desde cero",
    category: "Jardín nuevo y riego",
    summary: "Armamos un jardín desde cero: riego, preparación del terreno, pasto Axonopus y una línea de Eugenias junto al muro.",
    introParagraphs: [
      "Empezamos este jardín desde cero. Antes de plantar instalamos el sistema de riego y preparamos el terreno para que todo lo que viniera después tuviera una buena base.",
      "Retiramos el material que estaba en mal estado, incorporamos tierra abonada y nivelamos la superficie.",
      "Empezar de cero permite pensar el jardín completo antes de plantar: por dónde pasa el riego, cómo queda el terreno y qué lugar ocupa cada planta.",
    ],
    workParagraphs: [
      "Colocamos pasto Axonopus y plantamos una línea de Eugenias junto al muro, que acompaña el borde del jardín y lo ordena.",
      "Para terminar, probamos cada aspersor para confirmar que el riego funcionara como debía.",
      "Dejar el riego instalado desde el principio y una base bien nivelada ayuda a que el césped crezca parejo y el jardín quede listo para disfrutar, con las Eugenias marcando el límite junto al muro.",
    ],
    details: [
      { label: "Tipo de trabajo", value: "Jardín desde cero", icon: "sprout" },
      { label: "Césped", value: "Axonopus", icon: "leaf" },
      { label: "Plantas", value: "Eugenias junto al muro", icon: "tree" },
      { label: "Riego", value: "Sistema con aspersores", icon: "drop" },
    ],
    scopeItems: [
      { title: "Instalación del sistema de riego", icon: "drop" },
      { title: "Retiro de material en mal estado", icon: "truck" },
      { title: "Tierra abonada y nivelación", icon: "layers" },
      { title: "Pasto Axonopus", icon: "grid" },
      { title: "Línea de Eugenias junto al muro", icon: "tree" },
      { title: "Prueba de cada aspersor", icon: "check" },
    ],
  }),
  project({
    slug: "cantero-con-adoquines",
    coverImage: fotos.cantero[1],
    coverPosition: "center 55%",
    gallery: fotos.cantero,
    title: "Cantero con adoquines",
    category: "Reforma de cantero",
    summary: "Reformamos un cantero con líneas onduladas en adoquines y lo plantamos con agapantos, boj, cufeas y lavandas.",
    introParagraphs: [
      "Reformamos este cantero para darle una forma propia, con un diseño de líneas onduladas marcadas en adoquines.",
      "Las curvas le dan movimiento al espacio y enmarcan las plantas que sumamos en la reforma.",
      "El borde de adoquines separa el cantero del césped y deja la forma bien definida a la vista, además de ordenar el espacio de las plantas.",
    ],
    workParagraphs: [
      "Combinamos agapantos, boj, cufeas y lavandas para sumar distintas formas y texturas dentro del mismo diseño.",
      "El resultado es un jardín equilibrado y de bajo mantenimiento, para disfrutar sin cuidados constantes.",
      "Para quienes quieren un jardín prolijo sin dedicarle tiempo todos los días, un cantero bien pensado desde el diseño es una buena solución.",
    ],
    details: [
      { label: "Tipo de trabajo", value: "Reforma de cantero", icon: "sprout" },
      { label: "Diseño", value: "Líneas onduladas en adoquines", icon: "compass" },
      { label: "Plantas", value: "Agapantos, boj, cufeas y lavandas", icon: "leaf" },
      { label: "Mantenimiento", value: "Bajo", icon: "clock" },
    ],
    scopeItems: [
      { title: "Reforma del cantero", icon: "layers" },
      { title: "Líneas onduladas en adoquines", icon: "grid" },
      { title: "Agapantos y boj", icon: "leaf" },
      { title: "Cufeas y lavandas", icon: "sprout" },
    ],
  }),
  project({
    slug: "transformacion-de-canteros",
    coverImage: fotos.canteros[1],
    coverPosition: "center 60%",
    gallery: fotos.canteros,
    title: "Transformación de canteros",
    category: "Canteros y césped",
    summary: "Rehicimos un cantero desde cero, recuperamos otro con nuevo pasto y creamos espacios con Dietes y boj.",
    introParagraphs: [
      "Transformamos los canteros de este jardín, trabajando cada uno según lo que necesitaba.",
      "Uno lo rehicimos desde cero y otro lo recuperamos con una nueva colocación de pasto.",
      "Cada cantero tenía un punto de partida distinto, por eso no aplicamos la misma solución en todos: en uno convenía rehacer y en otro alcanzaba con recuperar lo que ya estaba.",
    ],
    workParagraphs: [
      "En los nuevos espacios sumamos Dietes y boj, dos plantas que aportan forma y verde al conjunto.",
      "El resultado son canteros renovados y prolijos, que vuelven a darle presencia al jardín.",
      "Renovar los canteros cambia la imagen de todo el jardín: con formas más claras y plantas que acompañan, el espacio se ve cuidado de un vistazo.",
    ],
    details: [
      { label: "Tipo de trabajo", value: "Transformación de canteros", icon: "sprout" },
      { label: "Plantas", value: "Dietes y boj", icon: "leaf" },
      { label: "Césped", value: "Nueva colocación", icon: "grid" },
      { label: "Canteros", value: "Uno nuevo y otro recuperado", icon: "layers" },
    ],
    scopeItems: [
      { title: "Cantero rehecho desde cero", icon: "layers" },
      { title: "Recuperación de cantero", icon: "sprout" },
      { title: "Nueva colocación de pasto", icon: "grid" },
      { title: "Nuevos espacios con Dietes y boj", icon: "leaf" },
    ],
  }),
  project({
    slug: "poda-y-puesta-a-punto-de-pino",
    instagramReel: "https://www.instagram.com/reel/DdMB-HciKf0/",
    coverImage: fotos.pino[2],
    coverPosition: "center 20%",
    gallery: fotos.pino,
    title: "Poda y puesta a punto de pino",
    category: "Poda de árboles",
    summary: "Poda y limpieza de un pino que estaba asfixiado por una enredadera de gran porte.",
    introParagraphs: [
      "Este pino estaba asfixiado por una enredadera de gran porte que cubría gran parte del árbol.",
      "Una enredadera de gran porte puede cubrir el árbol por completo, quitarle luz y dificultar que circule el aire entre las ramas, y con el tiempo eso afecta su salud.",
    ],
    workParagraphs: [
      "Retiramos la enredadera que cubría gran parte del árbol, hicimos la poda correspondiente y lo liberamos para favorecer su desarrollo, mejorar la ventilación y la entrada de luz.",
      "Un buen mantenimiento a tiempo ayuda a conservar la salud y la seguridad de los árboles.",
      "El trabajo se hizo en altura, sobre el propio árbol, y al terminar el pino quedó limpio y con la copa despejada.",
    ],
    details: [
      { label: "Tipo de trabajo", value: "Poda y limpieza de árbol", icon: "tree" },
      { label: "Trabajo", value: "Poda en altura", icon: "scissors" },
    ],
    scopeItems: [
      { title: "Retiro de enredadera", icon: "leaf" },
      { title: "Poda en altura", icon: "scissors" },
      { title: "Limpieza del árbol", icon: "check" },
    ],
  }),
  project({
    slug: "sistema-de-riego-y-colocacion-de-cesped",
    instagramReel: "https://www.instagram.com/reel/Dfu4hiRi97F/",
    coverImage: fotos.riego[3],
    coverPosition: "center 40%",
    gallery: fotos.riego,
    title: "Sistema de riego y colocación de césped",
    category: "Riego y césped",
    summary: "Instalación de riego automático, preparación del terreno y colocación de césped en panes.",
    introParagraphs: [
      "Instalamos el sistema de riego con su caja de válvulas y aspersores emergentes, y probamos cada uno antes de cerrar.",
      "Un riego automático bien instalado reparte el agua en el jardín sin depender de regar a mano, y la caja de válvulas concentra las conexiones en un solo punto.",
    ],
    workParagraphs: [
      "Después preparamos y nivelamos el terreno y colocamos el césped en panes para un acabado parejo y natural.",
      "Probar cada aspersor antes de cerrar permite ajustar lo que haga falta a tiempo, y la nivelación previa ayuda a que los panes apoyen parejos y el césped se vea uniforme.",
    ],
    details: [
      { label: "Tipo de trabajo", value: "Riego automático y césped", icon: "drop" },
      { label: "Riego", value: "Caja de válvulas y aspersores emergentes", icon: "wrench" },
      { label: "Césped", value: "En panes", icon: "grid" },
    ],
    scopeItems: [
      { title: "Instalación de riego automático", icon: "drop" },
      { title: "Caja de válvulas y aspersores", icon: "wrench" },
      { title: "Preparación y nivelación del terreno", icon: "layers" },
      { title: "Colocación de panes de césped", icon: "grid" },
    ],
  }),
];

export const PROJECTS_PER_PAGE = 6;
export const projectPageCount = () => Math.max(1, Math.ceil(projects.length / PROJECTS_PER_PAGE));
export const projectsPath = (page: number) => (page <= 1 ? "/proyectos" : `/proyectos/pagina/${page}`);

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
