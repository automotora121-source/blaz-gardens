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

// Fotos reales pendientes: mientras tanto se muestra un espacio neutro con el color de la marca
// (el archivo no existe, así que <Photo> dibuja el fondo). Reemplazar por la foto real de cada trabajo.
const pendiente = (alt: string): Img => ({ src: "/blaz/proyectos/pendiente", alt });

export const projects: Project[] = [
  project({
    slug: "jardin-desde-cero",
    coverImage: pendiente("Foto del proyecto Jardín desde cero (pendiente)"),
    introImage: pendiente("Foto de la preparación del terreno (pendiente)"),
    workImage: pendiente("Foto de la prueba de aspersores (pendiente)"),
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
    coverImage: pendiente("Foto del proyecto Cantero con adoquines (pendiente)"),
    introImage: pendiente("Foto del cantero terminado (pendiente)"),
    workImage: pendiente("Foto del detalle de las curvas (pendiente)"),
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
    coverImage: pendiente("Foto del proyecto Transformación de canteros (pendiente)"),
    introImage: pendiente("Foto de los canteros terminados (pendiente)"),
    workImage: pendiente("Foto del cantero rehecho (pendiente)"),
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
