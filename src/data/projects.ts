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
  workImage: Img;
  details: { label: string; value: string; icon: IconName }[];
  scopeItems?: { title: string; description?: string; icon: IconName }[];
  gallery: Img[];
  metadata: { title: string; description: string };
};

type Base = Omit<Project, "description" | "introTitle" | "gallery" | "metadata">;

function project(p: Base): Project {
  return {
    ...p,
    description: p.summary,
    introTitle: "Sobre el proyecto",
    gallery: [],
    metadata: { title: `${p.title} | BLAZ Gardens`, description: p.summary },
  };
}

// Imágenes ilustrativas (las mismas de los servicios) hasta tener fotos reales de cada trabajo
const image = (name: string, alt: string): Img => ({ src: `/blaz/servicios/servicio-${name}`, alt });
const fotos = {
  cantero: image("arreglo-de-jardines", "Cantero con borde ondulado de adoquines, lavandas, agapantos y arbustos redondeados"),
  borde: image("mantenimiento", "Jardinero recortando el borde del césped junto a un cantero con agapantos"),
  camino: image("mantenimiento-alt", "Jardinero perfilando el césped junto a un camino de baldosas"),
  panes: image("panes-de-pasto", "Manos con guantes colocando un pan de pasto sobre la tierra preparada"),
  riego: image("riego", "Aspersor regando el césped de un jardín con lavandas al fondo"),
  poda: image("poda", "Manos con guantes podando una rama junto a un cerco vivo recortado"),
};

export const projects: Project[] = [
  project({
    slug: "jardin-desde-cero",
    coverImage: fotos.riego,
    introImage: fotos.panes,
    workImage: fotos.camino,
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
  }),
  project({
    slug: "cantero-con-adoquines",
    coverImage: fotos.cantero,
    introImage: fotos.borde,
    workImage: fotos.riego,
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
    coverImage: fotos.panes,
    introImage: fotos.borde,
    workImage: fotos.poda,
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
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
