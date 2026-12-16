import Link from "next/link";
import { site } from "@/config";
import { waLink } from "@/lib/whatsapp";
import { ClientsStrip } from "./ClientsStrip";
import { Icon, WhatsAppIcon } from "./Icons";

export function BusinessServices() {
  const content = site.businessServices;

  return (
    <section id="empresas" aria-labelledby="empresas-title" className="bg-surface-alt py-16 md:py-24">
      <div className="container-site">
        {/* Celular: título y texto, puntos y botón al final. Escritorio: texto y botón a la izquierda, puntos a la derecha */}
        <div className="grid gap-8 md:grid-cols-[1.1fr_1fr] md:gap-x-16 md:gap-y-8">
          <div className="md:self-end">
            <h2 id="empresas-title" className="font-display text-4xl font-bold leading-[0.95] text-ink sm:text-5xl">{content.title}</h2>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">{content.text}</p>
          </div>
          <ul className="grid gap-3 md:col-start-2 md:row-span-2 md:row-start-1 md:self-center">
            {content.points.map((point) => (
              <li key={point} className="flex items-center gap-4 rounded-2xl border border-line bg-card p-5 shadow-sm">
                <Icon name="check" className="h-7 w-7 shrink-0 text-accent" />
                <span className="font-semibold text-ink">{point}</span>
              </li>
            ))}
          </ul>
          <div className="flex flex-col gap-3 md:col-start-1 md:row-start-2 md:flex-row md:self-start">
            <a
              href={waLink(site.whatsapp.messages.business)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 w-full items-center justify-center gap-2 whitespace-nowrap rounded-full bg-accent px-4 py-3 text-[15px] font-semibold text-on-accent transition-colors hover:bg-accent-hover sm:text-base md:w-auto md:px-7"
            >
              <WhatsAppIcon className="h-5 w-5 shrink-0" />
              {content.cta}
            </a>
            <Link
              href="/empresas"
              className="inline-flex min-h-12 w-full items-center justify-center whitespace-nowrap rounded-full border-2 border-footer px-6 py-3 font-semibold text-footer transition-colors hover:bg-footer hover:text-on-footer md:w-auto"
            >
              Ver más
            </Link>
          </div>
        </div>

        <ClientsStrip className="mt-14 border-t border-line pt-10" />
      </div>
    </section>
  );
}
