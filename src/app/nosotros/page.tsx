import type { Metadata } from "next";
import { CompanyPage } from "@/components/CompanyPage";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { Header } from "@/components/Header";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Nosotros | BLAZ Gardens",
  description: "Tu jardín, nuestro compromiso. Calidad, experiencia y pasión por lo verde. Jardinería y paisajismo en Uruguay.",
  path: "/nosotros",
  image: { src: "/og/nosotros.jpg", alt: "BLAZ Gardens" },
});

export default function NosotrosPage() {
  return <><Header /><CompanyPage /><Contact /><Footer /><FloatingWhatsApp /></>;
}
