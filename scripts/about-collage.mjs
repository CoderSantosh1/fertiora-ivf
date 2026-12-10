// Swaps the courtyard photo inside the About collage for a family photo, keeping the frames.
// Run: node scripts/about-collage.mjs [photo] [output]
import sharp from "sharp";

const photo = process.argv[2] ?? "public/images/banners/about.webp";
const out = process.argv[3] ?? "public/images/about/about-family.webp";
const base = "public/images/about/about-scene.webp";

// the opening of the large left arch, inside its white frame
const box = { left: 134, top: 150, width: 530, height: 751 };
const opening = "M134 901 V406 A256 256 0 0 1 390 150 A274 264 0 0 1 664 414 V901 Z";
// the two frames that sit on top of it stay as they are
const rightArch = "M593 730 V424 A216 216 0 0 1 1025 424 V730 Z";
const babyShape = "M441 982 V772 A185 185 0 0 1 626 587 H793 Q813 587 813 607 V817 A185 185 0 0 1 628 1002 H461 Q441 1002 441 982 Z";

const { width, height } = await sharp(base).metadata();
const mask = Buffer.from(
  `<svg width="${width}" height="${height}"><mask id="m"><path d="${opening}" fill="#fff"/><path d="${rightArch}" fill="#000"/><path d="${babyShape}" fill="#000"/></mask><rect width="100%" height="100%" fill="#fff" mask="url(#m)"/></svg>`,
);
const fitted = await sharp(photo).resize(box.width, box.height, { fit: "cover", position: "centre" }).toBuffer();
const layer = await sharp({ create: { width, height, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } } })
  .composite([{ input: fitted, left: box.left, top: box.top }, { input: mask, blend: "dest-in" }])
  .png()
  .toBuffer();
await sharp(base).composite([{ input: layer }]).webp({ quality: 88 }).toFile(out);
console.log("wrote", out);
