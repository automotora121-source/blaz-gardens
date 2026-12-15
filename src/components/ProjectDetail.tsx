import { Photo } from "./Photo";
import type { Project } from "@/data/projects";
import { Icon } from "./Icons";
import { ServiceGallery } from "./ServiceGallery";

export function ProjectDetail({ project }: { project: Project }) {
  return (
    <>
      <main>
        <section className="relative isolate min-h-[26rem] overflow-hidden bg-footer text-on-footer">
          <Photo hero src={project.coverImage.src} alt={project.coverImage.alt} className="-z-20 object-cover" style={{ objectPosition: project.coverPosition }} />
          <div className="absolute inset-0 -z-10 bg-footer/80" />
          <div className="container-site flex min-h-[26rem] items-end py-14 md:py-20">
            <div className="max-w-3xl">
              <p className="text-sm font-bold uppercase tracking-wider text-accent-light">{project.category}</p>
              <h1 className="mt-4 font-display text-5xl font-bold leading-[0.9] text-on-footer sm:text-7xl">{project.title}</h1>
              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-on-footer-muted">{project.summary}</p>
              <p className="mt-3 text-sm text-on-footer-muted">Imágenes ilustrativas.</p>
            </div>
          </div>
        </section>

        <section className="container-site grid gap-10 py-16 md:grid-cols-[1fr_1.05fr] md:items-center md:gap-16 md:py-24">
          <div>
            <h2 className="font-display text-4xl font-bold text-ink">{project.introTitle}</h2>
            <div className="mt-7 space-y-5 text-lg leading-relaxed text-muted">{project.introParagraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl"><Photo src={project.introImage.src} alt={project.introImage.alt} sizes="(min-width:768px) 50vw, 100vw" className="object-cover" style={{ objectPosition: project.introImage.position }} /></div>
        </section>

        <section className="bg-surface">
          <div className="container-site grid gap-10 py-16 md:grid-cols-[1.05fr_1fr] md:items-center md:gap-16 md:py-24">
            <div className="relative order-2 aspect-[4/3] overflow-hidden rounded-2xl md:order-1"><Photo src={project.workImage.src} alt={project.workImage.alt} sizes="(min-width:768px) 50vw, 100vw" className="object-cover" style={{ objectPosition: project.workImage.position }} /></div>
            <div className="order-1 md:order-2">
              <h2 className="font-display text-4xl font-bold text-ink">{project.workTitle}</h2>
              <div className="mt-7 space-y-5 text-lg leading-relaxed text-muted">{project.workParagraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div>
            </div>
          </div>
        </section>

        {project.details.length > 0 && <section className="container-site py-16 md:py-24"><ul className="grid border-y border-line sm:grid-cols-2">{project.details.map((detail) => <li key={detail.label} className="flex gap-4 border-b border-line py-5 last:border-b-0 sm:even:border-l sm:even:pl-8"><Icon name={detail.icon} className="h-8 w-8 shrink-0 text-accent" /><span><span className="block text-sm uppercase tracking-wider text-muted">{detail.label}</span><strong className="mt-1 block font-display text-xl text-ink">{detail.value}</strong></span></li>)}</ul></section>}

        {project.scopeItems && project.scopeItems.length > 0 && <section className="bg-surface py-16 md:py-24"><div className="container-site"><h2 className="font-display text-4xl font-bold text-ink">Alcance del trabajo</h2><ul className="mt-8 grid gap-x-8 md:grid-cols-3 sm:grid-cols-2">{project.scopeItems.slice(0, 6).map((item) => <li key={item.title} className="border-t border-line py-6"><Icon name={item.icon} className="h-10 w-10 text-accent" /><h3 className="mt-4 font-display text-2xl font-bold text-ink">{item.title}</h3>{item.description && <p className="mt-2 text-muted">{item.description}</p>}</li>)}</ul></div></section>}

        {project.gallery.length > 0 && <ServiceGallery images={project.gallery} title="Galería del proyecto" />}
      </main>
    </>
  );
}
