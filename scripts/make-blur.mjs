// Builds tiny blurred previews for every photo in /public/images, so tiles show a soft
// colour preview instantly while the sharp photo loads. Run after adding photos: npm run blur
import { readdir, writeFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const root = path.resolve("public");
const out = {};

async function walk(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) await walk(full);
    else if (/\.(webp|jpe?g|png)$/i.test(entry.name)) {
      const buf = await sharp(full).resize(16, 16, { fit: "inside" }).webp({ quality: 40 }).toBuffer();
      out["/" + path.relative(root, full).split(path.sep).join("/")] = `data:image/webp;base64,${buf.toString("base64")}`;
    }
  }
}

await walk(path.join(root, "images"));
const sorted = Object.fromEntries(Object.entries(out).sort(([a], [b]) => a.localeCompare(b)));
await writeFile("src/data/blur.json", JSON.stringify(sorted, null, 1) + "\n");
console.log(`Blur previews written for ${Object.keys(sorted).length} photos`);
