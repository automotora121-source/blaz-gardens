import { Contact } from "./Contact";
import { FloatingWhatsApp } from "./FloatingWhatsApp";
import { Footer } from "./Footer";
import { Header } from "./Header";
import { JsonLd } from "./JsonLd";
import { ProjectsList } from "./ProjectsList";
import { PROJECTS_PER_PAGE, projects, projectPageCount, projectsPath } from "@/data/projects";
import { breadcrumbs } from "@/lib/seo";

export const projectsIntro = "Jardines, canteros, podas y sistemas de riego en los que trabajamos.";

export function ProjectsPage({ page }: { page: number }) {
  const visible = projects.slice((page - 1) * PROJECTS_PER_PAGE, page * PROJECTS_PER_PAGE);
  const trail = [{ name: "Proyectos", path: "/proyectos" }, ...(page > 1 ? [{ name: `Página ${page}`, path: projectsPath(page) }] : [])];
  return (
    <>
      <JsonLd data={breadcrumbs(...trail)} />
      <Header />
      <main>
        <ProjectsList projects={visible} title="Proyectos" intro={projectsIntro} page={page} totalPages={projectPageCount()} />
      </main>
      <Contact />
      <Footer />
      <FloatingWhatsApp />
    </>
  );
}
