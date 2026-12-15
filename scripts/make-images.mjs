// Lee las fotos de public/blaz, genera sus versiones optimizadas (public/_img, fuera de git)
// y anota cuáles existen en src/data/image-sizes.json. Corre solo antes de `dev` y `build`.
import { mkdir, readdir, stat, writeFile } from "node:fs/promises";
import { dirname, join, parse } from "node:path";
import sharp from "sharp";
import widths from "../src/data/image-widths.json" with { type: "json" };

const photos = {};
await mkdir("public/blaz", { recursive: true });
await mkdir("public/_img", { recursive: true });
for (const file of (await readdir("public/blaz", { recursive: true })).sort()) {
  if (!/\.(webp|jpe?g|png)$/i.test(file)) continue;
  const input = `public/blaz/${file}`;
  const name = join(dirname(file), parse(file).name); // incluye la subcarpeta
  const meta = await sharp(input).metadata();
  const turned = (meta.orientation ?? 1) >= 5; // fotos de celular giradas
  photos[`/blaz/${name}`] = {
    src: `/blaz/${file}`,
    width: turned ? meta.height : meta.width,
    height: turned ? meta.width : meta.height,
  };
  await mkdir(dirname(`public/_img/${name}`), { recursive: true });
  for (const w of widths) {
    const out = `public/_img/${name}-${w}.webp`;
    const done = await stat(out).catch(() => null);
    if (done && done.mtimeMs > (await stat(input)).mtimeMs) continue;
    await sharp(input).rotate().resize({ width: w, withoutEnlargement: true }).webp({ quality: 68 }).toFile(out);
  }
}
await writeFile("src/data/image-sizes.json", JSON.stringify(photos, null, 1) + "\n");
