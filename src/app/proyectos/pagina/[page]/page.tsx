import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProjectsPage } from "@/components/ProjectsPage";
import { projectPageCount, projectsPath } from "@/data/projects";
import { pageMetadata } from "@/lib/seo";

// La página 1 vive en /proyectos; acá solo van la 2 en adelante
export const dynamicParams = false;

// El export estático exige al menos una ruta: mientras haya una sola página de proyectos,
// "2" se genera igual pero responde 404 (ver `parse`) y no entra al sitemap.
export function generateStaticParams() {
  const pages = Array.from({ length: projectPageCount() - 1 }, (_, i) => ({ page: String(i + 2) }));
  return pages.length > 0 ? pages : [{ page: "2" }];
}

const parse = (value: string) => {
  const page = Number(value);
  return Number.isInteger(page) && page >= 2 && page <= projectPageCount() ? page : null;
};

export async function generateMetadata({ params }: { params: Promise<{ page: string }> }): Promise<Metadata> {
  const page = parse((await params).page);
  if (!page) return {};
  return pageMetadata({
    title: `Proyectos, página ${page} | BLAZ Gardens`,
    description: `Proyectos de BLAZ Gardens: jardines, canteros, podas y sistemas de riego en Uruguay. Página ${page}.`,
    path: projectsPath(page),
    image: { src: "/og/proyectos.jpg", alt: "Proyectos de BLAZ Gardens" },
  });
}

export default async function ProyectosPaginaPage({ params }: { params: Promise<{ page: string }> }) {
  const page = parse((await params).page);
  if (!page) notFound();
  return <ProjectsPage page={page} />;
}
