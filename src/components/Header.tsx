"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { nav, navLinks } from "@/content/site";
import { cn } from "@/lib/cn";

export default function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState<string | null>(null);
  const [mobile, setMobile] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close menus on route change (state reset during render, no effect needed)
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setOpen(null);
    setMobile(false);
  }

  useEffect(() => {
    document.documentElement.style.overflow = mobile ? "hidden" : "";
  }, [mobile]);

  const solid = scrolled || open !== null;

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,color] duration-500",
        solid ? "bg-shell/92 text-navy shadow-[0_1px_0_rgba(10,61,98,0.08)] backdrop-blur-xl" : "text-white",
      )}
      onMouseLeave={() => setOpen(null)}
    >
      <div className="container-x flex h-[72px] items-center justify-between gap-6 lg:h-20">
        <Link href="/" aria-label="BreathingCold — home" className="relative block h-12 w-[170px] shrink-0 lg:h-[54px] lg:w-[196px]">
          <Image
            src="/brand/logo-header.png"
            alt=""
            fill
            sizes="400px"
            quality={85}
            className={cn("object-contain object-left drop-shadow-[0_1px_8px_rgba(4,27,45,0.55)] transition-opacity duration-500", solid ? "opacity-0" : "opacity-100")}
            preload
          />
          <Image
            src="/brand/logo-header-blue.png"
            alt="BreathingCold"
            fill
            sizes="400px"
            quality={85}
            className={cn("object-contain object-left transition-opacity duration-500", solid ? "opacity-100" : "opacity-0")}
          />
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
          {nav.map((g) => (
            <button
              key={g.label}
              type="button"
              aria-expanded={open === g.label}
              onMouseEnter={() => setOpen(g.label)}
              onFocus={() => setOpen(g.label)}
              onClick={() => setOpen(open === g.label ? null : g.label)}
              className="flex h-11 cursor-pointer items-center gap-1.5 rounded-full px-3 text-[0.82rem] font-medium uppercase tracking-[0.16em] xl:px-4 xl:text-[0.92rem] transition-opacity hover:opacity-70"
            >
              {g.label}
              <svg aria-hidden width="9" height="9" viewBox="0 0 10 10" className={cn("transition-transform duration-300", open === g.label && "rotate-180")}>
                <path d="M1 3l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.2" />
              </svg>
            </button>
          ))}
          {navLinks.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onMouseEnter={() => setOpen(null)}
              className={cn(
                "flex h-11 items-center rounded-full px-3 text-[0.82rem] font-medium uppercase tracking-[0.16em] xl:px-4 xl:text-[0.92rem] transition-opacity hover:opacity-70",
                pathname === l.href && "underline decoration-ice decoration-2 underline-offset-8",
              )}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href="/live-breathwork-authentic-relating-circling/"
            className={cn(
              "hidden min-h-11 items-center rounded-full px-5 text-[0.76rem] font-medium uppercase tracking-[0.16em] transition-colors duration-300 sm:inline-flex",
              solid ? "bg-navy text-white hover:bg-navy-deep" : "bg-white/12 text-white ring-1 ring-white/40 backdrop-blur hover:bg-white hover:text-navy",
            )}
          >
            Join Online Session
          </Link>
          <button
            type="button"
            className="relative flex h-11 w-11 cursor-pointer items-center justify-center lg:hidden"
            aria-label={mobile ? "Close menu" : "Open menu"}
            aria-expanded={mobile}
            onClick={() => setMobile((m) => !m)}
          >
            <span className={cn("absolute h-px w-6 bg-current transition-transform duration-300", mobile ? "rotate-45" : "-translate-y-1")} />
            <span className={cn("absolute h-px w-6 bg-current transition-transform duration-300", mobile ? "-rotate-45" : "translate-y-1")} />
          </button>
        </div>
      </div>

      {/* Desktop mega menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            key={open}
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-x-0 top-full hidden border-t border-navy/8 bg-shell text-navy shadow-[0_30px_60px_-30px_rgba(4,27,45,0.35)] lg:block"
          >
            {nav
              .filter((g) => g.label === open)
              .map((g) => (
                <div key={g.label} className="container-x grid grid-cols-[1fr_340px] gap-10 py-8">
                  <ul className="grid grid-cols-2 gap-x-8 gap-y-1">
                    {g.items.map((it) => (
                      <li key={it.href + it.label}>
                        <Link href={it.href} className="group block rounded-2xl px-5 py-4 transition-colors hover:bg-sand-light">
                          <span className="block text-lg font-light tracking-wide">{it.label}</span>
                          {it.note && <span className="mt-0.5 block text-sm text-ink-soft">{it.note}</span>}
                        </Link>
                      </li>
                    ))}
                  </ul>
                  {g.image && (
                    <div className="relative h-44 overflow-hidden rounded-2xl">
                      <Image src={g.image} alt="" fill sizes="340px" className="object-cover" />
                    </div>
                  )}
                </div>
              ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobile && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-x-0 bottom-0 top-[72px] overflow-y-auto overscroll-contain bg-navy text-white lg:hidden"
          >
            <nav aria-label="Mobile" className="container-x flex flex-col gap-7 pb-16 pt-6">
              {nav.map((g, gi) => (
                <motion.div
                  key={g.label}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 + gi * 0.06, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                >
                  <p className="tracked mb-2 text-mist/70">{g.label}</p>
                  <ul>
                    {g.items.map((it) => (
                      <li key={it.href + it.label}>
                        <Link href={it.href} className="block border-b border-white/10 py-3 text-xl font-extralight tracking-wide">
                          {it.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ))}
              <div className="grid grid-cols-2 gap-3">
                {navLinks.map((l) => (
                  <Link key={l.href} href={l.href} className="rounded-full border border-white/25 py-3 text-center text-sm uppercase tracking-[0.2em]">
                    {l.label}
                  </Link>
                ))}
              </div>
              <Link href="/live-breathwork-authentic-relating-circling/" className="rounded-full bg-ice py-4 text-center text-xs font-medium uppercase tracking-[0.2em] text-abyss">
                Join Online Session
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
