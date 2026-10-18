import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { contact, LIVE, nav, navLinks, socials } from "@/content/site";
import Hexagon from "./Hexagon";
import SocialIcon from "./SocialIcon";

// Cached so the year is fixed at build time instead of being an unstable prerender value.
async function Year() {
  "use cache";
  return new Date().getFullYear();
}

const linkCls ="transition-colors duration-300 hover:text-ice";

function Column({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div>
      <p className="text-[0.78rem] font-medium uppercase tracking-[0.24em] text-white">{title}</p>
      <span aria-hidden className="mt-3 block h-0.5 w-7 rounded-full bg-ice" />
      {/* Links carry their own vertical padding so each row is a comfortable tap target on phones */}
      <ul className="mt-2.5 text-[0.95rem] leading-snug text-white/85 short:mt-2 short:text-[0.9rem] [&_a]:inline-block [&_a]:py-1.5 lg:[&_a]:py-1 short:[&_a]:py-0.5">{children}</ul>
    </div>
  );
}

export default function Footer() {
  return (
    <footer className="relative isolate overflow-hidden bg-[#0b2745] text-white lg:flex lg:min-h-(--footer-h) lg:flex-col">
      {/* Background: misty ridges, snowy peak on the left, logo hexagon on the right */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <Image
          src="/images/202510-blue-calm-mountains-for-breathingcoldbali.webp"
          alt=""
          fill
          sizes="100vw"
          className="object-cover object-bottom opacity-20 mix-blend-luminosity [mask-image:linear-gradient(to_bottom,transparent_15%,black_70%)] lg:opacity-30"
        />
        <Image
          src="/brand/footer-peak.webp"
          alt=""
          width={258}
          height={540}
          className="absolute -left-16 top-0 h-[80%] w-auto max-w-none opacity-80 xl:left-0 [mask-image:linear-gradient(to_right,black_45%,transparent),linear-gradient(to_bottom,black_70%,transparent)] [mask-composite:intersect]"
        />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_0%,rgba(30,80,130,0.35),transparent_60%),linear-gradient(to_bottom,transparent_55%,rgba(8,30,55,0.85))]" />
        <Hexagon
          rings={9}
          className="absolute -right-32 -top-28 w-[480px] text-ice/15 drop-shadow-[0_0_6px_rgba(0,200,248,0.35)] lg:text-ice/35"
        />
      </div>

      <div className="container-x grid grid-cols-2 gap-x-6 gap-y-8 pb-6 pt-10 lg:flex-1 lg:content-center lg:grid-cols-[1.6fr_1.15fr_1.15fr_1.35fr_1fr] lg:gap-10 lg:pb-6 lg:pt-9 short:pb-4 short:pt-6">
        <div className="col-span-2 lg:col-span-1 [text-shadow:0_1px_12px_rgba(6,26,48,0.7)]">
          <Link href="/" aria-label="BreathingCold — home" className="inline-block">
            <Image src="/brand/logo-white-bright.png" alt="BreathingCold" width={408} height={154} className="h-auto w-[170px]" />
          </Link>
          <p className="mt-3 max-w-[24rem] text-base leading-relaxed text-white/90 short:text-[0.95rem] short:leading-normal">
            Breathwork, ice bath &amp; authentic connection — helping people come home to themselves.
          </p>
          <ul className="mt-4 flex flex-wrap gap-3">
            {socials.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  target={s.href.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="grid h-11 w-11 place-items-center rounded-full text-white ring-1 ring-white/35 transition duration-300 hover:bg-white/10 hover:text-ice hover:ring-ice/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ice"
                >
                  <SocialIcon name={s.label} />
                </a>
              </li>
            ))}
          </ul>
        </div>

        {nav.map((g) => (
          <Column key={g.label} title={g.label}>
            {g.items.map((it) => (
              <li key={it.href + it.label}>
                <Link href={it.href} className={linkCls}>
                  {it.label}
                </Link>
              </li>
            ))}
          </Column>
        ))}

        <Column title="BreathingCold">
          {navLinks.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className={linkCls}>
                {l.label}
              </Link>
            </li>
          ))}
          <li>
            <a href={contact.whatsappUrl} target="_blank" rel="noopener noreferrer" className={linkCls}>
              WhatsApp {contact.whatsapp}
            </a>
          </li>
        </Column>
      </div>

      {/* Divider with the diamond mark */}
      <div aria-hidden className="relative flex items-center">
        <span className="h-px flex-1 bg-gradient-to-r from-white/5 via-steel/50 to-steel/60" />
        <span className="mx-5 grid h-4 w-4 rotate-45 place-items-center border border-ice/80 shadow-[0_0_10px_rgba(0,200,248,0.5)]">
          <span className="h-1.5 w-1.5 bg-ice" />
        </span>
        <span className="h-px flex-1 bg-gradient-to-l from-white/5 via-steel/50 to-steel/60" />
      </div>

      <div className="container-x flex flex-col gap-4 py-3 short:py-2 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-wrap items-center gap-6 md:gap-8">
          <span className="rounded-lg bg-white px-3 py-1.5">
            <Image src="/brand/gpba.webp" alt="Certified by the Global Professional Breathwork Alliance" width={64} height={64} className="h-8 w-auto" />
          </span>
          <span className="rounded-lg bg-white px-4 py-2">
            <Image src="/brand/ibf.webp" alt="International Breathwork Foundation member" width={150} height={45} className="h-7 w-auto" />
          </span>
          <span aria-hidden className="hidden h-10 w-px bg-white/20 sm:block" />
          <p className="text-sm leading-relaxed tracking-wide text-white/70">
            GPBA-certified school
            <br />
            534+ facilitators · 40+ countries
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
          <span className="text-3xl font-extralight">5.0</span>
          <span className="flex gap-0.5 text-ice" aria-label="5 out of 5 stars">
            {Array.from({ length: 5 }, (_, i) => (
              <svg key={i} viewBox="0 0 20 20" aria-hidden className="h-5 w-5" fill="currentColor">
                <path d="M10 1.5l2.6 5.5 6 .7-4.5 4.1 1.2 5.9L10 14.8l-5.3 2.9 1.2-5.9L1.4 7.7l6-.7z" />
              </svg>
            ))}
          </span>
          <span className="whitespace-nowrap text-lg text-white/90">266 Google reviews</span>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-x flex flex-col gap-2 py-3 short:py-2 text-sm tracking-wide text-white/60 md:flex-row md:items-center md:justify-between">
          <p>© <Year /> BreathingCold · Ubud, Bali. All rights reserved.</p>
          <nav aria-label="Legal" className="flex items-center gap-5">
            <a href={`${LIVE}/privacy-policy/`} className={linkCls}>Privacy Policy</a>
            <span aria-hidden className="text-white/30">|</span>
            <a href={`${LIVE}/terms-and-conditions/`} className={linkCls}>Terms</a>
            <span aria-hidden className="text-white/30">|</span>
            <a href="/sitemap.xml" className={linkCls}>Sitemap</a>
          </nav>
        </div>
      </div>
    </footer>
  );
}
