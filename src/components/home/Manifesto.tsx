"use client";

import Image from "next/image";
import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { onLenisScroll } from "../SmoothScroll";

gsap.registerPlugin(ScrollTrigger);

const line = "There’s a path back to what matters most — aliveness, presence, authentic expression.";

export default function Manifesto() {
  const root = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const el = root.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      // Words "breathe in" as the line scrolls through the viewport
      gsap.fromTo(
        ".m-word",
        { opacity: 0.14 },
        {
          opacity: 1,
          stagger: 0.08,
          ease: "none",
          scrollTrigger: { trigger: ".m-line", start: "top 80%", end: "bottom 45%", scrub: true },
        },
      );
      gsap.utils.toArray<HTMLElement>(".m-img").forEach((img, i) => {
        gsap.fromTo(img, { yPercent: 8 + i * 6 }, { yPercent: -8 - i * 4, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } });
      });
    }, el);
    const off = onLenisScroll(ScrollTrigger.update);
    return () => {
      off();
      ctx.revert();
    };
  }, []);

  return (
    <section ref={root} className="relative overflow-hidden bg-shell">
      <div className="container-x grid items-center gap-12 py-12 lg:grid-cols-12 lg:gap-10 lg:py-16">
        <div className="lg:col-span-7">
          <h2 className="heading text-navy">The Lost Art of Being Human</h2>
          <p className="m-line mt-8 text-[clamp(1.4rem,1.05rem+1.4vw,2.3rem)] font-extralight leading-[1.35] tracking-wide text-ink">
            {line.split(" ").map((w, i) => (
              <span key={i} className="m-word inline-block pr-[0.28em]">
                {w}
              </span>
            ))}
          </p>
          <ul className="mt-10 grid gap-px overflow-hidden rounded-2xl bg-navy/10 sm:grid-cols-3">
            {[
              ["Breathe deeply", "Meet yourself with curiosity"],
              ["Connect authentically", "Grow in circles, not alone"],
              ["Come home", "To presence and aliveness"],
            ].map(([t, d]) => (
              <li key={t} className="bg-white/70 p-5">
                <p className="text-lg font-light tracking-wide text-navy">{t}</p>
                <p className="muted mt-1 text-sm">{d}</p>
              </li>
            ))}
          </ul>
        </div>

        <div className="relative grid h-[460px] grid-cols-2 gap-3 sm:h-[560px] lg:col-span-5">
          <div className="m-img relative overflow-hidden rounded-3xl">
            <Image
              src="/images/202510-breathwork-and-icebath-combined-facilitator-training-breathingcold-bali.webp"
              alt="Alexandre in an ice bath, guiding a participant beside him"
              fill
              sizes="(min-width:1024px) 20vw, 50vw"
              className="object-cover"
            />
          </div>
          <div className="grid gap-3">
            <div className="m-img relative overflow-hidden rounded-3xl">
              <Image src="/images/202510-icebath-legs-in-ice-cubes-for-breathingcoldbali.webp" alt="Legs submerged in an ice bath" fill sizes="(min-width:1024px) 20vw, 50vw" className="object-cover" />
            </div>
            <div className="m-img relative overflow-hidden rounded-3xl">
              <Image src="/images/202302-bw16.webp" alt="Group meditating together in a sunlit field" fill sizes="(min-width:1024px) 20vw, 50vw" className="object-cover" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
