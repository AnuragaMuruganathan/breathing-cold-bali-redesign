// One-off content + asset import from the live WordPress site.
// Usage: node scripts/scrape.mjs
// Writes raw page outlines to content/raw/*.json, blog posts to content/blog.json,
// and downloads every referenced upload to public/images/.
import fs from "node:fs/promises";
import path from "node:path";

const SITE = "https://breathingcoldbali.com";
const ROOT = path.resolve(import.meta.dirname, "..");
const IMG_DIR = path.join(ROOT, "public", "images");
const RAW_DIR = path.join(ROOT, "content", "raw");
const UA = { "User-Agent": "Mozilla/5.0 (BreathingCold redesign import)" };

const PAGES = [
  "", "about-breathingcold", "breathwork-facilitator-training-bali", "online",
  "breathwork-online-course", "start-here-free-breathwork-masterclass",
  "free-5-day-breathwork-online-course", "conquer-stress-through-breath", "stress2strength",
  "private_retreat", "breathwork_icebath_experience", "live-breathwork-authentic-relating-circling",
  "7-day-nervous-system-and-breathwork-retreat-ubud-bali", "4-day-breathwork-retreat-bali",
  "1-jour-retraites-metamorphose-avec-alex-et-guy", "7-jours-retraites-metamorphose",
  "7-jours-retraites-metamorphose-margaux-alexandre", "graduates", "contact",
  "bali-thank-you", "online-thank-you", "limitedless-2021-x",
];

