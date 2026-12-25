/**
 * Builds the optimized image set served from `public/images`.
 *
 *   node scripts/optimize-images.mjs
 *
 * Raw assets live in `assets/source` (never served) so the originals stay
 * archived while the site only ships WebP files with known dimensions.
 */
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const root = process.cwd();
const src = (...parts) => path.join(root, "assets", "source", ...parts);
const out = (...parts) => {
  const dir = path.join(root, "public", "images", ...parts.slice(0, -1));
  fs.mkdirSync(dir, { recursive: true });
  return path.join(dir, parts[parts.length - 1]);
};

const jobs = [
  // About-section portrait — generated from the updated source portrait.
  {
    input: src("portraits", "ziaul-main.png"),
    output: out("ziaul-portrait.webp"),
    transform: (img) => img.resize({ width: 920 }).webp({ quality: 84, effort: 6 }),
  },
  // Small square avatar used inside the hero intro card.
  // Tighter crop keeps the face clearly framed at 46×46 CSS px.
  {
    input: src("portraits", "ziaul-main.png"),
    output: out("ziaul-avatar.webp"),
    transform: (img) =>
      img
        .extract({ left: 110, top: 80, width: 820, height: 820 })
        .resize({ width: 200, height: 200, fit: "cover" })
        .webp({ quality: 84, effort: 6 }),
  },
  // Featured showcase — fresh capture of the live Nepal Unique Collection store.
  {
    input: src("captures", "nepal-unique-collection-desktop.png"),
    output: out("projects", "nepal-desktop.webp"),
    transform: (img) => img.resize({ width: 1440 }).webp({ quality: 82, effort: 6 }),
  },
  // Phone mockup — crop away the site header, keep the hero onwards.
  {
    input: src("captures", "nepal-unique-collection-mobile.png"),
    output: out("projects", "nepal-mobile.webp"),
    transform: (img) =>
      img
        .extract({ left: 0, top: 300, width: 780, height: 1688 - 300 })
        .resize({ width: 468 })
        .webp({ quality: 80, effort: 6 }),
  },
  // Careye Optical — live GitHub Pages capture.
  {
    input: src("captures", "careye-optical-desktop.png"),
    output: out("projects", "careye-desktop.webp"),
    transform: (img) => img.resize({ width: 1440 }).webp({ quality: 82, effort: 6 }),
  },
  // Weather Dashboard — original repository screenshot (source is 476×273).
  {
    input: src("projects", "weather.jpg"),
    output: out("projects", "weather.webp"),
    transform: (img) => img.webp({ quality: 86, effort: 6 }),
  },
];

let ok = true;
for (const job of jobs) {
  try {
    const info = await job.transform(sharp(job.input)).toFile(job.output);
    console.log(
      `${path.relative(root, job.output).padEnd(44)} ${String(info.width).padStart(4)}×${String(info.height).padEnd(4)} ${(info.size / 1024).toFixed(1)} KB  (${info.format})`,
    );
  } catch (error) {
    ok = false;
    console.error(`FAILED ${job.input}:`, error.message);
  }
}
if (!ok) process.exit(1);
