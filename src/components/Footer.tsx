import { site } from "@/config";
import { Address } from "./Address";
import { Icon } from "./Icons";
import { Logo } from "./Logo";
import { waLink } from "@/lib/whatsapp";
import type { IconName } from "@/config/types";

function SocialIcon({
  icon,
  href,
  label,
}: {
  icon: IconName;
  href: string;
  label: string;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      title={label}
      className="flex h-14 w-14 items-center justify-center rounded-full border border-on-footer/25 text-on-footer transition-colors hover:border-accent-light hover:text-accent-light"
    >
      <Icon name={icon} className="h-9 w-9" />
    </a>
  );
}

export function Footer() {
  const { brand, footer, whatsapp } = site;
  const title = "font-display text-xl font-bold text-on-footer";
  return (
    <footer className="bg-ink pb-20 text-on-footer-muted">
      <div className="container-site py-8 md:py-10">
        <div className="grid gap-6 text-center md:grid-cols-2 md:gap-10 md:text-left">
          <div className="flex flex-col items-center md:items-start">
            <Logo large />
            <p className="mt-3 max-w-xs text-sm leading-relaxed">
              {footer.text}
            </p>
          </div>

          <div className="md:justify-self-end md:text-left">
            <h2 className={title}>{footer.contactTitle}</h2>
            <div className="mt-3 flex flex-wrap justify-center gap-3 md:justify-start">
              <SocialIcon
                icon="whatsapp"
                href={waLink(whatsapp.messages.general)}
                label={whatsapp.display}
              />
              {[["instagram", brand.instagram], ["tiktok", brand.tiktok], ["facebook", brand.facebook]].map(([icon, red]) => {
                const social = red as { handle: string; url: string } | undefined;
                return social?.url ? <SocialIcon key={icon as string} icon={icon as IconName} href={social.url} label={social.handle} /> : null;
              })}
            </div>
            <div className="mt-4 space-y-1 text-sm">
              {brand.phone && <a className="block transition-colors hover:text-accent-light" href={brand.phone.href}>{brand.phone.display}</a>}
              {brand.email && (
                <a className="transition-colors hover:text-accent-light" href={brand.email.href}>
                  {brand.email.display}
                </a>
              )}
              <Address className="pt-2 leading-relaxed" linkClassName="font-semibold text-accent-light hover:underline" />
            </div>
          </div>
        </div>

        <div className="mt-6 flex flex-col items-center gap-2 border-t border-on-footer/15 pt-4 text-sm sm:flex-row sm:justify-between">
          <span>
            {footer.copyright
              .replace("{year}", String(new Date().getFullYear()))
              .replace("{name}", brand.name)}
          </span>
          <span>{footer.shipping}</span>
        </div>
      </div>
    </footer>
  );
}
