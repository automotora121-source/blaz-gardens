"use client";

import { useEffect, useRef, useState } from "react";

declare global {
  interface Window {
    instgrm?: { Embeds: { process: () => void } };
  }
}

const SCRIPT_SRC = "https://www.instagram.com/embed.js";
let scriptPromise: Promise<void> | null = null;

/** Carga embed.js una sola vez por visita, y recién cuando se pide */
function loadEmbedScript(): Promise<void> {
  if (window.instgrm) return Promise.resolve();
  scriptPromise ??= new Promise<void>((resolve, reject) => {
    const script = document.createElement("script");
    script.src = SCRIPT_SRC;
    script.async = true;
    script.onload = () => resolve();
    script.onerror = () => {
      scriptPromise = null; // permite reintentar
      reject(new Error("No se pudo cargar embed.js"));
    };
    document.body.appendChild(script);
  });
  return scriptPromise;
}

const escapeAttr = (value: string) => value.replace(/&/g, "&amp;").replace(/"/g, "&quot;");

/**
 * "Mirá el trabajo en video": reel de Instagram insertado (embed oficial), que se
 * reproduce dentro de la página. embed.js se carga cuando la sección entra en pantalla.
 * Mientras carga (o si falla) queda un link "Ver en Instagram".
 */
export function InstagramReel({ url, title = "Mirá el trabajo en video" }: { url: string; title?: string }) {
  const sectionRef = useRef<HTMLElement>(null);
  const embedRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") return; // queda el link de respaldo
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          io.disconnect();
        }
      },
      { rootMargin: "200px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const box = embedRef.current;
    if (!visible || !box) return;
    const permalink = `${url.split("?")[0]}?utm_source=ig_embed&utm_campaign=loading`;
    // El blockquote lo reemplaza Instagram por su iframe; va fuera del control de React
    box.innerHTML = `<blockquote class="instagram-media" data-instgrm-permalink="${escapeAttr(permalink)}" data-instgrm-version="14" style="background:#fff;border:0;border-radius:3px;box-shadow:0 0 1px 0 rgba(0,0,0,0.5),0 1px 10px 0 rgba(0,0,0,0.15);margin:0;max-width:400px;min-width:0;padding:0;width:100%"></blockquote>`;
    // Cuando Instagram inserta su iframe, el link de respaldo ya no hace falta
    const watcher = new MutationObserver(() => {
      if (box.querySelector("iframe")) {
        setLoaded(true);
        watcher.disconnect();
      }
    });
    watcher.observe(box, { childList: true, subtree: true });
    loadEmbedScript()
      .then(() => window.instgrm?.Embeds.process())
      .catch(() => {});
    return () => {
      watcher.disconnect();
      box.innerHTML = "";
    };
  }, [visible, url]);

  return (
    <section ref={sectionRef} className="bg-surface py-16 md:py-24">
      <div className="container-site">
        <h2 className="text-center font-display text-4xl font-bold text-ink">{title}</h2>
        <div className="relative mx-auto mt-8 w-full max-w-[400px]">
          <div ref={embedRef} />
          {/* Respaldo mientras carga (o si Instagram no responde) */}
          {!loaded && <p className="py-4 text-center">
            <a href={url} target="_blank" rel="noopener noreferrer" className="font-semibold text-accent underline underline-offset-4 hover:text-accent-hover">
              Ver en Instagram
            </a>
          </p>}
        </div>
      </div>
    </section>
  );
}
