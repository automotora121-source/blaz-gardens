import type { Metadata } from "next";
import { ProjectsPage } from "@/components/ProjectsPage";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Proyectos | BLAZ Gardens",
  description: "Proyectos de BLAZ Gardens: jardines, canteros, podas y sistemas de riego en Uruguay.",
  path: "/proyectos",
  image: { src: "/og/proyectos.jpg", alt: "Proyectos de BLAZ Gardens" },
});

export default function ProyectosPage() {
  return <ProjectsPage page={1} />;
}
