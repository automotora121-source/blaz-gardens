import type { Metadata } from "next";
import Link from "next/link";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";

export const metadata: Metadata = {
  title: "Página no encontrada | BLAZ Gardens",
  description: "La página que buscás no existe o cambió de dirección.",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <>
      <Header />
      <main className="container-site flex min-h-[60vh] flex-1 flex-col items-start justify-center py-24">
        <h1 className="font-display text-5xl font-bold leading-[0.9] text-ink sm:text-7xl">Página no encontrada</h1>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">La página que buscás no existe o cambió de dirección.</p>
        <Link href="/" className="mt-8 inline-flex min-h-12 items-center rounded-full bg-accent px-8 py-4 font-semibold text-on-accent transition-colors hover:bg-accent-hover">
          Volver al inicio
        </Link>
      </main>
      <Footer />
    </>
  );
}
