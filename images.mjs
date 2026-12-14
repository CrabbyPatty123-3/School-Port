import sharp from "sharp";
import { mkdir, readFile, readdir } from "node:fs/promises";
const photos = JSON.parse(await readFile("src/photos.json", "utf8"));
const check = process.argv.includes("--check");
if (!check) await mkdir("public/photos", { recursive: true });
const files = new Set(
  await readdir("public/photos").catch((error) => {
    if (error.code === "ENOENT") return [];
    throw error;
  }),
);
const missing = [];
for (const name of Object.keys(photos)) {
  const cert = name === "certificateTour";
  const widths = [640, cert ? 2048 : 1536];
  if (check) {
    for (const width of widths) {
      const file = name + "-" + width + ".webp";
      if (!files.has(file)) missing.push(file);
    }
    continue;
  }
  const source = sharp("portfolioAssets/" + name + ".jpeg");
  if (cert) source.rotate(270);
  else source.autoOrient();
  for (const width of widths) {
    await source
      .clone()
      .resize({ width, withoutEnlargement: true })
      .webp({ quality: cert ? 94 : 84 })
      .toFile("public/photos/" + name + "-" + width + ".webp");
  }
}
if (missing.length) {
  throw new Error(
    "Missing public/photos files: " +
      missing.join(", ") +
      ". Run npm run images locally with the original JPEGs, then include the generated WebPs in Git.",
  );
}
