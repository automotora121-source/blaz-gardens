import Image from "next/image";
import { site } from "@/config";

/** Logo blanco, para fondos oscuros. `large` = completo (footer); si no, emblema + "Gardens" (navbar). */
export function Logo({ priority = false, compact = false, large = false }: {
  priority?: boolean;
  /** Versión levemente más chica (navbar con scroll) */
  compact?: boolean;
  large?: boolean;
}) {
  const { brand } = site;
  const loading = priority ? "eager" : "lazy";

  if (large && brand.logo) {
    return <Image src={brand.logo.src} alt={brand.logo.alt} width={480} height={426} loading={loading} className="h-36 w-auto" />;
  }

  return (
    <span className="inline-flex items-center gap-2.5 text-white">
      {brand.logoEmblema && (
        <Image src={brand.logoEmblema} alt="" width={320} height={248} loading={loading} className={`w-auto transition-[height] duration-300 ${compact ? "h-11" : "h-14"}`} />
      )}
      <span className="font-display text-sm uppercase tracking-[0.3em]">{brand.tagline}</span>
    </span>
  );
}
