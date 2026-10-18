import Image from "next/image";
import type { Section, Tone } from "@/content/types";
import { contact } from "@/content/site";
import { cn } from "@/lib/cn";
import Button from "../Button";
import Reveal from "../Reveal";
import Hexagon from "../Hexagon";
import VideoEmbed from "../VideoEmbed";
import Faq from "./Faq";
import Stats from "./Stats";
import ContactBlock from "./ContactBlock";

type Of<T extends Section["type"]> = Extract<Section, { type: T }>;
type Lang = "en" | "fr";

const tone = (t: Tone | undefined, fallback: Tone = "light") => `tone-${t ?? fallback}`;

function Title({ children, className }: { children: React.ReactNode; className?: string }) {
  return <h2 className={cn("heading", className)}>{children}</h2>;
}

function Stars({ lang = "en", size = 14 }: { lang?: Lang; size?: number }) {
  return (
    <div role="img" aria-label={lang === "fr" ? "5 étoiles sur 5" : "5 out of 5 stars"} className="flex gap-1 text-ice">
      {Array.from({ length: 5 }, (_, k) => (
        <svg key={k} aria-hidden width={size} height={size} viewBox="0 0 20 20">
          <path fill="currentColor" d="M10 1l2.7 6 6.3.6-4.8 4.3 1.4 6.4L10 15l-5.6 3.3 1.4-6.4L1 7.6 7.3 7z" />
        </svg>
      ))}
    </div>
  );
}

/* Balanced 12-column rows: full rows of `c`, then the remainder shares the last row evenly.
   Literal class strings so Tailwind generates them. */
const lgSpan: Record<number, string> = { 3: "lg:col-span-3", 4: "lg:col-span-4", 6: "lg:col-span-6", 12: "lg:col-span-12" };
function rowColumns(n: number) {
  if (n <= 2) return Math.max(n, 1);
  if (n % 3 === 0) return 3;
  if (n % 4 === 0) return 4;
  return n % 3 >= n % 4 ? 3 : 4; // keep the fuller last row (5 → 3+2, 7 → 4+3, 10 → 4+4+2)
}
// Equal-height titles only matter when some title is long enough to wrap in a 3–4 column row.
const wraps = (items: { title: string }[]) => items.some((it) => it.title.length > 24);
function spanFor(i: number, n: number) {
  const c = rowColumns(n);
  const rest = n % c;
  const inLastRow = rest > 0 && i >= n - rest;
  return lgSpan[12 / (inLastRow ? rest : c)];
}

