import type { IconName, Img } from "@/config/types";
import { getProject } from "./projects";

export type Service = {
  slug: string;
  title: string;
  summary: string;
  description: string;
  intro: { paragraphs: string[]; image: Img };
  included: { title: string; description: string; icon: IconName }[];
  editorial: { title: string; paragraphs: string[]; image?: Img };
  metadata: { title: string; description: string };
  /** Imagen para compartir; si falta se usa /og/servicios/<slug>.jpg */
  og?: string;
  /** Reel de Instagram (opcional): si falta, no se muestra la sección de video */
  instagramReel?: string;
};

const photo = (name: string, alt: string): Img =>
  // Un nombre que empieza con "/" es una ruta completa (foto compartida con un proyecto)
  ({ src: name.startsWith("/") ? name : `/blaz/servicios/servicio-${name}`, alt });

function service(
  slug: string,
  foto: string,
  alt: string,
  title: string,
  summary: string,
  paragraphs: string[],
  included: [string, string, IconName][],
  editorialTitle: string,
  editorialParagraphs: string[],
  instagramReel?: string,
): Service {
  return {
    slug,
    title,
    summary,
    description: summary,
    intro: { paragraphs: [summary, ...paragraphs], image: photo(foto, alt) },
    included: included.map(([t, description, icon]) => ({ title: t, description, icon })),
    editorial: { title: editorialTitle, paragraphs: editorialParagraphs },
    metadata: { title: `${title} | BLAZ Gardens`, description: summary },
    instagramReel,
  };
}

