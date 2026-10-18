"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import Button from "../Button";

const ease = [0.22, 1, 0.36, 1] as const;
const words = ["Breathwork", "Ice Bath", "Authentic Relating", "Circling", "Nervous System", "Trauma-Informed", "Community"];

export default function HomeHero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "22%"]);
  const scale = useTransform(scrollYProgress, [0, 1], [1.05, reduce ? 1.05 : 1.18]);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, reduce ? 1 : 0]);

  return (
    <section ref={ref} className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-abyss text-white">
      <motion.div style={{ y, scale }} className="absolute inset-0 -z-10">
        <Image
          src="/images/202609-alexandre-with-students-with-mouth-tape-on-a-breathwork-retreat.webp"
          alt="Alexandre with students during a breathwork retreat in Bali"
          fill
          preload
          quality={85}
          sizes="100vw"
          className="hidden object-cover md:block"
        />
        <Image
          src="/images/202609-group-of-breathwork-retreat-ubud-bali-with-breathingcold.webp"
          alt="BreathingCold participants in a joyful group hug in Bali"
          fill
          preload
          sizes="100vw"
          className="object-cover object-[45%_center] md:hidden"
        />
      </motion.div>
      {/* Scrim: overall darkening plus a soft pool behind the centred headline so thin type never runs over bright faces */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-abyss/60 via-abyss/45 to-abyss" />
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_60%_45%_at_50%_45%,rgba(4,27,45,0.55),transparent)]" />

      <motion.div style={{ opacity: fade }} className="container-x flex flex-1 flex-col items-center justify-center pb-10 pt-32 text-center">
        <motion.h1
          initial={reduce ? false : { opacity: 0, letterSpacing: "0.5em" }}
          animate={{ opacity: 1, letterSpacing: "0.16em" }}
          transition={{ duration: 1.6, ease }}
          className="display max-w-6xl text-[clamp(2.5rem,0.9rem+6.4vw,7.4rem)]"
        >
          Awaken the Leader Within
        </motion.h1>
        <motion.p
          initial={reduce ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5, ease }}
          className="lead mt-6 max-w-xl text-white/85"
        >
          Become part of a movement inspiring conscious change.
        </motion.p>
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.7, ease }}
          className="mt-10 flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row"
        >
          <Button href="/breathwork-facilitator-training-bali/">Facilitator Training</Button>
          <Button href="#programs" variant="outline-light">Explore all programmes</Button>
        </motion.div>
      </motion.div>

      {/* trust bar */}
      <div className="container-x relative flex flex-col items-center justify-between gap-5 pb-6 sm:flex-row">
        <div className="flex items-center gap-4">
          <Image src="/brand/gpba.webp" alt="GPBA certified breathwork school" width={56} height={56} className="h-12 w-auto" />
          <p className="text-left text-xs leading-snug tracking-wider text-white/75">
            GPBA-certified school
            <br />
            534+ facilitators · 40+ countries
          </p>
        </div>
        <a
          href="https://search.google.com/local/reviews?placeid=ChIJPZIazH890i0R5aUvkyRN-eE"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-3 text-xs tracking-wider text-white/80 hover:text-white"
        >
          <span className="text-2xl font-extralight text-white">5.0</span>
          <span aria-hidden className="text-ice">★★★★★</span>
          <span>266 Google reviews</span>
        </a>
      </div>

      {/* marquee */}
      <div className="relative overflow-hidden border-t border-white/10 bg-abyss/40 py-4 backdrop-blur-sm" aria-hidden>
        <div className="flex w-max animate-marquee gap-12 whitespace-nowrap">
          {[...words, ...words, ...words, ...words].map((w, i) => (
            <span key={i} className="flex items-center gap-12 text-sm font-extralight uppercase tracking-[0.35em] text-mist/80">
              {w}
              <span className="h-1.5 w-1.5 rotate-45 border border-ice/80" />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
