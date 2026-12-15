import { site } from "@/config";
import { Reveal } from "./Reveal";

export function CompanyIntro() {
  const intro = site.companyIntro;
  return (
    <section id="empresa" className="container-site py-16 md:py-24">
      <div className="grid gap-8 md:grid-cols-[1fr_1.4fr] md:items-start md:gap-16">
        <Reveal>
          <h2 className="mt-4 font-display text-4xl font-bold leading-[0.95] text-ink sm:text-5xl">
            {intro.title}
          </h2>
        </Reveal>
        <Reveal delay={100} className="border-l-2 border-accent pl-5 md:pl-8">
          <p className="text-lg leading-relaxed text-muted sm:text-xl">{intro.text}</p>
          <p className="mt-5 font-display text-2xl font-bold uppercase text-accent sm:text-3xl">
            {intro.highlight}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
