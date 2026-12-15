"use client";

import { Photo } from "./Photo";
import { useCallback, useEffect, useState } from "react";
import type { Img } from "@/config/types";

export function ServiceGallery({ images, title = "Trabajos realizados" }: { images: Img[]; title?: string }) {
  const [active, setActive] = useState<number | null>(null);
  const close = () => setActive(null);
  const previous = useCallback(() => setActive((value) => value === null ? null : (value - 1 + images.length) % images.length), [images.length]);
  const next = useCallback(() => setActive((value) => value === null ? null : (value + 1) % images.length), [images.length]);

  useEffect(() => {
    if (active === null) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
      if (event.key === "ArrowLeft") previous();
      if (event.key === "ArrowRight") next();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [active, next, previous]);

  useEffect(() => {
    if (active === null) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [active]);

  return (
    <section className="bg-surface py-16 md:py-24" aria-labelledby="service-gallery-title">
      <div className="container-site">
        <h2 id="service-gallery-title" className="font-display text-4xl font-bold text-ink">{title}</h2>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 md:grid-cols-3">
          {images.slice(0, 6).map((image, index) => (
            <li key={image.src}>
              <button type="button" onClick={() => setActive(index)} className="group relative block aspect-[4/3] w-full overflow-hidden rounded-xl bg-surface-alt text-left focus:outline-none focus:ring-2 focus:ring-accent" aria-label={`Ampliar imagen: ${image.alt}`}>
                <Photo src={image.src} alt={image.alt} sizes="(min-width:768px) 33vw, (min-width:640px) 50vw, 100vw" className="object-cover transition-transform duration-500 group-hover:scale-105" style={{ objectPosition: image.position }} />
              </button>
            </li>
          ))}
        </ul>
      </div>

      {active !== null && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-overlay/95 p-5" role="dialog" aria-modal="true" aria-label="Visor de imágenes" onClick={close}>
          <div className="relative w-full max-w-5xl" onClick={(event) => event.stopPropagation()}>
            <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-black">
              <Photo hero src={images[active].src} alt={images[active].alt} className="object-contain" />
            </div>
            <button type="button" onClick={close} aria-label="Cerrar visor" className="absolute -right-2 -top-12 flex h-10 w-10 items-center justify-center rounded-full text-3xl text-white hover:bg-white/10">×</button>
            <button type="button" onClick={previous} aria-label="Imagen anterior" className="absolute left-3 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-black/50 text-3xl text-white hover:bg-black/75">‹</button>
            <button type="button" onClick={next} aria-label="Imagen siguiente" className="absolute right-3 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-black/50 text-3xl text-white hover:bg-black/75">›</button>
          </div>
        </div>
      )}
    </section>
  );
}
