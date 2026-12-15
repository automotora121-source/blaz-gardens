# BLAZ Gardens

Sitio web de BLAZ Gardens, jardinería y paisajismo en Uruguay. Next.js 16, React 19 y Tailwind CSS 4.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # sitio estático en out/
npm run og       # regenera imágenes para compartir e íconos
```

- `src/config/blaz-gardens.ts`: textos generales, contacto, redes, colores y SEO.
- `src/data/services.ts` y `src/data/projects.ts`: servicios y proyectos.
- `public/blaz/`: fotos (`servicios/` y `proyectos/`). Los nombres que espera cada lugar están en `FOTOS.md`.

## Pendiente antes de publicar

1. Dominio: `seo.url` en la config (o `NEXT_PUBLIC_SITE_URL` en el hosting).
2. URLs de TikTok y Facebook en la config.
3. Fotos reales, y `npm run og`.
4. `seo.indexar: true`.

Search Console: variable `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION`.
