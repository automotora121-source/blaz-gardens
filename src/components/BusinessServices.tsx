import Image from "next/image";
import { site } from "@/config";
import { waLink } from "@/lib/whatsapp";
import { Icon } from "./Icons";

export function BusinessServices() {
  const { businessServices: content, clients } = site;
  // Tira de logos: solo con logos cargados y visibles
  const logos = clients.items.flatMap((c) => (c.visible && c.logo ? [{ name: c.name, logo: c.logo }] : []));

  return (
    <section id="empresas" aria-labelledby="empresas-title" className="bg-surface-alt py-16 md:py-24">
      <div className="container-site">
        <div className="grid gap-10 md:grid-cols-[1.1fr_1fr] md:items-center md:gap-16">
          <div>
            <h2 id="empresas-title" className="font-display text-4xl font-bold leading-[0.95] text-ink sm:text-5xl">{content.title}</h2>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">{content.text}</p>
            <a
              href={waLink(site.whatsapp.messages.business)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex min-h-12 items-center justify-center rounded-full bg-accent px-7 py-3 font-semibold text-on-accent transition-colors hover:bg-accent-hover"
            >
              {content.cta}
            </a>
          </div>
          <ul className="grid gap-3">
            {content.points.map((point) => (
              <li key={point} className="flex items-center gap-4 rounded-2xl border border-line bg-card p-5 shadow-sm">
                <Icon name="check" className="h-7 w-7 shrink-0 text-accent" />
                <span className="font-semibold text-ink">{point}</span>
              </li>
            ))}
          </ul>
        </div>

        {logos.length > 0 && (
          <div className="mt-14 border-t border-line pt-10">
            <h3 className="text-center text-sm font-bold uppercase tracking-wider text-muted">{clients.title}</h3>
            <ul className="mt-8 flex flex-wrap items-center justify-center gap-x-12 gap-y-6">
              {logos.map(({ name, logo }) => (
                <li key={name}>
                  <Image src={logo.src} alt={name} width={logo.width} height={logo.height} style={{ width: logo.width, height: "auto" }} className="max-w-[40vw] object-contain" />
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}
