import { Photo } from "./Photo";
import type { Project } from "@/data/projects";
import { Icon } from "./Icons";
import { ProjectGallery } from "./ProjectGallery";

export function ProjectDetail({ project }: { project: Project }) {
  return (
    <>
      <main>
        <section className="relative isolate min-h-[20rem] overflow-hidden bg-footer text-on-footer">
          <Photo hero src={project.coverImage.src} alt="" className="-z-20 object-cover" style={{ objectPosition: project.coverPosition }} />
          <div className="absolute inset-0 -z-10 bg-footer/85" />
          <div className="container-site flex min-h-[20rem] items-end py-12 md:py-16">
            <div className="max-w-3xl">
              <p className="text-sm font-bold uppercase tracking-wider text-accent-light">{project.category}</p>
              <h1 className="mt-4 font-display text-5xl font-bold leading-[0.9] text-on-footer sm:text-7xl">{project.title}</h1>
              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white">{project.summary}</p>
            </div>
          </div>
        </section>

        {/* Todo el texto a la izquierda y la foto fija a la derecha. En celular, la foto arriba */}
        <section className="container-site py-16 md:py-24">
          <div className="grid gap-10 md:grid-cols-[1fr_0.8fr] md:items-start md:gap-16">
            <div className="order-2 md:order-1">
              <h2 className="font-display text-3xl font-bold text-ink sm:text-4xl">Sobre el proyecto</h2>
              <div className="mt-5 space-y-5 text-lg leading-relaxed text-muted">{project.introParagraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div>

              <h2 className="mt-12 font-display text-3xl font-bold text-ink sm:text-4xl">El trabajo realizado</h2>
              <div className="mt-5 space-y-5 text-lg leading-relaxed text-muted">{project.workParagraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div>

              {project.scopeItems && project.scopeItems.length > 0 && (
                <>
                  <h2 className="mt-12 font-display text-3xl font-bold text-ink sm:text-4xl">Alcance del trabajo</h2>
                  <ul className="mt-6 grid gap-x-8 sm:grid-cols-2">
                    {project.scopeItems.map((item) => (
                      <li key={item.title} className="flex items-center gap-4 border-t border-line py-4">
                        <Icon name={item.icon} className="h-7 w-7 shrink-0 text-accent" />
                        <span className="font-semibold text-ink">{item.title}</span>
                      </li>
                    ))}
                  </ul>
                </>
              )}
            </div>

            <div className="order-1 md:sticky md:top-28 md:order-2">
              <div className="relative aspect-[4/5] max-h-[calc(100vh-9rem)] w-full overflow-hidden rounded-2xl bg-surface-alt">
                <Photo src={project.coverImage.src} alt={project.coverImage.alt} sizes="(min-width:768px) 40vw, 100vw" className="object-cover" style={{ objectPosition: project.coverPosition }} />
              </div>
            </div>
          </div>
        </section>

        <ProjectGallery images={project.gallery} />
      </main>
    </>
  );
}