export const services: Service[] = [
  service("arreglo-de-jardines", "/blaz/proyectos/proyecto-cantero-02-terminado", "Cantero junto a una pared de ladrillos, con borde curvo de adoquines, bojes, lavandas y otras plantas", "Arreglo de jardines",
    "Diseño, renovación y embellecimiento de jardines.",
    ["Podemos renovar un cantero, recuperar un sector o armar un jardín desde cero, según lo que el espacio necesite."],
    [["Diseño", "Pensamos la disposición de plantas y espacios.", "compass"], ["Renovación", "Recuperamos canteros y sectores.", "sprout"], ["Embellecimiento", "Sumamos plantas y terminaciones.", "leaf"]],
    "Un jardín a tu medida", ["Partimos de cómo está hoy el espacio y de cómo te gustaría usarlo. Con eso armamos la propuesta.", "No hace falta rehacer todo para que un jardín cambie. A veces alcanza con renovar un cantero, recuperar un sector del césped o sumar plantas donde hay un espacio vacío.", "Contanos cuánto tiempo querés dedicarle al mantenimiento y qué plantas te gustan, para tenerlo en cuenta. Las consultas son sin costo."],
    "https://www.instagram.com/reel/Dbs9SzXioRY/"),
  service("colocacion-de-panes-de-pasto", "/blaz/proyectos/proyecto-riego-cesped-03-panes", "Integrante del equipo colocando panes de césped sobre la tierra nivelada", "Colocación de panes de pasto",
    "Instalación de pasto en panes para un acabado natural y uniforme.",
    ["Los panes de pasto permiten cubrir el terreno con un césped parejo desde la colocación."],
    [["Preparación", "El terreno se acondiciona antes de colocar.", "layers"], ["Colocación", "Instalamos los panes cuidando las uniones.", "grid"], ["Terminación", "Un acabado natural y uniforme.", "leaf"]],
    "La base hace la diferencia", ["Un buen resultado empieza por el terreno. Contanos en qué estado está y qué superficie querés cubrir.", "Antes de colocar los panes conviene retirar el material en mal estado, nivelar la superficie y mejorar la tierra si hace falta. Así el pasto tiene una base pareja donde asentarse.", "Después de la colocación, el riego es clave mientras el césped se afirma. Contanos cómo regás hoy y lo tenemos en cuenta."],
    "https://www.instagram.com/reel/DWr_VVcgsTt/"),
  service("mantenimiento-de-jardines", "mantenimiento-real", "Integrante del equipo con casco y protección auditiva trabajando sobre un cerco de plantas, con hojas secas en el suelo", "Mantenimiento de jardines",
    "Cuidado integral para que tu jardín luzca siempre perfecto.",
    ["Un jardín necesita atención constante. Nos ocupamos de él para que puedas disfrutarlo sin tener que estar pendiente de cada detalle."],
    [["Cuidado integral", "Miramos el jardín como un conjunto: césped, plantas y canteros.", "leaf"], ["Prolijidad", "Bordes, canteros y espacios ordenados.", "scissors"], ["Seguimiento", "Atención a lo que cada planta va necesitando.", "check"]],
    "Que se note el cuidado", ["Cada jardín es distinto. Contanos cómo es el tuyo y qué esperás de él, y te decimos cómo podemos cuidarlo.", "Un jardín cambia a lo largo del año: el césped crece, las plantas piden poda y los canteros se desordenan. Mantenerlo al día evita que las tareas se acumulen y que recuperarlo lleve más trabajo.", "Contanos qué tiene tu jardín, qué partes te preocupan y cómo te gusta verlo. Las consultas y los presupuestos son sin costo."]),
  service("poda-talas-y-cercos", "poda-real", "Integrante del equipo con casco, protector facial y motosierra podando un árbol junto a una pared", "Poda, talas y cercos",
    "Poda profesional, tala segura y construcción de cercos vivos.",
    ["Podar bien ordena el jardín y acompaña el crecimiento de las plantas. También hacemos talas y armamos cercos vivos."],
    [["Poda profesional", "Cortes pensados para cada especie.", "scissors"], ["Tala segura", "Retiro de árboles trabajando con cuidado.", "tree"], ["Cercos vivos", "Construcción de cercos con plantas.", "leaf"]],
    "Orden y seguridad", ["Contanos qué árboles, arbustos o cercos querés trabajar y coordinamos cómo hacerlo.", "La poda ayuda a ordenar las plantas y a que crezcan con mejor forma. Una tala, en cambio, requiere mirar bien el lugar y lo que hay alrededor antes de empezar.", "Si querés sumar privacidad o delimitar un espacio, un cerco vivo es una forma natural de hacerlo. Contanos qué tenés en mente; el presupuesto es sin costo."]),
  service("sistema-de-riego", "/blaz/servicios/servicio-riego-real", "Aspersor emergente regando el césped junto a un borde de baldosas", "Sistema de riego",
    "Instalación y mantenimiento de sistemas de riego eficientes y automatizados.",
    ["Un sistema de riego bien instalado hace que cada sector reciba agua sin depender de regar a mano."],
    [["Instalación", "Colocamos el sistema según tu jardín.", "drop"], ["Automatización", "Riego que funciona de forma programada.", "clock"], ["Mantenimiento", "Revisamos que siga funcionando bien.", "wrench"]],
    "Agua donde hace falta", ["Ya sea para instalarlo o para revisar el que tenés, escribinos y vemos qué necesita.", "Cada sector del jardín puede necesitar agua de forma distinta: el césped, los canteros y los cercos no siempre piden lo mismo. Por eso conviene mirar el espacio antes de definir dónde va cada aspersor.", "Si ya tenés riego y notás zonas secas, charcos o aspersores que no funcionan bien, consultanos. El presupuesto es sin costo."],
    "https://www.instagram.com/reel/DduUQVNh6Vd/"),
  service("instalacion-y-armado-de-decks", "decks", "Deck de madera recién barnizado sobre el césped, junto a un cerco de troncos", "Instalación y armado de decks", "Diseño y construcción de decks de madera para patios, piscinas y jardines.",
    ["Un deck bien armado convierte un patio, el borde de una piscina o un rincón del jardín en un lugar para quedarse. Nos ocupamos del diseño y de la construcción, de principio a fin.", "Lo pensamos junto con el resto del espacio verde para que el deck y el jardín se vean como un solo conjunto."],
    [["Diseño", "Pensamos el deck según el espacio y cómo querés usarlo.", "compass"], ["Construcción", "Armamos el deck de madera en tu patio, piscina o jardín.", "wrench"], ["Integración con el jardín", "El deck convive con el césped, los canteros y las plantas.", "leaf"]],
    "Pensado para tu espacio", ["Cada patio, piscina o jardín es distinto. Contanos dónde querés el deck y cómo pensás usarlo, y con eso armamos una propuesta.", "Las consultas y los presupuestos son sin costo: escribinos por WhatsApp y lo vemos."],
    "https://www.instagram.com/reel/Df0mgiLi8fh/"),
  service("fumigacion-y-control-de-plagas", "fumigacion", "Persona con máscara y guantes fumigando arbustos con una mochila pulverizadora", "Fumigación y control de plagas",
    "Protegemos tus plantas de plagas e insectos dañinos.",
    ["Las plagas pueden afectar el aspecto y la salud de las plantas. Si ves hojas dañadas o insectos, consultanos y vemos cómo actuar."],
    [["Fumigación", "Aplicación orientada a proteger tus plantas.", "spray"], ["Control de plagas", "Trabajo sobre insectos dañinos.", "bug"], ["Protección", "El objetivo es que tus plantas sigan sanas.", "shield"]],
    "Actuar a tiempo", ["Cuanto antes se detecta el problema, más fácil es cuidar las plantas. Mandanos una foto por WhatsApp y contanos qué notaste.", "Hojas comidas, manchas, cambios de color o insectos a la vista son señales para prestar atención. Si algo en tus plantas te llama la atención, vale la pena consultar.", "Contanos qué plantas están afectadas y desde cuándo lo notás. La consulta no tiene costo."]),
  service("retiro-de-residuos", "retiro-real", "Pila de troncos y ramas cortadas contra una pared blanca, con tierra removida en primer plano", "Retiro de residuos",
    "Nos encargamos de dejar tu espacio limpio y libre de desechos.",
    ["Después de una poda o una limpieza quedan restos. Los retiramos para que el espacio quede listo para usar."],
    [["Retiro de restos", "Nos llevamos lo que queda del trabajo.", "truck"], ["Limpieza", "Dejamos el espacio despejado.", "check"], ["Espacio libre", "Sin desechos acumulados.", "home"]],
    "Terminar es dejar limpio", ["Si tenés restos acumulados en tu jardín, escribinos y contanos qué hay para retirar.", "Ramas, hojas y restos de poda ocupan lugar y hacen que el jardín se vea descuidado, aunque el resto esté bien. Sacarlos cambia el aspecto del espacio.", "Para orientarte mejor, podés mandarnos una foto de lo que hay. El presupuesto es sin costo."]),
];

