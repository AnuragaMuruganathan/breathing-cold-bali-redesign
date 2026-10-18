import type { Metadata } from "next";
import PostCard from "@/components/PostCard";
import Reveal from "@/components/Reveal";
import { ClosingCta } from "@/components/sections/Sections";
import { allPosts } from "@/lib/blog";

export const metadata: Metadata = {
  title: "Journal — Breathwork, Ice Baths & Facilitation",
  description: "Articles by Alexandre Tsuk on breathwork, ice baths, the nervous system and becoming a facilitator.",
  alternates: { canonical: "/blog/" },
};

export default function BlogIndex() {
  const [lead, ...rest] = allPosts;
  return (
    <>
      <section className="bg-abyss pb-14 pt-36 text-white lg:pb-16 lg:pt-44">
        <div className="container-x grid gap-6 lg:grid-cols-2 lg:items-end">
          <h1 className="display text-[clamp(2.6rem,1.4rem+5vw,6rem)]">Journal</h1>
          <p className="lead max-w-lg text-white/75 lg:justify-self-end">Breath, cold, connection — notes from the training room in Bali.</p>
        </div>
      </section>
      <section className="tone-sand pb-16 pt-12 lg:pb-24 lg:pt-16">
        <h2 className="sr-only">All articles</h2>
        <div className="container-x grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
          <Reveal className="sm:col-span-2 lg:row-span-2 [&>a]:h-full">
            <PostCard post={lead} large />
          </Reveal>
          {rest.map((p, i) => (
            <Reveal key={p.slug} delay={(i % 3) * 0.06} className="[&>a]:h-full">
              <PostCard post={p} />
            </Reveal>
          ))}
        </div>
      </section>
      <ClosingCta />
    </>
  );
}