/* ---------------------------------------------------------------- split */
export function Split({ s, textFirstOnMobile = false }: { s: Of<"split">; textFirstOnMobile?: boolean }) {
  // reverse → image on the right, text on the left: the text then starts on the page's container edge.
  const textLeft = !!s.reverse;
  return (
    <section className={cn("@container grid lg:grid-cols-2", tone(s.tone))}>
      <div
        className={cn(
          "relative min-h-[300px] overflow-hidden sm:min-h-[420px] lg:min-h-[560px]",
          textFirstOnMobile && "order-2",
          s.reverse ? "lg:order-2" : textFirstOnMobile && "lg:order-none",
        )}
      >
        <Image src={s.image.src} alt={s.image.alt} fill sizes="(min-width:1024px) 50vw, 100vw" className={cn("object-cover", s.image.position)} />
      </div>
      <div className={cn("flex items-center", textFirstOnMobile && "order-1 lg:order-none")}>
        <Reveal
          className={cn(
            "w-full px-(--gutter) py-14 lg:py-20",
            textLeft ? "lg:pl-(--edge) lg:pr-16 xl:pr-20" : "lg:pl-16 lg:pr-(--gutter) xl:pl-20",
          )}
        >
          <div className="max-w-[36rem]">
            <Title>{s.title}</Title>
            {s.body?.map((p, i) => (
              <p key={i} className="lead muted mt-5">
                {p}
              </p>
            ))}
            {s.bullets?.length ? (
              <ul className="mt-7 grid gap-3">
                {s.bullets.map((b) => (
                  <li key={b} className="flex gap-3.5 text-[1.02rem] leading-relaxed">
                    <span aria-hidden className="mt-2.5 h-1.5 w-1.5 shrink-0 rotate-45 bg-ice" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            ) : null}
            {s.cta && (
              <div className="mt-9">
                <Button href={s.cta.href}>{s.cta.label}</Button>
              </div>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------- features */
export function Features({ s }: { s: Of<"features"> }) {
  const navy = s.tone === "navy";
  const n = s.items.length;
  const card = navy ? "bg-white/[0.06]" : "bg-white/70";
  const item = (it: (typeof s.items)[number], i: number, align: boolean) => (
    <Reveal delay={(i % 2) * 0.08}>
      <span className={cn("text-sm font-medium tracking-[0.2em]", navy ? "text-ice" : "text-steel")}>{String(i + 1).padStart(2, "0")}</span>
      <h3 className={cn("mt-4 text-xl font-light tracking-wide", align && "lg:min-h-[2lh]")}>{it.title}</h3>
      {it.text && <p className="muted mt-2 leading-relaxed">{it.text}</p>}
    </Reveal>
  );

  // Without an image the title would float alone beside the cards: put the header on top and let the cards use the full width.
  if (!s.image) {
    return (
      <section className={cn("section relative overflow-hidden", tone(s.tone, "sand"))}>
        <div className="container-x">
          <Reveal className="grid gap-6 lg:grid-cols-2 lg:items-end">
            <Title>{s.title}</Title>
            {s.intro && <p className="lead muted max-w-xl lg:justify-self-end">{s.intro}</p>}
          </Reveal>
          <ul className="mt-10 grid gap-px overflow-hidden rounded-3xl sm:grid-cols-2 lg:grid-cols-12">
            {s.items.map((it, i) => (
              <li key={it.title} className={cn("p-6 sm:p-7 lg:p-8", card, i === n - 1 && n % 2 === 1 && "sm:col-span-2", spanFor(i, n))}>
                {item(it, i, rowColumns(n) > 1 && wraps(s.items))}
              </li>
            ))}
          </ul>
        </div>
      </section>
    );
  }

  return (
    <section className={cn("section relative overflow-hidden", tone(s.tone, "sand"))}>
      <div className="container-x grid gap-10 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <Reveal className="lg:sticky lg:top-28">
            <Title>{s.title}</Title>
            {s.intro && <p className="lead muted mt-5 max-w-md">{s.intro}</p>}
            <div className={cn("relative mt-8 aspect-[4/3] overflow-hidden rounded-3xl", s.image.fit === "contain" && "bg-navy")}>
              <Image
                src={s.image.src}
                alt={s.image.alt}
                fill
                sizes="(min-width:1024px) 38vw, 100vw"
                className={cn(s.image.fit === "contain" ? "object-contain p-8" : "object-cover", s.image.position)}
              />
            </div>
          </Reveal>
        </div>
        <ul className="grid gap-px self-start overflow-hidden rounded-3xl sm:grid-cols-2 lg:col-span-7">
          {s.items.map((it, i) => (
            <li key={it.title} className={cn("p-6 sm:p-7 lg:p-8", card, n % 2 === 1 && i === n - 1 && "sm:col-span-2")}>
              {item(it, i, false)}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- steps */
export function Steps({ s }: { s: Of<"steps"> }) {
  const t = s.tone ?? "navy";
  const n = s.items.length;
  return (
    <section className={cn("section relative overflow-hidden", tone(t))}>
      {t === "navy" && <Hexagon className="pointer-events-none absolute -left-32 top-10 w-[520px] text-steel/15" rings={8} />}
      <div className="container-x relative">
        <Reveal className="grid gap-6 lg:grid-cols-2 lg:items-end">
          <Title>{s.title}</Title>
          {s.intro && <p className="lead muted max-w-xl lg:justify-self-end">{s.intro}</p>}
        </Reveal>
        {s.image ? (
          <div className="mt-12 grid gap-10 lg:grid-cols-2 lg:gap-16">
            <div className="relative min-h-[300px] overflow-hidden rounded-3xl lg:min-h-full">
              <Image src={s.image.src} alt={s.image.alt} fill sizes="(min-width:1024px) 45vw, 100vw" className={cn("object-cover", s.image.position)} />
            </div>
            <ol className="grid gap-6 sm:gap-8">
              {s.items.map((it, i) => (
                <StepItem key={it.title} it={it} i={i} t={t} />
              ))}
            </ol>
          </div>
        ) : (
          <ol className="mt-10 grid gap-x-8 gap-y-6 sm:mt-12 sm:grid-cols-2 sm:gap-y-10 lg:grid-cols-12">
            {s.items.map((it, i) => (
              <StepItem key={it.title} it={it} i={i} t={t} className={spanFor(i, n)} align={rowColumns(n) > 1 && wraps(s.items)} />
            ))}
          </ol>
        )}
      </div>
    </section>
  );
}

function StepItem({
  it,
  i,
  t,
  className,
  align = false,
}: {
  it: { title: string; text?: string; label?: string };
  i: number;
  t: Tone;
  className?: string;
  align?: boolean;
}) {
  return (
    <li className={cn("border-t pt-5 sm:pt-6", t === "navy" ? "border-white/20" : "border-navy/15", className)}>
      <Reveal delay={(i % 3) * 0.08} className="grid grid-cols-[3.5rem_1fr] items-baseline gap-x-3 sm:block">
        <span className={cn("block font-extralight", it.label ? "text-lg tracking-wide sm:text-2xl" : "text-3xl sm:text-5xl", t === "navy" ? "text-ice/90" : "text-steel")}>
          {it.label ?? String(i + 1).padStart(2, "0")}
        </span>
        <div>
          <h3 className={cn("text-xl font-light tracking-wide sm:mt-4", align && "lg:min-h-[2lh]")}>{it.title}</h3>
          {it.text && <p className="muted mt-2 leading-relaxed">{it.text}</p>}
        </div>
      </Reveal>
    </li>
  );
}

/* -------------------------------------------------------------- gallery */
// Bento layouts that exactly fill a 4-column grid for 3–7 images (literal strings for Tailwind).
const L = { big: "md:col-span-2 md:row-span-2", tall: "md:col-span-1 md:row-span-2", wide: "md:col-span-2 md:row-span-1", one: "md:col-span-1 md:row-span-1" };
const layouts: Record<number, string[]> = {
  3: [L.big, L.wide, L.wide],
  4: [L.big, L.tall, L.one, L.one],
  5: [L.big, L.one, L.one, L.one, L.one],
  6: [L.big, L.tall, L.one, L.one, L.wide, L.wide],
  7: [L.big, L.one, L.tall, L.one, L.wide, L.one, L.one],
};
export function Gallery({ s, lang = "en" }: { s: Of<"gallery">; lang?: Lang }) {
  const imgs = s.images.slice(0, 7);
  const n = imgs.length;
  const layout = layouts[n] ?? imgs.map(() => L.one);
  // 2-col mobile grid: the lead image spans both columns. With an even count that leaves one image alone at the end:
  // drop it on mobile rather than stretching it into a thin strip.
  const hideLastOnMobile = n > 2 && (n - 1) % 2 === 1;
  return (
    <section aria-label={lang === "fr" ? "Galerie" : "Gallery"} className="bg-abyss p-1">
      <div className="grid auto-rows-[44vw] grid-cols-2 gap-1 sm:auto-rows-[30vw] md:grid-cols-4 md:auto-rows-[19vw]">
        {imgs.map((im, i) => (
          <div
            key={im.src}
            className={cn("group relative overflow-hidden", i === 0 && "col-span-2 row-span-2", hideLastOnMobile && i === n - 1 && "hidden md:block", layout[i])}
          >
            <Image
              src={im.src}
              alt={im.alt}
              fill
              sizes={i === 0 ? "(min-width:768px) 50vw, 100vw" : "(min-width:768px) 25vw, 50vw"}
              className={cn("object-cover transition-transform duration-[1.4s] ease-breath group-hover:scale-[1.06]", im.position)}
            />
          </div>
        ))}
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- quote */
export function Quote({ s }: { s: Of<"quote"> }) {
  return (
    <section className="relative isolate overflow-hidden bg-navy text-white">
      {s.image && (
        <>
          <Image src={s.image.src} alt={s.image.alt} fill sizes="100vw" className={cn("-z-10 object-cover", s.image.position)} />
          <div className="absolute inset-0 -z-10 bg-navy/80" />
        </>
      )}
      <Reveal className="container-x section max-w-5xl text-center">
        <svg aria-hidden viewBox="0 0 40 30" className="mx-auto h-8 text-ice">
          <path d="M0 30V17Q0 4 14 0l2 4Q8 7 8 15h8v15zm22 0V17q0-13 14-17l2 4q-8 3-8 11h8v15z" fill="currentColor" />
        </svg>
        <blockquote className="mt-8 text-[clamp(1.5rem,1.1rem+1.8vw,2.6rem)] font-extralight leading-snug tracking-wide">“{s.quote}”</blockquote>
        <p className="mt-8 text-sm font-medium tracking-wide text-mist">
          {s.author}
          {s.role && <span className="font-normal text-white/60"> · {s.role}</span>}
        </p>
      </Reveal>
    </section>
  );
}

/* --------------------------------------------------------- testimonials */
// Portraits come in every shape (some with a baked-in round frame, some screenshots): show them all as the same small round avatar.
export function Testimonials({ s, lang = "en" }: { s: Of<"testimonials">; lang?: Lang }) {
  const n = s.items.length;
  const cols = n === 1 ? "max-w-2xl" : n === 2 || n === 4 ? "md:grid-cols-2" : "md:grid-cols-2 lg:grid-cols-3";
  return (
    <section className="section tone-sand">
      <div className="container-x">
        <Reveal>
          <Title className="max-w-3xl">{s.title}</Title>
        </Reveal>
        <div className={cn("mt-12 grid gap-5", cols)}>
          {s.items.map((t, i) => (
            <Reveal key={t.name + i} delay={(i % 3) * 0.08} className="h-full">
              <figure className="flex h-full flex-col overflow-hidden rounded-3xl bg-white">
                {t.video && <VideoEmbed video={t.video} poster={t.image} title={`${lang === "fr" ? "Témoignage" : "Testimonial"} — ${t.name}`} lang={lang} className="rounded-none" />}
                <div className="flex flex-1 flex-col p-7">
                  <Stars lang={lang} />
                  <blockquote className="mt-4 flex-1 text-[1.05rem] leading-relaxed">“{t.quote}”</blockquote>
                  <figcaption className="mt-6 flex items-center gap-4 border-t border-navy/10 pt-5">
                    {t.image && !t.video && (
                      <span className="relative h-14 w-14 shrink-0 overflow-hidden rounded-full bg-sand">
                        <Image src={t.image.src} alt={t.image.alt} fill sizes="112px" className={cn("object-cover", t.image.position)} />
                      </span>
                    )}
                    <span>
                      <span className="block font-medium text-navy">{t.name}</span>
                      {t.role && <span className="muted block text-sm">{t.role}</span>}
                    </span>
                  </figcaption>
                </div>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* --------------------------------------------------------------- people */
export function People({ s }: { s: Of<"people"> }) {
  const n = s.items.length;
  const many = n > 6;
  if (n === 1) {
    const p = s.items[0];
    return (
      <section className="section tone-light">
        <div className="container-x grid items-center gap-10 md:grid-cols-[minmax(0,420px)_1fr] lg:gap-20">
          <Reveal className="relative aspect-[4/5] max-h-[520px] overflow-hidden rounded-3xl bg-sand">
            <Image src={p.image.src} alt={p.image.alt} fill sizes="(min-width:768px) 420px, 100vw" className={cn("object-cover", p.image.position)} />
          </Reveal>
          <Reveal delay={0.1}>
            <Title>{s.title}</Title>
            <h3 className="mt-8 text-3xl font-extralight tracking-wide text-navy">{p.name}</h3>
            {p.role && <p className="mt-2 text-sm font-medium text-steel">{p.role}</p>}
            {p.bio && <p className="lead muted mt-5 max-w-xl">{p.bio}</p>}
          </Reveal>
        </div>
      </section>
    );
  }
  // A pair would leave an empty third column: lay each person out sideways across half the width.
  if (n === 2) {
    return (
      <section className="section tone-light">
        <div className="container-x">
          <Reveal>
            <Title>{s.title}</Title>
          </Reveal>
          <ul className="mt-12 grid gap-8 md:grid-cols-2 lg:gap-10">
            {s.items.map((p, i) => (
              <li key={p.name + i}>
                <Reveal delay={i * 0.08} className="group grid grid-cols-[7rem_1fr] items-start gap-5 sm:grid-cols-[minmax(0,15rem)_1fr] sm:items-center sm:gap-6">
                  <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-sand sm:rounded-3xl">
                    <Image
                      src={p.image.src}
                      alt={p.image.alt}
                      fill
                      sizes="(min-width:640px) 240px, 112px"
                      className={cn("object-cover transition-transform duration-[1.2s] ease-breath group-hover:scale-105", p.image.position)}
                    />
                  </div>
                  <div>
                    <h3 className="text-xl font-light tracking-wide sm:text-2xl">{p.name}</h3>
                    {p.role && <p className="mt-1 text-sm font-medium text-steel">{p.role}</p>}
                    {p.bio && <p className="muted mt-3 leading-relaxed sm:mt-4">{p.bio}</p>}
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>
    );
  }
  // Large directories: 4 columns unless 5 leaves a fuller last row (26 → 4 cols, not 5+5+5+5+5+1).
  const xl5 = n % 5 === 0 || n % 5 >= n % 4;
  const grid = many
    ? cn("grid-cols-2 md:grid-cols-3 lg:grid-cols-4", xl5 && "xl:grid-cols-5")
    : n === 4
      ? "sm:grid-cols-2 lg:grid-cols-4"
      : n === 5
        ? "sm:grid-cols-3 lg:grid-cols-5"
        : "sm:grid-cols-2 lg:grid-cols-3";
  return (
    <section className="section tone-light">
      <div className="container-x">
        <Reveal>
          <Title>{s.title}</Title>
        </Reveal>
        <ul className={cn("mt-12 grid gap-5", grid)}>
          {s.items.map((p, i) => (
            <li key={p.name + i}>
              {/* Small teams sit sideways on phones (photo beside text); directories stay a 2-up grid */}
              <Reveal delay={(i % 4) * 0.06} className={cn("group", !many && "grid grid-cols-[6.5rem_1fr] items-start gap-4 sm:block")}>
                <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-sand sm:rounded-3xl">
                  <Image
                    src={p.image.src}
                    alt={p.image.alt}
                    fill
                    sizes={many ? "(min-width:1280px) 20vw, (min-width:768px) 33vw, 50vw" : "(min-width:1024px) 25vw, (min-width:640px) 33vw, 104px"}
                    className={cn("object-cover transition-transform duration-[1.2s] ease-breath group-hover:scale-105", p.image.position)}
                  />
                </div>
                <div>
                  <h3 className={cn("font-light leading-snug tracking-wide", many ? "mt-3 text-base sm:text-lg" : "text-lg sm:mt-4 lg:text-xl")}>{p.name}</h3>
                  {p.role && <p className="mt-1 text-sm leading-snug text-steel">{p.role}</p>}
                  {p.bio && <p className="muted mt-2 text-sm leading-relaxed sm:text-base">{p.bio}</p>}
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------- pricing */
export function Pricing({ s }: { s: Of<"pricing"> }) {
  if (s.items.length === 1) {
    const p = s.items[0];
    return (
      <section className="section tone-sand">
        <div className="container-x">
          <Reveal className="grid gap-6 lg:grid-cols-2 lg:items-end">
            <Title>{s.title}</Title>
            {s.intro && <p className="lead muted max-w-xl lg:justify-self-end">{s.intro}</p>}
          </Reveal>
          <Reveal className="mt-12 grid overflow-hidden rounded-3xl bg-navy text-white md:grid-cols-[1.15fr_1fr]">
            <div className="relative flex flex-col justify-between gap-8 overflow-hidden p-8 lg:p-12">
              <Hexagon className="pointer-events-none absolute -bottom-20 -left-16 w-[320px] text-white/10" rings={6} />
              <div className="relative">
                <h3 className="text-xl font-light tracking-wide">{p.name}</h3>
                <p className="mt-6 text-[clamp(2.8rem,2.2rem+2vw,4.4rem)] font-extralight leading-none">{p.price}</p>
                {p.note && <p className="mt-3 max-w-sm text-sm text-white/70">{p.note}</p>}
              </div>
              <div className="relative">
                <Button href={p.cta.href} className="w-full sm:w-auto">
                  {p.cta.label}
                </Button>
              </div>
            </div>
            <ul className="grid content-start gap-4 border-t border-white/10 bg-white/[0.04] p-8 md:border-l md:border-t-0 lg:p-12">
              {p.features.map((f) => (
                <li key={f} className="flex gap-3 text-[1.02rem] leading-relaxed">
                  <svg aria-hidden width="18" height="18" viewBox="0 0 20 20" className="mt-1 shrink-0 text-ice">
                    <path d="M4 10.5l4 4 8-9" fill="none" stroke="currentColor" strokeWidth="1.6" />
                  </svg>
                  {f}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>
    );
  }
  const three = s.items.length >= 3;
  return (
    <section className="section tone-sand">
      <div className="container-x">
        <Reveal className="grid gap-6 lg:grid-cols-2 lg:items-end">
          <Title>{s.title}</Title>
          {s.intro && <p className="lead muted max-w-xl lg:justify-self-end">{s.intro}</p>}
        </Reveal>
        <div className={cn("mt-12 grid gap-5", three ? "lg:grid-cols-3" : "md:grid-cols-2")}>
          {s.items.map((p, i) => (
            <Reveal key={p.name} delay={i * 0.08}>
              <div className={cn("flex h-full flex-col rounded-3xl p-8 lg:p-10", p.featured ? "bg-navy text-white" : "bg-white")}>
                <h3 className={cn("text-xl font-light tracking-wide", three && s.items.some((x) => x.name.length > 26) && "lg:min-h-[2lh]")}>{p.name}</h3>
                <p className="mt-6 text-[clamp(2.4rem,2rem+1.5vw,3.4rem)] font-extralight leading-none">{p.price}</p>
                {p.note && <p className={cn("mt-2 text-sm", p.featured ? "text-white/70" : "muted")}>{p.note}</p>}
                <ul className="mt-8 grid flex-1 content-start gap-3">
                  {p.features.map((f) => (
                    <li key={f} className="flex gap-3 leading-relaxed">
                      <svg aria-hidden width="18" height="18" viewBox="0 0 20 20" className="mt-1 shrink-0 text-ice">
                        <path d="M4 10.5l4 4 8-9" fill="none" stroke="currentColor" strokeWidth="1.6" />
                      </svg>
                      {f}
                    </li>
                  ))}
                </ul>
                <div className="mt-9">
                  <Button href={p.cta.href} variant={p.featured ? "ice" : "navy"} className="w-full">
                    {p.cta.label}
                  </Button>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- video */
export function Video({ s, lang = "en" }: { s: Of<"video">; lang?: Lang }) {
  return (
    <section className="section tone-navy relative overflow-hidden">
      <div className="container-x">
        {s.title && (
          <Reveal>
            <Title className="max-w-3xl">{s.title}</Title>
          </Reveal>
        )}
        <Reveal className={cn("max-w-5xl", s.title && "mt-10")}>
          <VideoEmbed video={s.video} poster={s.poster} title={s.title} lang={lang} />
        </Reveal>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- dates */
export function Dates({ s }: { s: Of<"dates"> }) {
  const notes = s.items.some((d) => d.note);
  return (
    <section className="section tone-light">
      <div className="container-x">
        <Reveal>
          <Title>{s.title}</Title>
        </Reveal>
        <ul className="mt-10 border-t border-navy/15">
          {s.items.map((d, i) => (
            <li key={d.date + d.place}>
              <Reveal
                delay={i * 0.05}
                className={cn(
                  "grid items-center gap-x-8 gap-y-2 border-b border-navy/15 py-6",
                  notes ? "md:grid-cols-[1.2fr_1.6fr_auto]" : "md:grid-cols-[1.2fr_1fr_auto]",
                )}
              >
                <span className="text-2xl font-extralight tracking-wide text-navy md:text-3xl">{d.date}</span>
                <span className="text-ink-soft">
                  <span className="font-medium text-steel">{d.place}</span>
                  {d.note && <span> · {d.note}</span>}
                </span>
                {d.cta ? (
                  <Button href={d.cta.href} variant="outline" className="mt-2 justify-self-start md:mt-0 md:justify-self-end">
                    {d.cta.label}
                  </Button>
                ) : (
                  <span />
                )}
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- logos */
export function Logos({ s }: { s: Of<"logos"> }) {
  return (
    <section className="tone-light border-y border-navy/10">
      <div className="container-x flex flex-wrap items-center justify-center gap-x-14 gap-y-6 py-10">
        {s.images.map((im) => (
          <Image key={im.src} src={im.src} alt={im.alt} width={200} height={90} className="h-16 w-auto object-contain" />
        ))}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ cta */
export function CtaBand({ s }: { s: Of<"cta"> }) {
  return (
    <section className="relative isolate overflow-hidden bg-navy text-white">
      {s.image && (
        <>
          <Image src={s.image.src} alt={s.image.alt} fill sizes="100vw" className={cn("-z-10 object-cover", s.image.position)} />
          <div className="absolute inset-0 -z-10 bg-gradient-to-r from-abyss/90 via-navy/80 to-navy/60 max-lg:bg-abyss/75 max-lg:bg-none" />
        </>
      )}
      <Hexagon className="pointer-events-none absolute -right-40 -top-40 -z-10 w-[460px] text-white/[0.07]" rings={7} />
      {/* A photo band closes the page: with the footer it fills exactly one screen below the fixed header
          (see --fill-h / --footer-h in globals.css). Plain bands just use section padding. */}
      <Reveal
        className={cn(
          "container-x grid content-center gap-8 lg:grid-cols-[1fr_auto] lg:items-end lg:gap-12",
          s.image ? "py-14 lg:min-h-[calc(var(--fill-h)-var(--footer-h))] lg:py-10 short:py-8" : "py-14 lg:py-20",
        )}
      >
        <div>
          <h2 className="display max-w-4xl text-[clamp(2rem,1.2rem+3vw,4.2rem)] short:text-[clamp(2rem,1.1rem+2.4vw,3.4rem)]">{s.title}</h2>
          {s.text && <p className="lead mt-6 max-w-2xl text-white/85 short:mt-4">{s.text}</p>}
        </div>
        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap lg:justify-end">
          <Button href={s.cta.href} className="w-full sm:w-auto">
            {s.cta.label}
          </Button>
          {s.secondary && (
            <Button href={s.secondary.href} variant="outline-light" className="w-full sm:w-auto">
              {s.secondary.label}
            </Button>
          )}
        </div>
      </Reveal>
    </section>
  );
}

/* --------------------------------------------------------- closing cta */
const closing: Record<"en" | "fr", Of<"cta">> = {
  en: {
    type: "cta",
    title: "Come as you are",
    text: "Start with a conversation. We'll help you find the right retreat, course or training.",
    cta: { label: "Connect on WhatsApp", href: contact.whatsappUrl },
    secondary: { label: "Watch testimonials", href: "https://www.youtube.com/@BreathingCold/shorts" },
    image: { src: "/images/202510-dsc00711.webp", alt: "BreathingCold community standing together in a rice field" },
  },
  fr: {
    type: "cta",
    title: "Viens comme tu es",
    text: "Commence par une conversation. On t’aide à trouver la retraite, le cours ou la formation qui te correspond.",
    cta: { label: "Écrire sur WhatsApp", href: contact.whatsappUrl },
    secondary: { label: "Voir les témoignages", href: "https://www.youtube.com/@BreathingCold/shorts" },
    image: { src: "/images/202510-dsc00711.webp", alt: "La communauté BreathingCold réunie dans une rizière" },
  },
};

/** The same closing band on every page, directly above the footer. */
export function ClosingCta({ lang = "en" }: { lang?: "en" | "fr" }) {
  return <CtaBand s={closing[lang]} />;
}

/* ------------------------------------------------------------- renderer */
export function RenderSection({ s, lang, prev }: { s: Section; lang?: Lang; prev?: Section["type"] }) {
  switch (s.type) {
    // After a gallery, a split's photo would stack straight under more photos on phones: lead with its text instead.
    case "split": return <Split s={s} textFirstOnMobile={prev === "gallery"} />;
    case "features": return <Features s={s} />;
    case "steps": return <Steps s={s} />;
    case "gallery": return <Gallery s={s} lang={lang} />;
    case "quote": return <Quote s={s} />;
    case "testimonials": return <Testimonials s={s} lang={lang} />;
    case "people": return <People s={s} />;
    case "pricing": return <Pricing s={s} />;
    case "video": return <Video s={s} lang={lang} />;
    case "faq": return <Faq title={s.title} items={s.items} lang={lang} />;
    case "stats": return <Stats items={s.items} />;
    case "dates": return <Dates s={s} />;
    case "logos": return <Logos s={s} />;
    case "cta": return <CtaBand s={s} />;
    case "contact": return <ContactBlock />;
  }
}
