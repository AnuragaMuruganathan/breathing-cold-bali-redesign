// Shrink /public for deployment.
// Usage: node scripts/optimize-images.mjs [--dry]
// - Images referenced by src/ or content/blog.json are resized (max 1920px) and re-encoded as WebP;
//   every reference is rewritten to the new file name.
// - Images nothing references, and the originals that were replaced, move to .image-archive/
//   (gitignored), so nothing is lost and nothing ships.
// - Blog HTML: WordPress lazy-load leftovers (blank data: src + data-src) become real <img> tags
//   with width/height, loading="lazy" and decoding="async".
import fs from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const ROOT = path.resolve(import.meta.dirname, "..");
const PUB = path.join(ROOT, "public");
const ARCHIVE = path.join(ROOT, ".image-archive");
const DRY = process.argv.includes("--dry");
const MAX = 1920;
const QUALITY = 78;
const RECOMPRESS_WEBP_OVER = 350 * 1024;
const RASTER = /\.(jpe?g|png)$/i;

async function walk(dir, exts) {
  const out = [];
  for (const e of await fs.readdir(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) out.push(...(await walk(p, exts)));
    else if (exts.test(e.name)) out.push(p);
  }
  return out;
}

const sources = [...(await walk(path.join(ROOT, "src"), /\.(tsx?|css)$/)), path.join(ROOT, "content", "blog.json")];
const texts = new Map(await Promise.all(sources.map(async (f) => [f, await fs.readFile(f, "utf8")])));
const corpus = [...texts.values()].join("\n");

const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
// A file name only counts when it stands alone: /images/<name> or "<name>" (graduates.ts passes bare names).
const refRe = (name) => new RegExp(`(?<=[/"'\`])${esc(name)}(?=[^a-z0-9._-]|$)`, "gi");
// Voices.tsx builds review-photo paths from hashes.
const HASH_PREFIX = "202510-chijpziazh890i0r5auvkyrn-ee_img_";
const isUsed = (name) => refRe(name).test(corpus) || (name.startsWith(HASH_PREFIX) && corpus.includes(name.slice(HASH_PREFIX.length, -4)));

const fmt = (n) => `${(n / 1024 / 1024).toFixed(1)} MB`;
let before = 0, after = 0, archived = 0;
const renames = new Map(); // old name -> new name (within the same folder)
const dims = new Map(); // final public path -> { width, height }

for (const folder of ["images", "brand"]) {
  const dir = path.join(PUB, folder);
  const files = (await fs.readdir(dir)).filter((f) => /\.(jpe?g|png|webp|gif|avif)$/i.test(f));
  const taken = new Set(files.map((f) => f.toLowerCase()));

  for (const name of files) {
    const file = path.join(dir, name);
    const size = (await fs.stat(file)).size;
    before += size;

    if (!isUsed(name)) {
      archived += size;
      if (!DRY) {
        await fs.mkdir(path.join(ARCHIVE, folder), { recursive: true });
        await fs.rename(file, path.join(ARCHIVE, folder, name));
      }
      continue;
    }

    const convert = RASTER.test(name) && !(folder === "brand" && size < 50 * 1024);
    const recompress = /\.webp$/i.test(name) && size > RECOMPRESS_WEBP_OVER;
    if (!convert && !recompress) {
      const m = await sharp(file).metadata();
      dims.set(`/${folder}/${name}`, { width: m.width, height: m.height });
      after += size;
      continue;
    }

    let target = name;
    if (convert) {
      target = name.replace(RASTER, ".webp");
      // x.jpg and x.png can both exist: keep names unique.
      for (let i = 2; taken.has(target.toLowerCase()); i++) target = name.replace(RASTER, `-${i}.webp`);
      taken.add(target.toLowerCase());
    }

    const input = await fs.readFile(file);
    const { data, info } = await sharp(input)
      .rotate()
      .resize({ width: MAX, height: MAX, fit: "inside", withoutEnlargement: true })
      .webp({ quality: QUALITY, effort: 5, smartSubsample: true })
      .toBuffer({ resolveWithObject: true });

    // A re-encode that doesn't help (already tight webp) keeps the original bytes.
    const keepOriginal = !convert && data.length >= size;
    dims.set(`/${folder}/${target}`, keepOriginal ? await sharp(input).metadata().then((m) => ({ width: m.width, height: m.height })) : { width: info.width, height: info.height });
    after += keepOriginal ? size : data.length;
    if (DRY || keepOriginal) continue;

    await fs.mkdir(path.join(ARCHIVE, folder), { recursive: true });
    await fs.rename(file, path.join(ARCHIVE, folder, name));
    await fs.writeFile(path.join(dir, target), data);
    if (target !== name) renames.set(name, target);
  }
}

// Rewrite references
for (const [file, text] of texts) {
  let next = text;
  for (const [from, to] of renames) next = next.replace(refRe(from), to);
  if (file.endsWith("Voices.tsx")) next = next.replace("ee_img_${h}.jpg", "ee_img_${h}.webp");
  if (file.endsWith("blog.json")) next = fixBlog(next);
  if (next !== text && !DRY) await fs.writeFile(file, next);
}

// Keep the import manifest's keys in step with the renamed files.
const manifestFile = path.join(ROOT, "content", "assets.json");
const manifest = JSON.parse(await fs.readFile(manifestFile, "utf8"));
const renamedManifest = Object.fromEntries(
  Object.entries(manifest).map(([k, v]) => {
    const base = k.split("/").pop();
    return [renames.has(base) ? k.replace(base, renames.get(base)) : k, v];
  }),
);
if (!DRY) await fs.writeFile(manifestFile, JSON.stringify(renamedManifest, null, 1) + "\n");

function fixBlog(json) {
  const posts = JSON.parse(json);
  for (const p of posts) {
    p.content = p.content.replace(/<img\b([^>]*?)\/?>/gi, (_, attrs) => {
      const get = (n) => attrs.match(new RegExp(`\\s${n}="([^"]*)"`))?.[1];
      let src = get("data-src") || get("src");
      if (!src || src.startsWith("data:")) return "";
      const alt = get("alt") ?? "";
      const d = dims.get(src);
      const size = d ? ` width="${d.width}" height="${d.height}"` : "";
      return `<img src="${src}" alt="${alt}"${size} loading="lazy" decoding="async" />`;
    });
  }
  return JSON.stringify(posts, null, 1) + "\n";
}

console.log(`${DRY ? "[dry run] " : ""}public images: ${fmt(before)} -> ${fmt(after)} shipped, ${fmt(archived)} unused archived, ${renames.size} converted to WebP`);
