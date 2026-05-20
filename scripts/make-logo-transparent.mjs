import sharp from "sharp";
import { copyFileSync, renameSync, unlinkSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");
const logoPath = path.join(root, "src/assets/logo.png");

const { data, info } = await sharp(logoPath).ensureAlpha().raw().toBuffer({ resolveWithObject: true });

for (let i = 0; i < data.length; i += 4) {
  const r = data[i];
  const g = data[i + 1];
  const b = data[i + 2];
  const avg = (r + g + b) / 3;

  if (avg >= 248) {
    data[i + 3] = 0;
  } else if (avg >= 228) {
    const fade = Math.round(((248 - avg) / 20) * 255);
    data[i + 3] = Math.min(data[i + 3], fade);
  }
}

const tempPath = path.join(root, "src/assets/logo-transparent.png");

await sharp(data, {
  raw: { width: info.width, height: info.height, channels: 4 },
})
  .png()
  .toFile(tempPath);

try {
  unlinkSync(logoPath);
} catch {
  /* ignore if missing */
}
renameSync(tempPath, logoPath);
copyFileSync(logoPath, path.join(root, "public/logo.png"));
console.log("Logo background removed:", logoPath);
