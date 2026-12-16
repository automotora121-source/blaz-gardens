"use client";

import { useState } from "react";
import { site } from "@/config";

export function FAQ({ title, items, idPrefix = "faq" }: { title?: string; items?: { question: string; answer: string }[]; idPrefix?: string } = {}) {
  const content = { title: title ?? site.faq.title, items: items ?? site.faq.items };
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section className="container-site py-16 md:py-24" aria-labelledby={`${idPrefix}-title`}>
      <h2 id={`${idPrefix}-title`} className="font-display text-4xl font-bold leading-[0.95] text-ink sm:text-5xl">
        {content.title}
      </h2>
      <div className="mt-8 border-t border-line">
        {content.items.map((item, i) => {
          const isOpen = open === i;
          const panelId = `${idPrefix}-answer-${i}`;
          return (
            <div key={item.question} className="border-b border-line">
              <h3>
                <button
                  type="button"
                  id={`${idPrefix}-question-${i}`}
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="flex w-full items-center justify-between gap-6 py-5 text-left text-lg font-semibold text-ink md:py-6 md:text-xl"
                >
                  <span>{item.question}</span>
                  <span
                    aria-hidden="true"
                    className={`shrink-0 font-normal text-3xl leading-none text-accent transition-transform duration-300 ${isOpen ? "rotate-45" : ""}`}
                  >
                    +
                  </span>
                </button>
              </h3>
              <div
                id={panelId}
                role="region"
                aria-labelledby={`${idPrefix}-question-${i}`}
                aria-hidden={!isOpen}
                inert={!isOpen}
                className={`grid transition-[grid-template-rows,opacity,transform] duration-300 ${isOpen ? "grid-rows-[1fr] translate-y-0 opacity-100 ease-out" : "pointer-events-none grid-rows-[0fr] -translate-y-2 opacity-0 ease-in"}`}
              >
                <div className="min-h-0 overflow-hidden">
                  <p className="pb-5 pr-12 text-base leading-relaxed text-muted md:pb-6">
                    {item.answer}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
