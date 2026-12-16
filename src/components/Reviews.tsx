import { site } from "@/config";
import { waLink } from "@/lib/whatsapp";
import { WhatsAppIcon } from "./Icons";

function Star({ filled }: { filled: boolean }) {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5 text-accent" aria-hidden="true">
      <path
        d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.200 9.500l6.100-.9z"
        fill={filled ? "currentColor" : "none"}
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Reviews() {
  const { reviewsSection: ui } = site;
  // Solo reseñas de 4 y 5 estrellas, con el texto tal cual lo escribió el cliente
  const reviews = site.reviews.filter((r) => r.estrellas !== undefined && r.estrellas >= 4);
  if (!reviews.length) return null;

  return (
    <section id="resenas" aria-labelledby="resenas-title" className="bg-surface py-16 md:py-24">
      <div className="container-site">
        <h2 id="resenas-title" className="font-display text-4xl font-bold leading-[0.95] text-ink sm:text-5xl">
          {ui.title}
        </h2>

        {/* Celular: carrusel deslizable. Escritorio: 3 por fila */}
        <ul className="-mx-5 mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-2 [scrollbar-width:none] md:mx-0 md:grid md:grid-cols-3 md:gap-6 md:overflow-visible md:px-0 [&::-webkit-scrollbar]:hidden">
          {reviews.map((r, i) => (
            <li key={i} className="flex w-[84%] shrink-0 snap-start scroll-ml-5 flex-col rounded-2xl border border-line bg-card p-6 shadow-sm sm:w-[60%] md:w-auto md:p-8">
              <div className="flex items-start justify-between gap-4">
                <span aria-hidden="true" className="font-display h-10 text-7xl leading-none text-accent">“</span>
                {r.prueba && <span className="rounded-full bg-surface-alt px-3 py-1 text-xs font-bold uppercase tracking-wider text-ink">Prueba</span>}
              </div>
              {r.estrellas && (
                <div className="mt-3 flex gap-0.5" role="img" aria-label={ui.starsLabel.replace("{n}", String(r.estrellas))}>
                  {[1, 2, 3, 4, 5].map((n) => (
                    <Star key={n} filled={n <= r.estrellas!} />
                  ))}
                </div>
              )}
              <blockquote className="mt-4 flex-1 leading-relaxed text-ink">{r.texto}</blockquote>
              <div className="mt-6 border-t border-line pt-4">
                <p className="font-semibold text-ink">{r.nombre}</p>
                <p className="text-sm text-muted">{[r.localidad, r.origen].filter(Boolean).join(" · ")}</p>
              </div>
            </li>
          ))}
        </ul>

        {ui.googleUrl && (
          <p className="mt-8 text-center">
            <a href={ui.googleUrl} target="_blank" rel="noopener noreferrer" className="font-semibold text-accent underline underline-offset-4 hover:text-accent-hover">
              {ui.googleLabel}
            </a>
          </p>
        )}

        <p className="mt-10 text-center">
          <a
            href={waLink(site.whatsapp.messages.general)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-accent px-7 py-3 font-semibold text-on-accent transition-colors hover:bg-accent-hover"
          >
            <WhatsAppIcon className="h-5 w-5" />
            {ui.cta}
          </a>
        </p>
      </div>
    </section>
  );
}
