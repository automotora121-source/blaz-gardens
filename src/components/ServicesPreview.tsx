import { Photo } from "./Photo";
import { site } from "@/config";
import { waLink } from "@/lib/whatsapp";
import { Reveal } from "./Reveal";
import { WhatsAppIcon } from "./Icons";

export function ServicesPreview() {
  const content = site.servicesPreview;
  return (
    <section id="servicios" className="bg-[color-mix(in_srgb,var(--c-accent)_8%,white)]">
      <div className="container-site py-16 md:py-24">
        <h2 className="mb-8 font-display text-4xl font-bold text-ink sm:text-5xl">{content.title}</h2>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {content.items.map((item, i) => (
            <Reveal as="li" delay={i * 80} key={item.name}>
              <a
                href={item.href}
                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-b-4 border-line border-b-accent bg-card shadow-sm transition-colors duration-300 hover:border-footer hover:border-b-accent hover:bg-footer"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-surface-alt">
                  <Photo
                    sizes="(min-width:1024px) 25vw, (min-width:640px) 50vw, 100vw"
                    src={item.image.src}
                    alt={item.image.alt}
                   
                   
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    style={{ objectPosition: item.image.position }}
                  />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="font-display text-2xl font-bold leading-tight text-footer transition-colors duration-300 group-hover:text-white">
                    {item.name}
                  </h3>
                  <p className="mt-3 max-w-md leading-relaxed text-muted transition-colors duration-300 group-hover:text-white">{item.description}</p>
                  <span className="mt-auto inline-flex pt-6 font-semibold uppercase tracking-wider text-accent transition group-hover:translate-x-1 group-hover:text-white">
                    Ver servicio →
                  </span>
                </div>
              </a>
            </Reveal>
          ))}
          <li className="flex flex-col justify-center rounded-2xl bg-footer sm:col-span-2 lg:col-span-4 p-8 text-on-footer">
            <p className="font-display text-3xl font-bold leading-tight">{site.hero.cta}</p>
            <a href={waLink(site.whatsapp.messages.general)} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-accent px-6 py-3 font-semibold text-on-accent transition-colors hover:bg-accent-hover">
              <WhatsAppIcon className="h-5 w-5" />
              Escribinos
            </a>
          </li>
        </ul>
      </div>
    </section>
  );
}
