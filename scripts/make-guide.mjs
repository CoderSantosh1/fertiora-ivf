import fs from "node:fs";
import { slots } from "./image-slots.mjs";
let md = `# Fertiora image guide

Generate each image with the prompt, save it at **public/images/<file>** (same name, .webp).
If your tool gives PNG/JPG, drop it in the same folder with the same base name and run \`npm run images:convert\`.
Placeholders are created automatically by \`npm run images:placeholders\`; they never overwrite your real images.

| File (in public/images) | Size (px) | Prompt |
|---|---|---|
`;
for (const s of slots) md += `| \`${s.file}\` | ${s.w}x${s.h} | ${s.prompt.replace(/\|/g, "/")} |\n`;
fs.writeFileSync("IMAGES.md", md);
console.log("IMAGES.md written");
