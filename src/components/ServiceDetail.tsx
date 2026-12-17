import { Photo } from "./Photo";
import { GreenBackdrop } from "./GreenBackdrop";
import type { Service } from "@/data/services";
import { Icon } from "./Icons";
import { ProjectGallery } from "./ProjectGallery";

export function ServiceDetail({ service }: { service: Service }) {
  return (
    <main>
      <section className="relative isolate overflow-hidden bg-footer text-on-footer">
        {/* Fondo distinto de la foto principal de la página */}
        <GreenBackdrop name={service.intro.image.src.endsWith("arreglo-de-jardines") ? "poda" : "arreglo-de-jardines"} />
        <div className="container-site grid gap-10 py-16 md:grid-cols-[1fr_1.05fr] md:items-center md:gap-16 md:py-24">
        <div>
          <h1 className="font-display text-5xl font-bold leading-[0.9] text-on-footer sm:text-7xl">{service.title}</h1>
          <div className="mt-7 space-y-5 text-lg leading-relaxed text-white">{service.intro.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div>
        </div>
        <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
          <Photo hero src={service.intro.image.src} alt={service.intro.image.alt} sizes="(min-width:768px) 50vw, 100vw" className="object-cover" style={{ objectPosition: service.intro.image.position }} />
        </div>
        </div>
      </section>

      <section className="bg-surface py-16 md:py-24">
        <div className="container-site">
          <h2 className="font-display text-4xl font-bold text-ink">Qué incluye</h2>
          <ul className="mt-8 grid gap-x-8 md:grid-cols-3 sm:grid-cols-2">
            {service.included.map((item) => (
              <li key={item.title} className="border-t border-line py-6">
                <Icon name={item.icon} className="h-10 w-10 text-accent" />
                <h3 className="mt-5 font-display text-2xl font-bold text-ink">{item.title}</h3>
                <p className="mt-2 leading-relaxed text-muted">{item.description}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-bg text-ink">
        <div className={`container-site grid gap-10 py-16 md:items-center md:gap-16 md:py-24 ${service.editorial.image ? "md:grid-cols-[1fr_1.05fr]" : ""}`}>
          <div className={service.editorial.image ? undefined : "max-w-3xl"}>
            <h2 className="font-display text-4xl font-bold leading-[0.95] sm:text-5xl">{service.editorial.title}</h2>
              <div className="mt-6 space-y-5 text-lg leading-relaxed text-muted">{service.editorial.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div>
          </div>
          {service.editorial.image && <div className="relative aspect-[4/3] overflow-hidden rounded-2xl"><Photo src={service.editorial.image.src} alt={service.editorial.image.alt} sizes="(min-width:768px) 50vw, 100vw" className="object-cover" style={{ objectPosition: service.editorial.image.position }} /></div>}
        </div>
      </section>

      <ProjectGallery images={[service.intro.image, service.editorial.image].filter((image) => image !== undefined)} reel={service.instagramReel} />
    </main>
  );
}
