import Image from "next/image";
import { site } from "@/config";

/** Tira "Empresas que confían en nosotros": solo con logos cargados y visibles en la config */
export function ClientsStrip({ className = "" }: { className?: string }) {
  const { clients } = site;
  const logos = clients.items.flatMap((c) => (c.visible && c.logo ? [{ name: c.name, logo: c.logo }] : []));
  if (!logos.length) return null;
  return (
    <div className={className}>
      <h3 className="text-center text-sm font-bold uppercase tracking-wider text-muted">{clients.title}</h3>
      <ul className="mt-8 flex flex-wrap items-center justify-center gap-x-12 gap-y-6">
        {logos.map(({ name, logo }) => (
          <li key={name}>
            <Image src={logo.src} alt={name} width={logo.width} height={logo.height} style={{ width: logo.width, height: "auto" }} className="max-w-[40vw] object-contain" />
          </li>
        ))}
      </ul>
    </div>
  );
}
