import posts from "../../content/blog.json";

export type Post = {
  slug: string;
  title: string;
  date: string;
  excerpt: string;
  image: string | null;
  content: string;
};

export const allPosts = (posts as Post[]).toSorted((a, b) => b.date.localeCompare(a.date));
export const getPost = (slug: string) => allPosts.find((p) => p.slug === slug);

export const formatDate = (iso: string) =>
  new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(iso));

export const readingTime = (html: string) => Math.max(1, Math.round(html.replace(/<[^>]+>/g, " ").split(/\s+/).length / 220));