// Fotos verticales: el recorte se centra en lo importante de cada una
const enfoque: Record<string, string> = {
  "mantenimiento-de-jardines": "center 25%",
  "poda-talas-y-cercos": "center 25%",
  "arreglo-de-jardines": "center 55%",
  "retiro-de-residuos": "center 15%",
  "colocacion-de-panes-de-pasto": "center 40%",
  "sistema-de-riego": "center 45%",
  "instalacion-y-armado-de-decks": "center 75%",
};
for (const s of services) if (enfoque[s.slug]) s.intro.image.position = enfoque[s.slug];

export const getService = (slug: string) => services.find((s) => s.slug === slug);

// Proyectos cuyas fotos se suman a la galería de cada servicio
const proyectosRelacionados: Record<string, string[]> = {
  "sistema-de-riego": ["sistema-de-riego-y-colocacion-de-cesped"],
  "colocacion-de-panes-de-pasto": ["sistema-de-riego-y-colocacion-de-cesped"],
  "arreglo-de-jardines": ["cantero-con-adoquines", "transformacion-de-canteros"],
  "poda-talas-y-cercos": ["poda-y-puesta-a-punto-de-pino"],
};

// Servicios con galería armada a mano (en este orden)
const galeriasPropias: Record<string, Img[]> = {
  "sistema-de-riego": [
    { src: "/blaz/proyectos/proyecto-riego-cesped-01-valvulas", alt: "Caja de válvulas del riego con cañerías negras y conexiones azules, abierta en la tierra" },
    { src: "/blaz/servicios/riego-aspersor-muro", alt: "Aspersor emergente funcionando sobre el césped junto a un muro" },
    { src: "/blaz/servicios/riego-programador", alt: "Programador de riego automático instalado en la pared" },
    { src: "/blaz/servicios/riego-zanja-03-operario", alt: "Operario tendiendo la manguera de riego por una zanja junto al deck" },
  ],
};

/** Hasta 4 fotos: la del servicio y las de sus proyectos relacionados, sin repetir */
export function serviceGallery(service: Service): Img[] {
  if (galeriasPropias[service.slug]) return galeriasPropias[service.slug];
  const all = [
    service.intro.image,
    ...(service.editorial.image ? [service.editorial.image] : []),
    ...(proyectosRelacionados[service.slug] ?? []).flatMap((slug) => getProject(slug)?.gallery ?? []),
  ];
  return all.filter((image, i) => all.findIndex((other) => other.src === image.src) === i).slice(0, 4);
}
