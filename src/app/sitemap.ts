import type { MetadataRoute } from "next";
import { pages } from "@/content/pages";
import { allPosts } from "@/lib/blog";
import { SITE_URL } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const hidden = new Set(["bali-thank-you", "online-thank-you"]);
  return [
    { url: `${SITE_URL}/`, priority: 1 },
    { url: `${SITE_URL}/blog/`, priority: 0.6 },
    ...pages.filter((p) => !hidden.has(p.slug)).map((p) => ({ url: `${SITE_URL}/${p.slug}/`, priority: 0.8 })),
    ...allPosts.map((p) => ({ url: `${SITE_URL}/${p.slug}/`, lastModified: p.date, priority: 0.5 })),
  ];
}
