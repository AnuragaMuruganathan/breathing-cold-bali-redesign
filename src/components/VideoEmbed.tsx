"use client";

import Image from "next/image";
import { useState } from "react";
import type { Img, VideoRef } from "@/content/types";
import { cn } from "@/lib/cn";

export function parseVideo(ref: VideoRef) {
  const [kind, id] = ref.split(":");
  if (kind === "youtube")
    return {
      src: `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`,
      // 1280px thumbnail; not every video has one, so fall back to the 480px one.
      thumb: `https://i.ytimg.com/vi/${id}/maxresdefault.jpg`,
      fallback: `https://i.ytimg.com/vi/${id}/hqdefault.jpg`,
    };
  return { src: `https://player.vimeo.com/video/${id}?autoplay=1&dnt=1`, thumb: null, fallback: null };
}

/** Lightweight click-to-load video: no third-party JS until the visitor presses play. */
export default function VideoEmbed({
  video,
  poster,
  title = "Video",
  lang = "en",
  className,
}: {
  video: VideoRef;
  poster?: Img;
  title?: string;
  lang?: "en" | "fr";
  className?: string;
}) {
  const [play, setPlay] = useState(false);
  const { src, thumb, fallback } = parseVideo(video);
  const [thumbSrc, setThumbSrc] = useState(thumb);
  return (
    <div className={cn("relative aspect-video overflow-hidden rounded-3xl bg-navy-deep", className)}>
      {play ? (
        <iframe src={src} title={title} allow="autoplay; fullscreen; picture-in-picture" allowFullScreen className="absolute inset-0 h-full w-full" />
      ) : (
        <button
          type="button"
          onClick={() => setPlay(true)}
          className="group absolute inset-0 cursor-pointer"
          aria-label={`${lang === "fr" ? "Lire la vidéo" : "Play video"}: ${title}`}
        >
          {poster ? (
            <Image
              src={poster.src}
              alt={poster.alt}
              fill
              sizes="(min-width: 1024px) 60vw, 100vw"
              className={cn("object-cover transition-transform duration-[1.2s] ease-breath group-hover:scale-105", poster.position)}
            />
          ) : thumbSrc ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={thumbSrc}
              alt=""
              loading="lazy"
              // YouTube answers a missing maxres thumbnail with a 120px grey placeholder rather than an error.
              onLoad={(e) => fallback && e.currentTarget.naturalWidth < 400 && setThumbSrc(fallback)}
              onError={() => fallback && setThumbSrc(fallback)}
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1.2s] ease-breath group-hover:scale-105"
            />
          ) : null}
          <span className="absolute inset-0 bg-gradient-to-t from-abyss/70 via-abyss/20 to-transparent" />
          <span className="absolute left-1/2 top-1/2 grid h-14 w-14 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-abyss/40 ring-1 ring-white/60 backdrop-blur-md transition duration-500 group-hover:scale-110 group-hover:bg-ice md:h-20 md:w-20">
            <svg aria-hidden viewBox="0 0 24 24" className="ml-1 h-4 w-4 text-white group-hover:text-abyss md:h-[22px] md:w-[22px]">
              <path d="M6 4l14 8-14 8z" fill="currentColor" />
            </svg>
          </span>
        </button>
      )}
    </div>
  );
}
