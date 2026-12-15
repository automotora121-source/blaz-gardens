import { Photo } from "./Photo";

/** Foto de fondo para las secciones verdes, con una capa fuerte del mismo verde para que el texto se lea.
 * Es decorativa (alt vacío). La sección que la usa necesita `relative isolate overflow-hidden`. */
export function GreenBackdrop({ name }: { name: string }) {
  return (
    <div className="absolute inset-0 -z-10" aria-hidden="true">
      <Photo src={`/blaz/servicios/servicio-${name}`} alt="" sizes="(max-width:767px) 250vw, 100vw" className="object-cover" />
      <div className="absolute inset-0 bg-footer/[0.87]" />
    </div>
  );
}
