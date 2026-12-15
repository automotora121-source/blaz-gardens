import type { Metadata, Viewport } from "next";
import type { CSSProperties } from "react";
import { Fraunces, Inter, Montserrat } from "next/font/google";
import { site } from "@/config";
import { siteUrl } from "@/lib/seo";
import "./globals.css";

const heading = Fraunces({
  variable: "--font-heading",
  subsets: ["latin"],
});

// Solo para el logo (ancha y pesada, distinta a la condensada de los títulos)
const brandFont = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["800"],
  preload: false,
});

const body = Inter({
  variable: "--font-body",
  subsets: ["latin"],
});

const googleVerification = process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION?.trim();

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: site.meta.title,
  description: site.meta.description,
  icons: {
    icon: [
      { url: "/icons/icon-32.png", sizes: "32x32", type: "image/png" },
      { url: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [{ url: "/icons/apple-touch-icon.png", sizes: "180x180" }],
  },
  robots: site.seo.indexar
    ? { index: true, follow: true }
    : { index: false, follow: false, nocache: true },
  verification: googleVerification ? { google: googleVerification } : undefined,
};

export const viewport: Viewport = {
  themeColor: site.theme.footer,
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const t = site.theme;
  const vars = {
    "--c-bg": t.background,
    "--c-surface": t.surface,
    "--c-surface-alt": t.surfaceAlt,
    "--c-card": t.card,
    "--c-accent-light": t.accentLight,
    "--c-overlay": t.overlay,
    "--c-on-image": t.onImage,
    "--c-border": t.border,
    "--c-text": t.text,
    "--c-muted": t.muted,
    "--c-accent": t.accent,
    "--c-accent-hover": t.accentHover,
    "--c-on-accent": t.onAccent,
    "--c-footer": t.footer,
    "--c-on-footer": t.onFooter,
    "--c-on-footer-muted": t.onFooterMuted,
  } as CSSProperties;

  return (
    <html
      lang={site.meta.lang}
      style={vars}
      className={`${heading.variable} ${body.variable} ${brandFont.variable} h-full`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
