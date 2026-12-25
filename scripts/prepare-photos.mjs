/**
 * Turns big camera photos into small WebP copies for the website.
 *
 *   npm run photos -- "C:/Users/me/Pictures/Kitau"
 *
 * - The originals are only read, never changed.
 * - Hidden details in the file (camera, date, GPS location) are left out.
 * - The new files go to public/photos. Then list each one in src/content/photos.ts.
 */
import { mkdir, readdir, stat } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const LONGEST_SIDE = 2000;
const QUALITY = 78;
const OUT = path.resolve("public/photos");

const source = process.argv[2];
if (!source) {
  console.error('Tell me which folder to read, for example: npm run photos -- "./my-photos"');
  process.exit(1);
}

const slug = (name) =>
  path
    .parse(name)
    .name.toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

const kb = (bytes) => `${Math.round(bytes / 1024)} KB`;

await mkdir(OUT, { recursive: true });
const files = (await readdir(source)).filter((f) => /\.(jpe?g|png|webp|tiff?)$/i.test(f));

for (const file of files) {
  const from = path.join(source, file);
  const to = path.join(OUT, `${slug(file)}.webp`);
  const info = await sharp(from)
    .rotate() // use the camera's own "which way is up" note before we drop it
    .resize({ width: LONGEST_SIDE, height: LONGEST_SIDE, fit: "inside", withoutEnlargement: true })
    .webp({ quality: QUALITY })
    .toFile(to);
  const before = (await stat(from)).size;
  console.log(`${file} (${kb(before)}) -> ${path.basename(to)} (${kb(info.size)}, ${info.width} x ${info.height})`);
}
console.log(`Done: ${files.length} photos.`);
