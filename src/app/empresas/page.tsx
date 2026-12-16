import type { Metadata } from "next";
import { EmpresasPage } from "@/components/EmpresasPage";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { JsonLd } from "@/components/JsonLd";
import { site } from "@/config";
import { breadcrumbs, pageMetadata, siteUrl } from "@/lib/seo";

const c = site.empresasPage;

export const metadata: Metadata = pageMetadata({
  title: c.metaTitle,
  description: c.metaDescription,
  path: "/empresas",
  image: { src: "/og/empresas.jpg", alt: "Mantenimiento de espacios verdes para empresas · BLAZ Gardens" },
});

const service = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: c.heroTitle,
  description: c.metaDescription,
  url: `${siteUrl}/empresas`,
  provider: { "@type": "LocalBusiness", name: site.brand.name, url: siteUrl },
  areaServed: { "@type": "Country", name: "Uruguay" },
};

const faq = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: c.faq.map((item) => ({ "@type": "Question", name: item.question, acceptedAnswer: { "@type": "Answer", text: item.answer } })),
};

export default function EmpresasRoute() {
  return (
    <>
      <JsonLd data={service} />
      <JsonLd data={faq} />
      <JsonLd data={breadcrumbs({ name: "Empresas", path: "/empresas" })} />
      <Header />
      <EmpresasPage />
      <Footer />
      <FloatingWhatsApp />
    </>
  );
}
