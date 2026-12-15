import Link from "next/link";
import { site } from "@/config";
import type { IconName } from "@/config/types";
import { services } from "@/data/services";
import { Photo } from "./Photo";
import { GreenBackdrop } from "./GreenBackdrop";
import { Icon } from "./Icons";

const icons: Record<string, IconName> = {
  "mantenimiento-de-jardines": "leaf",
  "fumigacion-y-control-de-plagas": "bug",
  "poda-talas-y-cercos": "scissors",
  "arreglo-de-jardines": "sprout",
  "retiro-de-residuos": "truck",
  "colocacion-de-panes-de-pasto": "grid",
  "sistema-de-riego": "drop",
};

export function CompanyPage() {
  const intro = site.companyIntro;
  return (
    <main>
      <section className="relative isolate overflow-hidden bg-footer text-on-footer">
        <GreenBackdrop name="arreglo-de-jardines" />
        <div className="container-site py-16 md:py-24">
          <h1 className="font-display text-5xl font-bold leading-[0.95] sm:text-7xl">{site.brand.name}</h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-on-footer-muted">{site.hero.title} {site.hero.highlight}. Jardinería y paisajismo en Uruguay.</p>
        </div>
      </section>

      <section className="container-site grid gap-10 py-16 md:grid-cols-[1fr_1.05fr] md:items-center md:gap-16 md:py-24">
        <div>
          <h2 className="font-display text-4xl font-bold text-ink">{intro.title}</h2>
          <p className="mt-7 text-lg leading-relaxed text-muted">{intro.text}</p>
          <p className="mt-5 font-display text-2xl font-bold text-accent">{intro.highlight}</p>
        </div>
        <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
          <Photo hero src="/blaz/servicios/servicio-mantenimiento" alt="Jardinero recortando el borde del césped junto a un cantero con agapantos" sizes="(min-width:768px) 50vw, 100vw" className="object-cover" />
        </div>
      </section>

      <section className="bg-surface py-16 md:py-24">
        <div className="container-site">
          <h2 className="font-display text-4xl font-bold text-ink">Qué hacemos</h2>
          <ul className="mt-8 grid gap-x-8 sm:grid-cols-2 md:grid-cols-3">
            {services.map((service) => (
              <li key={service.slug} className="border-t border-line py-6">
                <Icon name={icons[service.slug]} className="h-10 w-10 text-accent" />
                <h3 className="mt-4 font-display text-2xl font-bold text-ink">
                  <Link href={`/servicios/${service.slug}`} className="hover:text-accent">{service.title}</Link>
                </h3>
                <p className="mt-2 leading-relaxed text-muted">{service.summary}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  );
}
