"use client";

import { useEffect } from "react";
import Lenis from "lenis";

// Site-wide smooth scrolling. Lenis drives its own frame loop so GSAP stays out of the shared bundle;
// pages with ScrollTrigger effects subscribe through onLenisScroll().
let lenis: Lenis | null = null;
// Subscribers and their live unsubscribe; children mount before the layout's effect creates Lenis, so they may queue first.
const subs = new Map<() => void, (() => void) | null>();

export function onLenisScroll(fn: () => void) {
  subs.set(fn, lenis ? lenis.on("scroll", fn) : null);
  return () => {
    subs.get(fn)?.();
    subs.delete(fn);
  };
}

export default function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const l = new Lenis({ duration: 1.1, easing: (t) => 1 - Math.pow(1 - t, 4), autoRaf: true });
    lenis = l;
    subs.forEach((_, fn) => subs.set(fn, l.on("scroll", fn)));
    return () => {
      subs.forEach((off, fn) => {
        off?.();
        subs.set(fn, null);
      });
      l.destroy();
      lenis = null;
    };
  }, []);
  return null;
}
