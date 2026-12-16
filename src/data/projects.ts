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
  introTitle: string;
  introParagraphs: string[];
  introImage: Img;
  workTitle: string;
  workParagraphs: string[];
  /** Si falta, la sección del trabajo se muestra solo con texto */
  workImage?: Img;
  details: { label: string; value: string; icon: IconName }[];
  scopeItems?: { title: string; description?: string; icon: IconName }[];
  gallery: Img[];
  metadata: { title: string; description: string };
};

type Base = Omit<Project, "description" | "introTitle" | "gallery" | "metadata"> & { gallery?: Img[] };

function project(p: Base): Project {
  return {
    ...p,
    description: p.summary,
    introTitle: "Sobre el proyecto",
    gallery: p.gallery ?? [],
    metadata: { title: `${p.title} | BLAZ Gardens`, description: p.summary },
  };
}

const P = "/blaz/proyectos/proyecto-";
const foto = (name: string, alt: string, position?: string): Img => ({ src: `${P}${name}`, alt, position });

export const projects: Project[] = [
  project({
    slug: "jardin-desde-cero",
    coverImage: foto("jardin-cero-04-terminado", "Jardín terminado con césped parejo junto a un muro de ladrillos calados", "center 20%"),
    coverPosition: "center 20%",
    introImage: foto("jardin-cero-01-antes", "Terreno de tierra preparado junto al muro de ladrillos calados, antes de colocar el césped", "center 25%"),
    workImage: foto("jardin-cero-02-trabajo", "Integrante del equipo trabajando la tierra del jardín con una pala", "center 50%"),
    title: "Jardín desde cero",
    category: "Jardín nuevo y riego",
    summary: "Armamos un jardín desde cero: riego, preparación del terreno, pasto Axonopus y una línea de Eugenias junto al muro.",
    introParagraphs: [
      "Empezamos este jardín desde cero. Antes de plantar instalamos el sistema de riego y preparamos el terreno para que todo lo que viniera después tuviera una buena base.",
      "Retiramos el material que estaba en mal estado, incorporamos tierra abonada y nivelamos la superficie.",
    ],
    workTitle: "El trabajo realizado",
    workParagraphs: [
      "Colocamos pasto Axonopus y plantamos una línea de Eugenias junto al muro, que acompaña el borde del jardín y lo ordena.",
      "Para terminar, probamos cada aspersor para confirmar que el riego funcionara como debía.",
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
    gallery: [
      foto("jardin-cero-03-panes", "Panes de césped colocados junto al terreno de tierra, con una carretilla al costado", "center 35%"),
      foto("jardin-cero-05-riego", "Aspersor regando el césped recién colocado", "center 85%"),
    ],
  }),
  project({
    slug: "cantero-con-adoquines",
    coverImage: foto("cantero-02-terminado", "Cantero terminado junto a una pared de ladrillos, con borde curvo de adoquines y plantas", "center 55%"),
    coverPosition: "center 55%",
    introImage: foto("cantero-01-durante", "Cantero con borde curvo de adoquines blancos y arbustos, durante el trabajo", "center 45%"),
    workImage: foto("cantero-01-durante", "Borde de adoquines blancos del cantero, con palas apoyadas en la tierra durante el trabajo", "center 90%"),
    title: "Cantero con adoquines",
    category: "Reforma de cantero",
    summary: "Reformamos un cantero con líneas onduladas en adoquines y lo plantamos con agapantos, boj, cufeas y lavandas.",
    introParagraphs: [
      "Reformamos este cantero para darle una forma propia, con un diseño de líneas onduladas marcadas en adoquines.",
      "Las curvas le dan movimiento al espacio y enmarcan las plantas que sumamos en la reforma.",
    ],
    workTitle: "El trabajo realizado",
    workParagraphs: [
      "Combinamos agapantos, boj, cufeas y lavandas para sumar distintas formas y texturas dentro del mismo diseño.",
      "El resultado es un jardín equilibrado y de bajo mantenimiento, para disfrutar sin cuidados constantes.",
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
    coverImage: foto("canteros-entrada-02-despues", "Cantero de entrada después del trabajo, con plantas altas y bojes redondeados", "center 60%"),
    coverPosition: "center 60%",
    introImage: foto("canteros-entrada-01-antes", "Cantero de entrada antes del trabajo, con el césped sin plantas", "center 85%"),
    title: "Transformación de canteros",
    category: "Canteros y césped",
    summary: "Rehicimos un cantero desde cero, recuperamos otro con nuevo pasto y creamos espacios con Dietes y boj.",
    introParagraphs: [
      "Transformamos los canteros de este jardín, trabajando cada uno según lo que necesitaba.",
      "Uno lo rehicimos desde cero y otro lo recuperamos con una nueva colocación de pasto.",
    ],
    workTitle: "El trabajo realizado",
    workParagraphs: [
      "En los nuevos espacios sumamos Dietes y boj, dos plantas que aportan forma y verde al conjunto.",
      "El resultado son canteros renovados y prolijos, que vuelven a darle presencia al jardín.",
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
    coverImage: foto("pino-03-despues", "Pino después de la poda, con el tronco limpio y la copa liberada", "center 20%"),
    coverPosition: "center 20%",
    introImage: foto("pino-01-antes", "Pino cubierto por una enredadera de gran porte, con una persona trabajando en el tronco", "center 35%"),
    workImage: foto("pino-02-poda", "Copa del pino durante la poda, con la enredadera seca debajo", "center 30%"),
    title: "Poda y puesta a punto de pino",
    category: "Poda de árboles",
    summary: "Poda y limpieza de un pino que estaba asfixiado por una enredadera de gran porte.",
    introParagraphs: [
      "Este pino estaba asfixiado por una enredadera de gran porte que cubría gran parte del árbol.",
    ],
    workTitle: "El trabajo realizado",
    workParagraphs: [
      "Retiramos la enredadera que cubría gran parte del árbol, hicimos la poda correspondiente y lo liberamos para favorecer su desarrollo, mejorar la ventilación y la entrada de luz.",
      "Un buen mantenimiento a tiempo ayuda a conservar la salud y la seguridad de los árboles.",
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
    coverImage: foto("riego-cesped-04-cesped", "Césped recién colocado junto a un muro, con un poste en primer plano", "center 40%"),
    coverPosition: "center 40%",
    introImage: foto("riego-cesped-01-valvulas", "Caja de válvulas del riego con cañerías negras y conexiones azules, abierta en la tierra", "center 50%"),
    workImage: foto("riego-cesped-03-panes", "Integrante del equipo colocando panes de césped sobre la tierra nivelada", "center 40%"),
    title: "Sistema de riego y colocación de césped",
    category: "Riego y césped",
    summary: "Instalación de riego automático, preparación del terreno y colocación de césped en panes.",
    introParagraphs: [
      "Instalamos el sistema de riego con su caja de válvulas y aspersores emergentes, y probamos cada uno antes de cerrar.",
    ],
    workTitle: "El trabajo realizado",
    workParagraphs: [
      "Después preparamos y nivelamos el terreno y colocamos el césped en panes para un acabado parejo y natural.",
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
    gallery: [
      foto("riego-cesped-02-aspersor", "Aspersor emergente funcionando sobre la tierra preparada", "center 70%"),
    ],
  }),
];

export const PROJECTS_PER_PAGE = 6;
export const projectPageCount = () => Math.max(1, Math.ceil(projects.length / PROJECTS_PER_PAGE));
export const projectsPath = (page: number) => (page <= 1 ? "/proyectos" : `/proyectos/pagina/${page}`);

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
