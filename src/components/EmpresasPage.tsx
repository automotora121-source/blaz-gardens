import Link from "next/link";
import { site } from "@/config";
import { getService } from "@/data/services";
import { waLink } from "@/lib/whatsapp";
import { ClientsStrip } from "./ClientsStrip";
import { FAQ } from "./FAQ";
import { GreenBackdrop } from "./GreenBackdrop";
import { Icon, WhatsAppIcon } from "./Icons";
import { Reveal } from "./Reveal";

function WhatsAppButton({ label, className = "" }: { label: string; className?: string }) {
  return (
    <a
      href={waLink(site.whatsapp.messages.business)}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-accent px-7 py-3 font-semibold text-on-accent transition-colors hover:bg-accent-hover ${className}`}
    >
      <WhatsAppIcon className="h-5 w-5 shrink-0" />
      {label}
    </a>
  );
}

const h2 = "font-display text-4xl font-bold leading-[0.95] text-ink sm:text-5xl";

export function EmpresasPage() {
  const c = site.empresasPage;
  return (
    <main>
      <section className="relative isolate overflow-hidden bg-footer text-on-footer">
        <GreenBackdrop name="arreglo-de-jardines" />
        <div className="container-site py-16 md:py-24">
          <h1 className="max-w-3xl font-display text-5xl font-bold leading-[0.95] sm:text-7xl">{c.heroTitle}</h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white">{c.heroText}</p>
          <WhatsAppButton label={c.cta} className="mt-8" />
        </div>
      </section>

      <section className="bg-surface py-16 md:py-24" aria-labelledby="para-quien-title">
        <div className="container-site">
          <h2 id="para-quien-title" className={h2}>{c.forWhomTitle}</h2>
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {c.forWhom.map((item, i) => (
              <Reveal as="li" delay={i * 60} key={item.title}>
                <div className="h-full rounded-2xl border border-b-4 border-line border-b-accent bg-card p-6 shadow-sm">
                  <Icon name={item.icon} className="h-10 w-10 text-accent" />
                  <h3 className="mt-5 font-display text-2xl font-bold leading-tight text-footer">{item.title}</h3>
                  <p className="mt-3 leading-relaxed text-muted">{item.text}</p>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section className="py-16 md:py-24" aria-labelledby="incluye-title">
        <div className="container-site">
          <h2 id="incluye-title" className={h2}>{c.includesTitle}</h2>
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {c.includes.map((item, i) => {
              const service = getService(item.slug);
              if (!service) return null;
              return (
                <Reveal as="li" delay={i * 60} key={item.slug}>
                  <Link href={`/servicios/${service.slug}`} className="group flex h-full flex-col rounded-2xl border border-line bg-card p-6 shadow-sm transition-colors duration-300 hover:border-footer hover:bg-footer">
                    <Icon name={item.icon} className="h-10 w-10 text-accent transition-colors duration-300 group-hover:text-accent-light" />
                    <h3 className="mt-5 font-display text-2xl font-bold leading-tight text-footer transition-colors duration-300 group-hover:text-white">{item.title}</h3>
                    <p className="mt-3 leading-relaxed text-muted transition-colors duration-300 group-hover:text-white">{service.summary}</p>
                    <span className="mt-auto pt-5 font-semibold uppercase tracking-wider text-accent transition group-hover:translate-x-1 group-hover:text-white">Ver servicio →</span>
                  </Link>
                </Reveal>
              );
            })}
          </ul>
        </div>
      </section>

      <section className="bg-surface py-16 md:py-24" aria-labelledby="por-que-title">
        <div className="container-site grid gap-8 md:grid-cols-[1fr_1.3fr] md:gap-16">
          <h2 id="por-que-title" className={h2}>{c.whyTitle}</h2>
          <div className="space-y-5 text-lg leading-relaxed text-muted">
            {c.whyText.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </div>
        </div>
      </section>

      <ClientsStrip className="container-site border-t border-line py-12 md:py-16" />

      <div className="bg-surface">
        <FAQ title={c.faqTitle} items={c.faq} idPrefix="empresas-faq" />
      </div>

      <section className="relative isolate overflow-hidden bg-footer text-on-footer">
        <GreenBackdrop name="poda" />
        <div className="container-site py-16 text-center md:py-24">
          <h2 className="mx-auto max-w-3xl font-display text-4xl font-bold leading-[0.95] sm:text-5xl">{c.finalTitle}</h2>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-white">{c.finalText}</p>
          <WhatsAppButton label={c.cta} className="mt-8" />
        </div>
      </section>
    </main>
  );
}
