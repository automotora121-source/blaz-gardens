"use client";

import { Photo } from "./Photo";
import { useCallback, useEffect, useState } from "react";
import type { Img } from "@/config/types";

/** Galería del proyecto: todas las fotos del mismo tamaño; al tocar una se abre ampliada */
export function ProjectGallery({ images, title = "Galería del proyecto" }: { images: Img[]; title?: string }) {
  const [active, setActive] = useState<number | null>(null);
  const close = () => setActive(null);
  const previous = useCallback(() => setActive((value) => (value === null ? null : (value - 1 + images.length) % images.length)), [images.length]);
  const next = useCallback(() => setActive((value) => (value === null ? null : (value + 1) % images.length)), [images.length]);

  useEffect(() => {
    if (active === null) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActive(null);
      if (event.key === "ArrowLeft") previous();
      if (event.key === "ArrowRight") next();
    };
    document.addEventListener("keydown", onKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [active, next, previous]);

  return (
    <section className="bg-surface py-16 md:py-24" aria-labelledby="project-gallery-title">
      <div className="container-site">
        <h2 id="project-gallery-title" className="font-display text-4xl font-bold text-ink">{title}</h2>
        <ul className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4">
          {images.map((image, index) => (
            <li key={image.src}>
              <button
                type="button"
                onClick={() => setActive(index)}
                aria-label={`Ampliar foto ${index + 1} de ${images.length}: ${image.alt}`}
                className="group relative block aspect-[3/4] w-full overflow-hidden rounded-xl bg-surface-alt focus:outline-none focus:ring-2 focus:ring-accent"
              >
                <Photo src={image.src} alt={image.alt} sizes="(min-width:768px) 33vw, 50vw" className="object-cover transition-transform duration-500 group-hover:scale-105" />
              </button>
            </li>
          ))}
        </ul>
      </div>

      {active !== null && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-overlay/95 p-4 md:p-8" role="dialog" aria-modal="true" aria-label="Visor de fotos" onClick={close}>
          <div className="relative h-full max-h-[90vh] w-full max-w-4xl" onClick={(event) => event.stopPropagation()}>
            <Photo hero src={images[active].src} alt={images[active].alt} sizes="100vw" className="object-contain" />
            <button type="button" onClick={close} aria-label="Cerrar visor" className="absolute right-0 top-0 flex h-11 w-11 items-center justify-center rounded-full bg-black/50 text-3xl text-white hover:bg-black/75">×</button>
            {images.length > 1 && (
              <>
                <button type="button" onClick={previous} aria-label="Foto anterior" className="absolute left-0 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-black/50 text-3xl text-white hover:bg-black/75">‹</button>
                <button type="button" onClick={next} aria-label="Foto siguiente" className="absolute right-0 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-black/50 text-3xl text-white hover:bg-black/75">›</button>
              </>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
