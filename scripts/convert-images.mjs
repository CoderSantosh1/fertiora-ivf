// Drop PNG/JPG files anywhere in public/images, run `npm run images:convert`.
// They are converted to .webp (same name) and the originals moved to ./images-original.
import sharp from "sharp";
import fs from "node:fs";
import path from "node:path";

const root = path.resolve("public/images");
const backup = path.resolve("images-original");
function* walk(d) {
  for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    const p = path.join(d, e.name);
    if (e.isDirectory()) yield* walk(p);
    else yield p;
  }
}
let n = 0;
for (const f of walk(root)) {
  if (!/\.(png|jpe?g)$/i.test(f)) continue;
  const out = f.replace(/\.(png|jpe?g)$/i, ".webp");
  await sharp(f).rotate().resize({ width: 2400, withoutEnlargement: true }).webp({ quality: 85 }).toFile(out);
  const dest = path.join(backup, path.relative(root, f));
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.renameSync(f, dest);
  n++;
}
console.log(`converted: ${n}`);
