import Link from "next/link";

export function Breadcrumbs({ current }: { current: string }) {
  return (
    <nav aria-label="Breadcrumb" className="container-site py-5 text-sm text-muted">
      <ol className="flex flex-wrap items-center gap-2">
        <li><Link className="hover:text-accent" href="/">Inicio</Link></li>
        <li aria-hidden="true">/</li>
        <li aria-current="page" className="text-ink">{current}</li>
      </ol>
    </nav>
  );
}
