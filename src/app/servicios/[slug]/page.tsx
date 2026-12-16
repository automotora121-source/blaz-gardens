import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Footer } from "@/components/Footer";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { Header } from "@/components/Header";
import { Contact } from "@/components/Contact";
import { breadcrumbs, pageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { ServiceDetail } from "@/components/ServiceDetail";
import { getService, services } from "@/data/services";

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const service = getService((await params).slug);
  if (!service) return {};
  return pageMetadata({
    title: service.metadata.title,
    description: service.metadata.description,
    path: `/servicios/${service.slug}`,
    image: { src: service.og ?? `/og/servicios/${service.slug}.jpg`, alt: service.intro.image.alt },
    type: "article",
  });
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const service = getService((await params).slug);
  if (!service) notFound();
  return <><JsonLd data={breadcrumbs({ name: "Servicios", path: "/#servicios" }, { name: service.title, path: `/servicios/${service.slug}` })} /><Header /><ServiceDetail service={service} /><Contact /><Footer /><FloatingWhatsApp /></>;
}
