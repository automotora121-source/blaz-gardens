import type { MetadataRoute } from "next";
import { site } from "@/config";
import { siteUrl } from "@/lib/seo";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  const sitemap = `${siteUrl}/sitemap.xml`;

  // Mientras seo.indexar sea false, se bloquea todo el sitio.
  if (!site.seo.indexar) {
    return { rules: { userAgent: "*", disallow: "/" }, sitemap };
  }

  return { rules: { userAgent: "*", allow: "/" }, sitemap };
}
