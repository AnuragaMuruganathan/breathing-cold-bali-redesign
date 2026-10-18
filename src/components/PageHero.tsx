"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import type { PageContent } from "@/content/types";
import Button from "./Button";
import { cn } from "@/lib/cn";

const ease = [0.22, 1, 0.36, 1] as const;

export default function PageHero({ hero, compact = false }: { hero: PageContent["hero"]; compact?: boolean }) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "18%"]);
  const scale = useTransform(scrollYProgress, [0, 1], [1.04, reduce ? 1.04 : 1.14]);

  return (
    <section
      ref={ref}
      className={`relative isolate flex overflow-hidden bg-abyss text-white ${compact ? "min-h-[64svh]" : "min-h-[92svh]"} items-end`}
    >
      <motion.div style={{ y, scale }} className="absolute inset-0 -z-10">
        <Image src={hero.image.src} alt={hero.image.alt} fill preload sizes="100vw" quality={85} className={cn("object-cover", hero.image.position)} />
      </motion.div>
      {/* Thin display type over faces needs a real scrim: dark at the bottom where the text sits, and along the left edge */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-abyss via-abyss/60 to-abyss/30" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-abyss/75 via-abyss/30 to-transparent" />

      <div className="container-x w-full pb-12 pt-32 md:pb-16 lg:pb-20">
        <motion.h1
          initial={reduce ? false : { opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, ease }}
          className="display max-w-5xl text-[clamp(2.3rem,1.2rem+4.6vw,5.6rem)]"
        >
          {hero.title}
        </motion.h1>
        {hero.subtitle && (
          <motion.p
            initial={reduce ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.15, ease }}
            className="lead mt-5 max-w-2xl text-white/85"
          >
            {hero.subtitle}
          </motion.p>
        )}

        {(hero.ctas?.length || hero.facts?.length) && (
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3, ease }}
            className="mt-9 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between"
          >
            {hero.ctas?.length ? (
              <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                {hero.ctas.map((c, i) => (
                  <Button key={c.href + c.label} href={c.href} variant={i === 0 ? "ice" : "outline-light"} className="w-full sm:w-auto">
                    {c.label}
                  </Button>
                ))}
              </div>
            ) : (
              <span />
            )}
            {hero.facts?.length ? (
              <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl bg-white/15 ring-1 ring-white/15 backdrop-blur-md sm:flex">
                {hero.facts.map((f) => (
                  // an odd last fact spans the 2-col phone grid instead of sitting beside an empty cell
                  <div key={f.label} className="bg-abyss/45 px-5 py-3.5 last:odd:col-span-2">
                    <dt className="text-xs font-medium uppercase tracking-[0.16em] text-mist">{f.label}</dt>
                    <dd className="mt-1 text-sm font-normal text-white">{f.value}</dd>
                  </div>
                ))}
              </dl>
            ) : null}
          </motion.div>
        )}
      </div>
    </section>
  );
}
