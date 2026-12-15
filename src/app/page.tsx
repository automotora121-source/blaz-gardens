import type { Metadata } from "next";
import { site } from "@/config";
import { pageMetadata, siteUrl } from "@/lib/seo";
import { services } from "@/data/services";
import { JsonLd } from "@/components/JsonLd";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Marquee } from "@/components/Marquee";
import { CompanyIntro } from "@/components/CompanyIntro";
import { ServicesPreview } from "@/components/ServicesPreview";
import { FeaturedProjects } from "@/components/FeaturedProjects";
import { FAQ } from "@/components/FAQ";
import { Reviews } from "@/components/Reviews";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";

export const metadata: Metadata = pageMetadata({
  title: site.meta.title,
  description: site.meta.description,
  path: "/",
  image: { src: "/og/home.jpg", alt: "BLAZ Gardens · Jardinería y paisajismo" },
});

const redes = [site.brand.instagram, site.brand.tiktok, site.brand.facebook].flatMap((red) => (red?.url ? [red.url] : []));

// Solo las reseñas que tienen estrellas
const estrellas = site.reviews.flatMap((r) => (r.estrellas ? [r.estrellas] : []));
const aggregateRating = estrellas.length
  ? {
      "@type": "AggregateRating",
      ratingValue: Number((estrellas.reduce((a: number, b) => a + b, 0) / estrellas.length).toFixed(1)),
      reviewCount: estrellas.length,
      bestRating: 5,
      worstRating: 1,
    }
  : undefined;

// Sin dirección ni horarios: no están definidos
const localBusiness = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: site.brand.name,
  description: site.meta.description,
  url: siteUrl,
  logo: `${siteUrl}/icons/icon-512.png`,
  image: `${siteUrl}/og/home.jpg`,
  telephone: site.brand.phone?.href.replace("tel:", ""),
  sameAs: redes.length ? redes : undefined,
  areaServed: { "@type": "Country", name: "Uruguay" },
  aggregateRating,
  makesOffer: services.map((service) => ({
    "@type": "Offer",
    itemOffered: { "@type": "Service", name: service.title, description: service.summary, url: `${siteUrl}/servicios/${service.slug}` },
  })),
};

export default function Home() {
  const s = site.sections;
  return (
    <>
      <JsonLd data={localBusiness} />
      {s.header && <Header />}
      <main className="flex-1">
        {s.hero && <Hero />}
        {s.marquee && <Marquee />}
        <CompanyIntro />
        <ServicesPreview />
        <FeaturedProjects />
        <FAQ />
        {s.reviews && <Reviews />}
        {s.contact && <Contact />}
      </main>
      {s.footer && <Footer />}
      {s.floatingWhatsapp && <FloatingWhatsApp />}
    </>
  );
}
