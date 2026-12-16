import type { MetadataRoute } from "next";
import { projectPageCount, projectsPath, projects } from "@/data/projects";
import { services } from "@/data/services";
import { siteUrl } from "@/lib/seo";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: siteUrl },
    { url: `${siteUrl}/nosotros` },
    { url: `${siteUrl}/empresas` },
    ...services.map((service) => ({ url: `${siteUrl}/servicios/${service.slug}` })),
    ...Array.from({ length: projectPageCount() }, (_, i) => ({ url: `${siteUrl}${projectsPath(i + 1)}` })),
    ...projects.map((project) => ({ url: `${siteUrl}/proyectos/${project.slug}` })),
  ];
}