const decode = (s) =>
  s
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(+n))
    .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)))
    .replace(/&nbsp;/g, " ").replace(/&amp;/g, "&").replace(/&quot;/g, '"')
    .replace(/&#039;|&apos;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">")
    .replace(/&rsquo;|&lsquo;/g, "'").replace(/&ldquo;|&rdquo;/g, '"')
    .replace(/&ndash;/g, "–").replace(/&mdash;/g, "—").replace(/&hellip;/g, "…");
const text = (h) => decode(h.replace(/<br\s*\/?>/gi, " ").replace(/<[^>]+>/g, " ")).replace(/\s+/g, " ").trim();

// Strip WP's -300x200 thumbnails / -scaled suffixes to get the original upload.
const original = (u) => u.replace(/^http:/, "https:").replace(/-\d+x\d+(\.\w+)$/, "$1").replace(/-scaled(\.\w+)$/, "$1");
const localName = (u) => {
  const m = u.match(/uploads\/(\d{4})\/(\d{2})\/(.+)$/);
  const base = decodeURIComponent(m ? m[3] : path.basename(u)).replace(/[^a-zA-Z0-9.\-_]+/g, "-").replace(/-+/g, "-");
  return (m ? `${m[1]}${m[2]}-` : "") + base.toLowerCase();
};

const downloads = new Map();
function collectImages(html) {
  const re = /https?:\/\/breathingcoldbali\.com\/wp-content\/uploads\/[^"'\s)?,]+\.(?:png|jpe?g|webp|gif|svg)/gi;
  const out = [];
  for (const m of html.matchAll(re)) {
    const u = original(m[0]);
    if (!downloads.has(u)) downloads.set(u, localName(u));
    const local = "/images/" + downloads.get(u);
    if (!out.includes(local)) out.push(local);
  }
  return out;
}

function outline(html) {
  let s = html.replace(/<(script|style|noscript|svg)[^>]*>[\s\S]*?<\/\1>/gi, "");
  // drop header/footer chrome
  s = s.replace(/<header[\s\S]*?<\/header>/i, "").replace(/<footer[\s\S]*?<\/footer>/i, "");
  const blocks = [];
  const re = /<(img|iframe)\b([^>]*)>|<(h[1-6]|p|li|a)\b([^>]*)>([\s\S]*?)(?=<\/\3>)/gi;
  for (const raw of s.matchAll(re)) {
    const m = raw[1] ? [raw[0], raw[1], raw[2], ""] : [raw[0], raw[3], raw[4], raw[5]];
    const tag = m[1].toLowerCase();
    if (tag === "img") {
      const src = (m[2].match(/(?:data-src|src)="([^"]+)"/) || [])[1];
      const alt = (m[2].match(/alt="([^"]*)"/) || [])[1] || "";
      if (src && src.includes("/uploads/")) blocks.push({ t: "img", src: "/images/" + localName(original(src)), alt: decode(alt) });
      continue;
    }
    if (tag === "iframe") {
      const src = (m[2].match(/src="([^"]+)"/) || [])[1];
      if (src) blocks.push({ t: "video", src });
      continue;
    }
    if (tag === "a") {
      const href = (m[2].match(/href="([^"]+)"/) || [])[1];
      const t = text(m[3].split(/<\/a>/i)[0]);
      if (href && t && t.length < 60) blocks.push({ t: "a", href: href.replace(SITE, "") || "/", text: t });
      continue;
    }
    const t = text(m[3].split(new RegExp(`</${tag}>`, "i"))[0]);
    if (t && t.length > 1) blocks.push({ t: tag, text: t });
  }
  // de-dupe consecutive repeats (WP often duplicates for mobile/desktop)
  const seen = new Set();
  return blocks.filter((b) => {
    const k = JSON.stringify(b);
    if (seen.has(k)) return false;
    seen.add(k);
    return true;
  });
}

async function get(url, as = "text") {
  for (let i = 0; i < 3; i++) {
    try {
      const r = await fetch(url, { headers: UA });
      if (!r.ok) throw new Error(`${r.status} ${url}`);
      return as === "json" ? r.json() : as === "buf" ? Buffer.from(await r.arrayBuffer()) : r.text();
    } catch (e) {
      if (i === 2) throw e;
    }
  }
}

async function main() {
  await fs.mkdir(IMG_DIR, { recursive: true });
  await fs.mkdir(RAW_DIR, { recursive: true });

  for (const slug of PAGES) {
    try {
      const html = await get(`${SITE}/${slug}${slug ? "/" : ""}`);
      const title = text((html.match(/<title>([\s\S]*?)<\/title>/i) || [])[1] || "");
      const desc = decode((html.match(/<meta name="description" content="([^"]*)"/i) || [])[1] || "");
      const images = collectImages(html);
      const videos = [...new Set([...html.matchAll(/(?:player\.vimeo\.com\/video\/|vimeo\.com\/)(\d{6,})|youtube(?:-nocookie)?\.com\/embed\/([\w-]{11})|youtu\.be\/([\w-]{11})/g)].map((m) => (m[1] ? `vimeo:${m[1]}` : `youtube:${m[2] || m[3]}`)))];
      const faq = [...html.matchAll(/<button[^>]*class="x-acc-header"[\s\S]*?<\/button>\s*<div[^>]*role="tabpanel"[^>]*>([\s\S]*?)<\/div>\s*<\/div>/g)].map((m) => ({
        q: text((m[0].match(/x-acc-header-text">([\s\S]*?)<\/span>/) || [])[1] || ""),
        a: text(m[1]),
      }));
      await fs.writeFile(path.join(RAW_DIR, `${slug || "home"}.json`), JSON.stringify({ slug, title, desc, images, videos, faq, blocks: outline(html) }, null, 1));
      console.log("page", slug || "home", images.length, "imgs");
    } catch (e) {
      console.warn("page failed", slug, e.message);
    }
  }

  // Blog via WP REST API
  const posts = [];
  for (let page = 1; page < 6; page++) {
    let batch;
    try {
      batch = await get(`${SITE}/wp-json/wp/v2/posts?per_page=50&page=${page}&_embed=1`, "json");
    } catch {
      break;
    }
    if (!batch.length) break;
    for (const p of batch) {
      const feat = p._embedded?.["wp:featuredmedia"]?.[0]?.source_url;
      if (feat) collectImages(feat);
      collectImages(p.content.rendered);
      const content = p.content.rendered
        .replace(/https?:\/\/breathingcoldbali\.com\/wp-content\/uploads\/[^"'\s)?,]+\.(?:png|jpe?g|webp|gif)/gi, (u) => "/images/" + localName(original(u)))
        .replace(/\s(srcset|sizes|class|style|width|height|loading|decoding|id)="[^"]*"/g, "")
        .replace(/https?:\/\/breathingcoldbali\.com\//g, "/");
      posts.push({
        slug: p.slug,
        title: text(p.title.rendered),
        date: p.date,
        excerpt: text(p.excerpt.rendered).replace(/\s*\[…\]|\s*Read more.*$/i, ""),
        image: feat ? "/images/" + localName(original(feat)) : null,
        content,
      });
    }
  }
  if (posts.length) await fs.writeFile(path.join(ROOT, "content", "blog.json"), JSON.stringify(posts, null, 1));
  console.log("posts", posts.length);

  // Download images (limited concurrency)
  const list = [...downloads.entries()];
  let i = 0, ok = 0;
  const failed = [];
  async function worker() {
    while (i < list.length) {
      const [url, name] = list[i++];
      const dest = path.join(IMG_DIR, name);
      try {
        await fs.access(dest);
        ok++;
        continue;
      } catch {}
      try {
        await fs.writeFile(dest, await get(url, "buf"));
        ok++;
      } catch (e) {
        failed.push(url);
      }
    }
  }
  await Promise.all(Array.from({ length: 8 }, worker));
  await fs.writeFile(path.join(ROOT, "content", "assets.json"), JSON.stringify(Object.fromEntries(list.map(([u, n]) => ["/images/" + n, u])), null, 1));
  console.log(`images ok=${ok} failed=${failed.length}`);
  if (failed.length) console.log(failed.join("\n"));
}

main();
