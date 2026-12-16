// Genera las imágenes para compartir (public/og) y los íconos (public/icons).
// Volver a correr después de agregar fotos o el logo: npm run og
import { mkdir, readdir } from "node:fs/promises";
import { existsSync } from "node:fs";
import sharp from "sharp";
import { projects } from "../src/data/projects.ts";
import { services } from "../src/data/services.ts";

const W = 1200;
const H = 630;
const FOREST = "#12301f";
const files = await readdir("public/blaz", { recursive: true });
const photo = (slot) => {
  const file = files.find((f) => `/blaz/${f.replace(/\.(webp|jpe?g|png)$/i, "")}` === slot);
  return file && `public/blaz/${file}`;
};
const esc = (t) => t.replace(/&/g, "&amp;").replace(/</g, "&lt;");

// Sin foto: tarjeta con el color de la marca y el nombre de la página
function card(title) {
  const lines = [""];
  for (const word of title.split(" ")) {
    if ((lines.at(-1) + " " + word).length > 26) lines.push(word);
    else lines[lines.length - 1] = `${lines.at(-1)} ${word}`.trim();
  }
  const top = 320 - (lines.length - 1) * 40;
  return Buffer.from(`<svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
    <rect width="${W}" height="${H}" fill="${FOREST}"/>
    ${lines.map((l, i) => `<text x="600" y="${top + i * 80}" text-anchor="middle" font-family="Georgia, serif" font-size="66" font-weight="700" fill="#ffffff">${esc(l)}</text>`).join("")}
    <text x="600" y="540" text-anchor="middle" font-family="Helvetica, Arial, sans-serif" font-size="30" letter-spacing="6" fill="#a8d672">BLAZ GARDENS</text>
  </svg>`);
}

// Encuadre al recortar a 1200×630, para las fotos en las que el centro no alcanza
const focus = {
  "servicios/sistema-de-riego": "bottom",
  "servicios/retiro-de-residuos": "bottom",
  "servicios/fumigacion-y-control-de-plagas": "top",
};

// Fotos verticales: altura (0 a 1) del punto que queda en el centro del recorte
const focusY = {
  "servicios/instalacion-y-armado-de-decks": 0.61,
  "servicios/mantenimiento-de-jardines": 0.35,
  "servicios/poda-talas-y-cercos": 0.35,
  "servicios/arreglo-de-jardines": 0.55,
  "servicios/retiro-de-residuos": 0.3,
  "servicios/colocacion-de-panes-de-pasto": 0.4,
  "servicios/sistema-de-riego": 0.5,
  "empresas": 0.35,
  "proyectos": 0.45,
  "proyectos/jardin-desde-cero": 0.45,
  "proyectos/cantero-con-adoquines": 0.58,
  "proyectos/transformacion-de-canteros": 0.5,
  "proyectos/poda-y-puesta-a-punto-de-pino": 0.28,
  "proyectos/sistema-de-riego-y-colocacion-de-cesped": 0.45,
};

async function og(out, slot, title) {
  const source = slot && photo(slot);
  let image = sharp(card(title));
  if (source && focusY[out] !== undefined) {
    const scaled = await sharp(source).rotate().resize({ width: W }).toBuffer({ resolveWithObject: true });
    const top = Math.min(scaled.info.height - H, Math.max(0, Math.round(scaled.info.height * focusY[out] - H / 2)));
    image = sharp(scaled.data).extract({ left: 0, top, width: W, height: H });
  } else if (source) image = sharp(source).rotate().resize(W, H, { fit: "cover", position: focus[out] ?? "centre" });
  await image.jpeg({ quality: 80, mozjpeg: true }).toFile(`public/og/${out}.jpg`);
}

for (const dir of ["public/og/servicios", "public/og/proyectos", "public/icons"]) await mkdir(dir, { recursive: true });
await og("home", "/blaz/hero-blaz", "Jardinería y paisajismo en Uruguay");
await og("nosotros", "/blaz/servicios/servicio-mantenimiento", "Tu jardín, nuestro compromiso");
await og("empresas", "/blaz/servicios/servicio-mantenimiento-real", "Mantenimiento para empresas");
for (const s of services) if (s.og === undefined) await og(`servicios/${s.slug}`, s.intro.image.src, s.title);
for (const p of projects) await og(`proyectos/${p.slug}`, p.coverImage.src, p.title);
// Listado de proyectos: portada del primero
await og("proyectos", projects[0].coverImage.src, "Proyectos");

// Íconos: usa assets/logo.png si existe; si no, un monograma provisorio
const mark = existsSync("assets/logo.png")
  ? await sharp("assets/logo.png").toBuffer()
  : Buffer.from(`<svg width="512" height="512" xmlns="http://www.w3.org/2000/svg"><rect width="512" height="512" fill="#0c0f0c"/><text x="256" y="345" text-anchor="middle" font-family="Georgia, serif" font-size="260" font-weight="700" fill="#ffffff">B</text></svg>`);
for (const [name, size] of [["icon-32", 32], ["apple-touch-icon", 180], ["icon-512", 512]]) {
  await sharp(mark).resize(size, size, { fit: "contain", background: "#0c0f0c" }).flatten({ background: "#0c0f0c" }).png().toFile(`public/icons/${name}.png`);
}
console.log("Imágenes para compartir e íconos generados");
