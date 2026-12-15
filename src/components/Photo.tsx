import Image from "next/image";
import photos from "@/data/image-sizes.json";

/**
 * Foto que cubre su contenedor. `src` es el nombre del lugar, sin extensión
 * (ej. "/blaz/hero-blaz"). Si todavía no hay archivo, muestra un fondo de la marca.
 * `hero` = foto principal de la página: se carga de inmediato; el resto, lazy.
 */
export function Photo({ src, alt, hero = false, sizes = "100vw", className = "", style }: {
  src: string;
  alt: string;
  hero?: boolean;
  /** Atributo `sizes`: ancho que ocupa la foto en pantalla */
  sizes?: string;
  className?: string;
  style?: React.CSSProperties;
}) {
  const photo = (photos as Record<string, { src: string; width: number; height: number }>)[src];
  if (!photo) return <div className={`photo-placeholder absolute inset-0 ${className}`} aria-hidden="true" />;
  return (
    <Image
      src={photo.src}
      alt={alt}
      width={photo.width}
      height={photo.height}
      sizes={sizes}
      loading={hero ? "eager" : "lazy"}
      fetchPriority={hero ? "high" : undefined}
      className={`absolute inset-0 h-full w-full ${className}`}
      style={style}
    />
  );
}
