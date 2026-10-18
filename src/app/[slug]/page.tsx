import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageHero from "@/components/PageHero";
import PostCard from "@/components/PostCard";
import Button from "@/components/Button";
import { ClosingCta, RenderSection } from "@/components/sections/Sections";
import { getPage, pages } from "@/content/pages";
import { allPosts, formatDate, getPost, readingTime } from "@/lib/blog";

// Pages and blog posts share the root URL space, exactly like the WordPress site.

export function generateStaticParams() {
  return [...pages.map((p) => ({ slug: p.slug })), ...allPosts.map((p) => ({ slug: p.slug }))];
}

export async function generateMetadata({ params }: PageProps<"/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const page = getPage(slug);
  if (page)
    return {
      title: { absolute: page.meta.title },
      description: page.meta.description,
      alternates: { canonical: `/${slug}/` },
      openGraph: { title: page.meta.title, description: page.meta.description, images: [page.hero.image.src] },
    };
  const post = getPost(slug);
  if (post)
    return {
      title: post.title,
      description: post.excerpt.slice(0, 155),
      alternates: { canonical: `/${slug}/` },
      openGraph: { type: "article", title: post.title, publishedTime: post.date, images: post.image ? [post.image] : undefined },
    };
  return {};
}

export default async function Page({ params }: PageProps<"/[slug]">) {
  const { slug } = await params;
  const page = getPage(slug);
  if (page) {
    // The shared "Come as you are" band closes every page, so a page's own trailing CTA is dropped.
    const sections = page.sections.at(-1)?.type === "cta" ? page.sections.slice(0, -1) : page.sections;
    return (
      <div lang={page.lang}>
        <PageHero hero={page.hero} compact={page.sections.length <= 3} />
        {sections.map((s, i) => (
          <RenderSection key={i} s={s} lang={page.lang} prev={sections[i - 1]?.type} />
        ))}
        <ClosingCta lang={page.lang} />
      </div>
    );
  }

  const post = getPost(slug);
  if (!post) notFound();
  const related = allPosts.filter((p) => p.slug !== slug).slice(0, 3);

  return (
    <article>
      <header className="relative isolate overflow-hidden bg-abyss pb-14 pt-36 text-white lg:pb-20 lg:pt-44">
        {post.image && (
          <>
            <Image src={post.image} alt="" fill preload sizes="100vw" className="-z-10 object-cover opacity-35" />
            <div className="absolute inset-0 -z-10 bg-gradient-to-t from-abyss via-abyss/70 to-abyss/40" />
          </>
        )}
        <div className="container-x max-w-6xl">
          <Link href="/blog/" className="tracked text-mist/80 transition-colors hover:text-ice">
            ← Journal
          </Link>
          <h1 className="mt-6 max-w-4xl text-[clamp(2rem,1.3rem+2.8vw,3.9rem)] font-extralight leading-[1.1] tracking-wide">{post.title}</h1>
          <p className="mt-6 text-sm tracking-wider text-white/65">
            <time dateTime={post.date}>{formatDate(post.date)}</time> · {readingTime(post.content)} min read · Alexandre Tsuk
          </p>
        </div>
      </header>

      <div className="tone-light">
        <div className="container-x grid max-w-6xl gap-12 py-14 lg:grid-cols-[1fr_280px] lg:py-20">
          <div className="prose-bc min-w-0 max-w-[44rem]" dangerouslySetInnerHTML={{ __html: post.content }} />
          {/* Phones already get this pitch in the closing band; the card would be a third CTA in a row there */}
          <aside className="hidden lg:sticky lg:top-28 lg:block lg:self-start">
            <div className="rounded-3xl bg-navy p-7 text-white">
              <p className="text-xl font-light leading-snug tracking-wide">Become a certified breathwork facilitator</p>
              <p className="mt-3 text-sm leading-relaxed text-white/70">GPBA-certified, in Bali or online. 534+ graduates in 40+ countries.</p>
              <div className="mt-6 grid gap-3">
                <Button href="/breathwork-facilitator-training-bali/" className="w-full">Bali training</Button>
                <Button href="/online/" variant="outline-light" className="w-full">Online training</Button>
              </div>
            </div>
          </aside>
        </div>
      </div>

      <section className="section tone-sand">
        <div className="container-x">
          <h2 className="heading-sm">Keep reading</h2>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((p) => (
              <PostCard key={p.slug} post={p} />
            ))}
          </div>
        </div>
      </section>

      <ClosingCta />
    </article>
  );
}
