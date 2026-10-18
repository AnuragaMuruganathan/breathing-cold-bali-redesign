import Image from "next/image";
import Link from "next/link";
import { formatDate, type Post } from "@/lib/blog";
import { cn } from "@/lib/cn";

export default function PostCard({ post, large = false }: { post: Post; large?: boolean }) {
  return (
    // Small cards sit sideways on phones (thumbnail + title) so a 20-post index isn't 9,000px of full-width photos.
    <Link
      href={`/${post.slug}/`}
      className={cn(
        "group h-full overflow-hidden rounded-3xl bg-white transition-shadow duration-500 hover:shadow-[0_30px_60px_-30px_rgba(10,61,98,0.35)]",
        large ? "flex flex-col" : "grid grid-cols-[7.5rem_1fr] sm:flex sm:flex-col",
      )}
    >
      <div className={cn("relative overflow-hidden bg-sand", large ? "aspect-[16/10] lg:aspect-auto lg:min-h-[340px] lg:flex-1" : "min-h-full sm:aspect-[4/3] sm:min-h-0")}>
        {post.image && (
          <Image
            src={post.image}
            alt=""
            fill
            sizes={large ? "(min-width:1024px) 60vw, 100vw" : "(min-width:1024px) 30vw, (min-width:640px) 50vw, 120px"}
            className="object-cover transition-transform duration-[1.2s] ease-breath group-hover:scale-105"
          />
        )}
      </div>
      <div className={cn("flex flex-col p-6 lg:p-7", !large && "flex-1 max-sm:p-4")}>
        <time dateTime={post.date} className="text-sm font-medium text-steel">
          {formatDate(post.date)}
        </time>
        <h3 className={cn("mt-2 font-light leading-snug tracking-wide text-ink group-hover:text-navy", large ? "text-2xl lg:text-3xl" : "text-lg sm:text-xl")}>{post.title}</h3>
        <p className={cn("muted mt-3 leading-relaxed", large ? "line-clamp-3" : "line-clamp-2 max-sm:hidden")}>{post.excerpt}</p>
      </div>
    </Link>
  );
}
