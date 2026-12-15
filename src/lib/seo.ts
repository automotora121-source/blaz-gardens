import type { Metadata } from "next";
import { site } from "@/config";
import type { Img } from "@/config/types";

/** URL base del sitio, sin barra final */
const domain = process.env.NEXT_PUBLIC_SITE_URL || site.seo.url;
if (site.seo.indexar && !domain) throw new Error("Falta el dominio (seo.url) para activar la indexación");
// Mientras el dominio esté pendiente, las URLs apuntan a local
export const siteUrl = (domain || "http://localhost:3000").replace(/\/+$/, "");

/**
 * Metadata completa de una página. Next no combina `openGraph` entre layout y página,
 * así que cada una tiene que declarar todos los campos.
 * Las imágenes de public/og/ se generan con scripts/make-og.mjs.
 */
export function pageMetadata({ title, description, path, image, type = "website" }: {
  title: string;
  description: string;
  path: string;
  image: Img;
  type?: "website" | "article";
}): Metadata {
  const images = [{ url: image.src, alt: image.alt, width: 1200, height: 630 }];
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title, description, url: path, type, siteName: site.brand.name, locale: site.meta.lang.replace("-", "_"), images },
    twitter: { card: "summary_large_image", title, description, images },
  };
}

/** BreadcrumbList: Inicio → … → página actual. `path` es relativo al dominio. */
export function breadcrumbs(...items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [{ name: "Inicio", path: "" }, ...items].map((item, i) => ({ "@type": "ListItem", position: i + 1, name: item.name, item: `${siteUrl}${item.path}` })),
  };
}
