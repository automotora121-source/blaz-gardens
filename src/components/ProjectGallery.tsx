"use client";

import { Photo } from "./Photo";
import { useCallback, useEffect, useState } from "react";
import type { Img } from "@/config/types";
import { InstagramReel } from "./InstagramReel";

/** Galería del proyecto: todas las fotos del mismo tamaño; al tocar una se abre ampliada */
// Las 4 primeras fotos van en una grilla de 2x2 al lado del video. Si hay menos de 4, se reparten el espacio sin huecos
// (escritorio / celular). Con 4 o más, todas cuadradas.
const SPANS: Record<number, string[]> = {
  1: ["aspect-square col-span-2 md:row-span-2"],
  2: ["aspect-square", "aspect-square"],
  3: ["aspect-square", "aspect-square", "col-span-2 aspect-[2/1]"],
  4: ["aspect-square", "aspect-square", "aspect-square", "aspect-square"],
};
const DESKTOP_SPANS: Record<number, string[]> = {
  1: [""],
  2: ["md:col-span-2", "md:col-span-2"],
  3: ["", "", "md:col-span-2"],
  4: ["", "", "", ""],
};
const TILE = "group relative block h-full w-full overflow-hidden rounded-xl bg-surface-alt focus:outline-none focus:ring-2 focus:ring-accent";

/** Galería del trabajo: fotos cuadradas y, si hay, el reel de Instagram a la derecha (en celular, primero el video) */
export function ProjectGallery({ images, reel, title = "Galería del trabajo" }: { images: Img[]; reel?: string; title?: string }) {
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
        {(() => {
          const tile = (image: Img, index: number, className = "aspect-square") => (
            <li key={image.src} className={className}>
              <button type="button" onClick={() => setActive(index)} aria-label={`Ampliar foto ${index + 1} de ${images.length}: ${image.alt}`} className={TILE}>
                <Photo src={image.src} alt={image.alt} sizes="(min-width:768px) 20vw, 50vw" className="object-cover transition-transform duration-500 group-hover:scale-105" />
              </button>
            </li>
          );
          if (!reel) {
            // Sin video: todo el ancho, en 3 columnas cuadradas (2 en celular)
            return <ul className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4">{images.map((image, i) => tile(image, i, images.length === 1 ? "aspect-square col-span-2 md:col-span-1" : "aspect-square"))}</ul>;
          }
          const head = images.slice(0, 4);
          const rest = images.slice(4);
          return (
            <div className="mt-8 grid gap-3 md:grid-cols-3 md:gap-4">
              {/* Celular: primero el video. Escritorio: columna 3 */}
              <InstagramReel url={reel} className="order-first md:order-none md:col-start-3 md:row-start-1 md:self-start" />
              {/* Grilla de 2x2: cuadrada, o más alta si el video lo es (el video nunca se recorta) */}
              <ul className="grid grid-cols-2 gap-3 md:col-span-2 md:row-start-1 md:aspect-square md:grid-rows-2 md:gap-4 md:self-stretch">
                {head.map((image, i) => tile(image, i, `md:aspect-auto ${SPANS[head.length][i]} ${DESKTOP_SPANS[head.length][i]}`))}
              </ul>
              {rest.length > 0 && (
                <ul className="grid grid-cols-2 gap-3 md:col-span-3 md:grid-cols-3 md:gap-4">{rest.map((image, i) => tile(image, i + 4))}</ul>
              )}
            </div>
          );
        })()}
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
