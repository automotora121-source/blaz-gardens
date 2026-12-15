import type { MetadataRoute } from "next";
import { projects } from "@/data/projects";
import { services } from "@/data/services";
import { siteUrl } from "@/lib/seo";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: siteUrl },
    { url: `${siteUrl}/nosotros` },
    ...services.map((service) => ({ url: `${siteUrl}/servicios/${service.slug}` })),
    ...projects.map((project) => ({ url: `${siteUrl}/proyectos/${project.slug}` })),
  ];
}
