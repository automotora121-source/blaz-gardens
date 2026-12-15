"use client";

import { Photo } from "./Photo";
import { useEffect, useRef, useState } from "react";
import { site } from "@/config";
import { waLink } from "@/lib/whatsapp";
import { WhatsAppIcon } from "./Icons";

export function Hero() {
  const { hero, whatsapp } = site;
  const fotos = hero.fotos;
  const [idx, setIdx] = useState(0);
  const [started] = useState(true);
  const [reduced, setReduced] = useState(() =>
    typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  // Las demás fotos se montan después, para no competir con la primera
  const [preload, setPreload] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setPreload(true), 3500);
    return () => clearTimeout(t);
  }, []);
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const multiple = fotos.length > 1 && !reduced;
  const ms = (hero.intervalSeconds ?? 5) * 1000;

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = () => setReduced(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  // Reinicia el timer en cada cambio (también al hacer click o swipe)
  useEffect(() => {
    if (!multiple) return;
    const t = setTimeout(() => setIdx((i) => (i + 1) % fotos.length), ms);
    return () => clearTimeout(t);
  }, [idx, multiple, ms, fotos.length]);

  const go = (d: number) =>
    setIdx((i) => (i + d + fotos.length) % fotos.length);
  const active = reduced ? 0 : idx;

  return (
    <section
      className="relative isolate flex min-h-[88svh] items-end overflow-hidden text-on-image md:min-h-[85vh]"
      onTouchStart={(e) => {
        const t = e.touches[0];
        touchStart.current = { x: t.clientX, y: t.clientY };
      }}
      onTouchEnd={(e) => {
        const s = touchStart.current;
        touchStart.current = null;
        if (!s || !multiple) return;
        const t = e.changedTouches[0];
        const dx = t.clientX - s.x;
        if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(t.clientY - s.y) * 1.5)
          go(dx < 0 ? 1 : -1);
      }}
    >
      <div className="absolute inset-0 -z-20 bg-footer [&_.photo-placeholder]:hidden">
        {(reduced ? fotos.slice(0, 1) : fotos).map((f, i) => {
          const on = i === active;
          if (i > 0 && !preload && !on) return null;
          return (
            <Photo
              key={f.src}
              src={f.src}
              alt={f.alt}
              hero={i === 0}
              style={{ objectPosition: f.position }}
              className={`object-cover ${
                on
                  ? `opacity-100 ${started && multiple ? "scale-105" : ""} [transition:opacity_1000ms,transform_6500ms_linear]`
                  : "opacity-0 scale-100 [transition:opacity_1000ms,transform_0ms_1000ms]"
              }`}
            />
          );
        })}
        {!fotos.length && (
          <div className="absolute inset-0 bg-footer" />
        )}
      </div>
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-overlay/70 via-overlay/20 to-transparent" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-overlay/80 via-overlay/45 to-overlay/5" />

      <div className="container-site pb-14 pt-32 md:pb-20">
        <h1 className="animate-rise font-display max-w-3xl text-[2.6rem] font-bold leading-[1] sm:text-7xl md:text-[5.25rem]">
          {hero.title}
          <span className="block text-accent-light">{hero.highlight}</span>
        </h1>
        <p
          style={{ "--d": "120ms" } as React.CSSProperties}
          className="animate-rise mt-6 max-w-xl text-base leading-relaxed text-white sm:text-lg"
        >
          {hero.subtitle}
        </p>

        <div
          style={{ "--d": "240ms" } as React.CSSProperties}
          className="animate-rise mt-8 flex flex-col gap-3 sm:flex-row"
        >
          <a
            href={waLink(whatsapp.messages.general)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full bg-accent px-7 py-4 text-base font-semibold text-on-accent transition-colors hover:bg-accent-hover"
          >
            <WhatsAppIcon className="h-5 w-5" />
            {whatsapp.buttonLabel}
          </a>
          {hero.secondaryCta && (
            <a
              href={hero.secondaryCta.href}
              className="inline-flex items-center justify-center rounded-full border border-on-image/40 px-7 py-4 text-base font-medium transition-colors hover:border-accent-light hover:text-accent-light"
            >
              {hero.secondaryCta.label}
            </a>
          )}
        </div>
      </div>

      {multiple && (
        <div className="absolute inset-x-0 bottom-3 flex justify-center md:bottom-5">
          {fotos.map((f, i) => (
            <button
              key={f.src}
              type="button"
              onClick={() => setIdx(i)}
              aria-label={hero.dotLabel.replace("{n}", String(i + 1))}
              aria-current={i === active}
              className="flex h-7 w-7 items-center justify-center"
            >
              <span
                className={`h-2 rounded-full transition-all ${
                  i === active ? "w-6 bg-accent-light" : "w-2 bg-on-image/50"
                }`}
              />
            </button>
          ))}
        </div>
      )}
    </section>
  );
}
