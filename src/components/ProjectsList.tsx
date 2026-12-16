import Link from "next/link";
import { Photo } from "./Photo";
import { Reveal } from "./Reveal";
import { projectsPath, type Project } from "@/data/projects";

function Pagination({ page, totalPages }: { page: number; totalPages: number }) {
  const item = "inline-flex h-11 min-w-11 items-center justify-center rounded-full border border-line px-4 font-semibold text-ink transition-colors hover:border-accent hover:text-accent";
  return (
    <nav aria-label="Paginación de proyectos" className="mt-12 flex flex-wrap items-center justify-center gap-2">
      {page > 1 && <Link href={projectsPath(page - 1)} rel="prev" className={item}>Anterior</Link>}
      {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => n === page
        ? <span key={n} aria-current="page" className="inline-flex h-11 min-w-11 items-center justify-center rounded-full bg-accent px-4 font-semibold text-on-accent">{n}</span>
        : <Link key={n} href={projectsPath(n)} aria-label={`Página ${n}`} className={item}>{n}</Link>)}
      {page < totalPages && <Link href={projectsPath(page + 1)} rel="next" className={item}>Siguiente</Link>}
    </nav>
  );
}

export function ProjectsList({ projects, title, intro, page, totalPages }: { projects: Project[]; title: string; intro: string; page: number; totalPages: number }) {
  return (
    <section className="bg-surface text-ink">
      <div className="container-site py-16 md:py-24">
        <div className="max-w-3xl">
          <h1 className="font-display text-5xl font-bold leading-[0.9] sm:text-7xl">{title}</h1>
          <p className="mt-6 text-lg leading-relaxed text-muted">{intro}</p>
        </div>
        <ul className="mt-12 grid gap-6">
          {projects.map((project, i) => (
            <Reveal as="li" delay={i * 60} key={project.slug}>
              {/* Celular: foto arriba y texto abajo. Escritorio: foto 40 % a la izquierda y texto a la derecha */}
              <Link href={`/proyectos/${project.slug}`} className="group flex flex-col overflow-hidden rounded-2xl border border-line bg-white text-ink shadow-sm transition-shadow hover:shadow-md md:flex-row">
                <div className="relative aspect-[4/3] overflow-hidden bg-surface-alt md:aspect-auto md:min-h-72 md:w-[40%] md:shrink-0">
                  <Photo
                    sizes="(min-width:768px) 40vw, 100vw"
                    src={project.coverImage.src}
                    alt={project.coverImage.alt}
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    style={{ objectPosition: project.coverPosition }}
                  />
                </div>
                <div className="flex flex-col justify-center p-6 md:p-10">
                  <p className="text-xs font-bold uppercase tracking-wider text-accent">{project.category}</p>
                  <h2 className="mt-2 font-display text-3xl font-bold">{project.title}</h2>
                  <p className="mt-4 leading-relaxed text-muted">{project.summary}</p>
                  <span className="mt-5 inline-flex font-semibold text-accent">Ver proyecto →</span>
                </div>
              </Link>
            </Reveal>
          ))}
        </ul>
        {totalPages > 1 && <Pagination page={page} totalPages={totalPages} />}
      </div>
    </section>
  );
}
