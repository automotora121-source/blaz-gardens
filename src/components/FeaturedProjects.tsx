import Link from "next/link";
import { Photo } from "./Photo";
import { GreenBackdrop } from "./GreenBackdrop";
import { site } from "@/config";
import { Reveal } from "./Reveal";

export function FeaturedProjects() {
  const content = site.featuredProjects;
  return (
    <section id="proyectos" className="relative isolate overflow-hidden bg-footer text-on-footer">
      <GreenBackdrop name="poda" />
      <div className="container-site py-16 md:py-24">
        <div className="max-w-3xl">
          <h2 className="font-display text-4xl font-bold leading-[0.95] sm:text-5xl">
            {content.title}
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-white">{content.intro}</p>
        </div>
        <ul className="mt-10 grid gap-4 md:grid-cols-3">
          {content.items.map((item, i) => (
            <Reveal as="li" delay={i * 80} key={item.name} className="h-full">
              <a href={item.href} className="group flex h-full flex-col overflow-hidden rounded-2xl bg-white text-ink">
                <div className="relative aspect-[4/3] overflow-hidden bg-surface-alt">
                  <Photo
                    sizes="(min-width:768px) 33vw, 100vw"
                    src={item.image.src}
                    alt={item.image.alt}
                   
                   
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    style={{ objectPosition: item.position }}
                  />
                  <div className="absolute inset-0 bg-footer/10" />
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <p className="text-xs font-bold uppercase tracking-wider text-accent">{item.type}</p>
                  <h3 className="mt-2 font-display text-2xl font-bold">{item.name}</h3>
                  <span className="mt-auto inline-flex pt-4 font-semibold text-accent">Ver proyecto →</span>
                </div>
              </a>
            </Reveal>
          ))}
        </ul>
        <div className="mt-10 flex justify-center">
          <Link href="/proyectos" className="inline-flex min-h-12 items-center justify-center rounded-full bg-accent px-7 py-3 font-semibold text-on-accent transition-colors hover:bg-accent-hover">
            Ver todos los proyectos
          </Link>
        </div>
      </div>
    </section>
  );
}
