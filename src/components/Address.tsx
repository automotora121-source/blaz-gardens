import { site } from "@/config";

/** Dirección del negocio con link a Google Maps */
export function Address({ className = "", linkClassName }: { className?: string; linkClassName: string }) {
  const address = site.brand.address;
  if (!address) return null;
  return (
    <address className={`not-italic ${className}`}>
      {address.street}, {address.locality}, {address.region}, CP {address.postalCode}
      <br />
      <a href={address.mapsUrl} target="_blank" rel="noopener noreferrer" className={linkClassName}>
        Cómo llegar
      </a>
    </address>
  );
}
