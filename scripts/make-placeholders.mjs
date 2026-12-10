// Creates a placeholder for every image slot that does not have a file yet.
// Your real generated images (same filename) are never overwritten.
import sharp from "sharp";
import fs from "node:fs";
import path from "node:path";
import { slots } from "./image-slots.mjs";

const root = path.resolve("public/images");
let made = 0;
for (const s of slots) {
  const out = path.join(root, s.file);
  if (fs.existsSync(out)) continue;
  fs.mkdirSync(path.dirname(out), { recursive: true });
  const fs1 = Math.max(18, Math.round(Math.min(s.w, s.h) / 22));
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${s.w}" height="${s.h}">
  <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f7ebe5"/><stop offset="1" stop-color="#e8dccb"/></linearGradient></defs>
  <rect width="100%" height="100%" fill="url(#g)"/>
  <g font-family="Georgia,serif" text-anchor="middle" fill="#8a6a63">
    <text x="50%" y="48%" font-size="${fs1 * 1.4}">${s.file}</text>
    <text x="50%" y="48%" dy="${fs1 * 1.8}" font-size="${fs1}" fill="#b06f69">${s.w} x ${s.h} placeholder</text>
  </g></svg>`;
  await sharp(Buffer.from(svg)).webp({ quality: 80 }).toFile(out);
  made++;
}
console.log(`placeholders created: ${made}`);
