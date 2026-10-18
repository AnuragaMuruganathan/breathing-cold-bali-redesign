"use client";

import Image from "next/image";
import Link from "next/link";
import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { onLenisScroll } from "../SmoothScroll";

gsap.registerPlugin(ScrollTrigger);

const programs = [
  {
    title: "In-Person Facilitator Training",
    line: "Become a GPBA-certified breathwork facilitator in 3 weeks in Bali.",
    facts: ["3 weeks", "Bali", "Nov 15 – Dec 4"],
    href: "/breathwork-facilitator-training-bali/",
    image: "/images/202510-facilitator-training-in-india-or-bali-woman-is-facilitating-breathwork-participants.webp",
    icon: "/images/202606-breathwork-facilitator-training-symbol-white.webp",
  },
  {
    title: "Online Facilitator Training",
    line: "Facilitate transformations. Guide groups and 1-on-1s — from anywhere.",
    facts: ["Online", "GPBA certified", "Live + self-paced"],
    href: "/online/",
    image: "/images/202603-man-seated-doing-400h-breathwork-teacher-training-on-his-laptop-in-a-beautiful-space-with-lots-of-plants-around-him-he-has-his-hand-on-his-heart.webp",
    icon: "/images/202606-online-breathwork-courses-with-beathingcold.webp",
  },
  {
    title: "Essential 11-Week Course",
    line: "Master your breath. Release what’s held. Remember who you are.",
    facts: ["11 weeks", "Your pace", "US$185"],
    href: "/breathwork-online-course/",
    image: "/images/202510-tranformative-jhourney-breathing-cold-bali-woman-looks-enlightened-and-is-in-nature.webp",
    icon: "/images/202606-online-breathwork-courses-with-beathingcold.webp",
  },
  {
    title: "Retreats",
    line: "Experience the Lost Art of Being Human — breath, ice and connection.",
    facts: ["2 days · Bali Nov 8/9", "7 days · Jan & Feb"],
    href: "/breathwork_icebath_experience/",
    image: "/images/202609-waterfall-in-ubud-bali.webp",
    icon: "/images/202606-retreats-breathingcold-experience-transformation-in-ubud.webp",
  },
];

export default function ProgramsScroller() {
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const el = root.current;
    const tr = track.current;
    if (!el || !tr) return;
    const mm = gsap.matchMedia();
    // Pinned horizontal scroll only on large screens with motion allowed
    mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
      const distance = () => tr.scrollWidth - window.innerWidth + 48;
      gsap.to(tr, {
        x: () => -distance(),
        ease: "none",
        scrollTrigger: { trigger: el, start: "top top", end: () => `+=${distance()}`, pin: true, scrub: 0.6, invalidateOnRefresh: true, anticipatePin: 1 },
      });
    });
    const off = onLenisScroll(ScrollTrigger.update);
    return () => {
      off();
      mm.revert();
    };
  }, []);

  return (
    // Pinned horizontal scroll needs motion; with reduced motion the row becomes a normal horizontal scroller at every size.
    <section
      id="programs"
      ref={root}
      className="relative overflow-hidden bg-abyss text-white motion-safe:lg:flex motion-safe:lg:h-[100svh] motion-safe:lg:items-center"
    >
      <div className="container-x pt-16 lg:hidden">
        <h2 className="display text-[clamp(2.2rem,1.4rem+2.6vw,4rem)]">Find Your Path</h2>
        <p className="lead mt-4 max-w-md text-white/70">Train as a facilitator, deepen your own practice, or step away into retreat.</p>
      </div>
      <div
        ref={track}
        className="flex snap-x snap-mandatory scroll-px-(--gutter) gap-5 overflow-x-auto px-(--gutter) pb-16 pt-8 [scrollbar-width:none] lg:pl-[max(3rem,calc((100vw-88rem)/2+3rem))] lg:pr-12 motion-safe:lg:snap-none motion-safe:lg:overflow-visible motion-safe:lg:py-0 motion-reduce:lg:py-20 motion-reduce:lg:[scrollbar-width:thin]"
      >
        <div className="hidden w-[400px] shrink-0 flex-col justify-center pr-10 lg:flex">
          <h2 aria-hidden className="display text-[clamp(2.2rem,1.4rem+2.6vw,4rem)]">Find Your Path</h2>
          <p className="lead mt-5 text-white/70">Train as a facilitator, deepen your own practice, or step away into retreat.</p>
          <p className="mt-8 flex items-center gap-3 text-xs uppercase tracking-[0.25em] text-mist/80 motion-reduce:hidden">
            Scroll
            <span className="h-px w-16 bg-mist/50" />
          </p>
        </div>

        {programs.map((p, i) => (
          <Link
            key={p.title}
            href={p.href}
            className="group relative flex h-[68svh] min-h-[460px] w-[82vw] shrink-0 snap-start flex-col justify-end overflow-hidden rounded-[2rem] sm:w-[420px] lg:h-[74svh] lg:w-[460px]"
          >
            <Image src={p.image} alt="" fill sizes="(min-width:1024px) 460px, 82vw" className="object-cover transition-transform duration-[1.4s] ease-breath group-hover:scale-[1.06]" />
            <div className="absolute inset-0 bg-gradient-to-t from-abyss via-abyss/55 to-abyss/5" />
            <span className="absolute right-6 top-6 text-sm font-light tracking-[0.2em] text-white/70">0{i + 1}</span>
            <div className="relative p-7 lg:p-8">
              <Image src={p.icon} alt="" width={64} height={64} className="h-14 w-14 opacity-90" />
              <h3 className="mt-5 text-[1.7rem] font-extralight leading-tight tracking-wide">{p.title}</h3>
              <p className="mt-3 leading-relaxed text-white/80">{p.line}</p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {p.facts.map((f) => (
                  <li key={f} className="rounded-full bg-white/12 px-3.5 py-1.5 text-xs tracking-wider ring-1 ring-white/20 backdrop-blur">
                    {f}
                  </li>
                ))}
              </ul>
              <span className="mt-6 inline-flex items-center gap-3 text-[0.72rem] font-medium uppercase tracking-[0.22em] text-ice">
                Discover
                <svg aria-hidden width="14" height="14" viewBox="0 0 14 14" className="transition-transform duration-300 group-hover:translate-x-1">
                  <path d="M1 7h11M8 3l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.3" />
                </svg>
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
