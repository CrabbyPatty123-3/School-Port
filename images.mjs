import sharp from "sharp";
import { mkdir, readFile } from "node:fs/promises";
const photos = JSON.parse(await readFile("src/photos.json", "utf8"));
await mkdir("public/photos", { recursive: true });
for (const name of Object.keys(photos)) {
  const cert = name === "certificateTour";
  const source = sharp("portfolioAssets/" + name + ".jpeg");
  if (cert) source.rotate(270);
  else source.autoOrient();
  for (const width of [640, cert ? 2048 : 1536]) {
    await source
      .clone()
      .resize({ width, withoutEnlargement: true })
      .webp({ quality: cert ? 94 : 84 })
      .toFile("public/photos/" + name + "-" + width + ".webp");
  }
}
