import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Footer } from "@/components/Footer";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { Header } from "@/components/Header";
import { Contact } from "@/components/Contact";
import { breadcrumbs, pageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { ProjectDetail } from "@/components/ProjectDetail";
import { getProject, projects } from "@/data/projects";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const project = getProject((await params).slug);
  if (!project) return {};
  return pageMetadata({
    title: project.metadata.title,
    description: project.metadata.description,
    path: `/proyectos/${project.slug}`,
    image: { src: `/og/proyectos/${project.slug}.jpg`, alt: project.coverImage.alt },
    type: "article",
  });
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const project = getProject((await params).slug);
  if (!project) notFound();
  return <><JsonLd data={breadcrumbs({ name: "Proyectos", path: "/#proyectos" }, { name: project.title, path: `/proyectos/${project.slug}` })} /><Header /><ProjectDetail project={project} /><Contact /><Footer /><FloatingWhatsApp /></>;
}
