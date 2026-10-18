import Image from "next/image";
import Reveal from "../Reveal";
import VideoEmbed from "../VideoEmbed";

const reviews = [
  { name: "Margaux", text: "I have never seen a facilitator be so genuinely human and real. Serious, rich in substance, and deeply, powerfully transformative." },
  { name: "Jason Mobberley", text: "He doesn’t just teach you how to facilitate breathwork; he teaches you how to be in relationship." },
  { name: "Sandra Wouters", text: "Incredibly powerful, insightful and transformative. Alexandre creates a safe, supportive space while respecting each person’s rhythm." },
  { name: "Haya", text: "The session exceeded all my expectations. I felt a connection I’d never experienced before." },
  { name: "Shrey Gupta", text: "A great reset of the nervous system. Going back with amazing tools to use in everyday life." },
  { name: "Charly Murat", text: "His calm presence creates a safe and supportive environment where you can fully trust the process." },
];

const photos = [
  "0ca14e62ce2534847f86c5170f79164d",
  "947d096d526690a0e4948f04513c8b85",
  "a4576e7d3b5fa4eb7417744e6dcc1991",
  "d2aa1f53fb2f92e1561f5a488ea94c30",
  "00da4f875047184a920da018d31d8ede",
  "a88a146b217aed95101c52229022bfa2",
  "ae1bdd94edebd9f845e3e4452857e5f9",
  "168f227163c8ade0aead1b12206177c4",
].map((h) => `/images/202510-chijpziazh890i0r5auvkyrn-ee_img_${h}.webp`);

function Stars() {
  return (
    <span aria-label="5 out of 5 stars" className="flex gap-0.5 text-ice">
      {Array.from({ length: 5 }, (_, k) => (
        <svg key={k} aria-hidden width="13" height="13" viewBox="0 0 20 20">
          <path fill="currentColor" d="M10 1l2.7 6 6.3.6-4.8 4.3 1.4 6.4L10 15l-5.6 3.3 1.4-6.4L1 7.6 7.3 7z" />
        </svg>
      ))}
    </span>
  );
}

export default function Voices() {
  return (
    <section className="tone-sand overflow-hidden">
      <div className="container-x section">
        <Reveal className="grid gap-6 lg:grid-cols-2 lg:items-end">
          <h2 className="heading text-navy">From the training room to the world</h2>
          <a
            href="https://search.google.com/local/reviews?placeid=ChIJPZIazH890i0R5aUvkyRN-eE"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-4 lg:justify-self-end"
          >
            <span className="text-6xl font-extralight text-navy">5.0</span>
            <span>
              <Stars />
              <span className="muted mt-1 block text-sm">Based on 266 Google reviews</span>
            </span>
          </a>
        </Reveal>

        <div className="mt-12 grid gap-4 lg:grid-cols-12">
          {/* Video testimonials */}
          {[
            { name: "Gianni Neiviller", role: "Founder, RespirOspace", quote: "Doors have opened that I did not even know were there.", video: "youtube:sXuNXmoM-jk", img: "/images/202510-gianni-graduate.webp" },
            { name: "Sonakshi", role: "Founder, HOLA", quote: "It just changed me. Now I know how to breathe.", video: "youtube:aEhdPwM4X3g", img: "/images/202510-sonakshi-with-microphone-in-hand-explaining-while-seated-on-floor.webp" },
          ].map((t, i) => (
            <Reveal key={t.name} delay={i * 0.08} className="overflow-hidden rounded-3xl bg-navy text-white lg:col-span-4">
              <VideoEmbed video={t.video} title={`${t.name} testimonial`} className="rounded-none" />
              <div className="flex items-center gap-4 p-6">
                <Image src={t.img} alt={t.name} width={64} height={64} className="h-14 w-14 shrink-0 rounded-full object-cover ring-1 ring-white/30" />
                <div>
                  <p className="leading-snug">“{t.quote}”</p>
                  <p className="mt-1.5 text-xs uppercase tracking-[0.18em] text-mist/75">
                    {t.name} · {t.role}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}

          {/* Google reviews */}
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-4 lg:grid-cols-1">
            {reviews.slice(0, 2).map((r, i) => (
              <Reveal key={r.name} delay={0.16 + i * 0.06} className="flex flex-col rounded-3xl bg-white p-6">
                <Stars />
                <p className="mt-3 flex-1 leading-relaxed">“{r.text}”</p>
                <p className="mt-3 text-sm font-medium text-navy">{r.name}</p>
              </Reveal>
            ))}
          </div>
          {/* Phones get the two video stories and two reviews, then a link — not a 2,600px stack of cards */}
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-12 lg:grid-cols-4">
            {reviews.slice(2).map((r, i) => (
              <Reveal key={r.name} delay={i * 0.06} className="hidden flex-col rounded-3xl bg-white p-6 sm:flex">
                <Stars />
                <p className="mt-3 flex-1 leading-relaxed">“{r.text}”</p>
                <p className="mt-3 text-sm font-medium text-navy">{r.name}</p>
              </Reveal>
            ))}
          </div>
        </div>
        <a
          href="https://search.google.com/local/reviews?placeid=ChIJPZIazH890i0R5aUvkyRN-eE"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-8 inline-flex min-h-11 items-center gap-2 text-sm font-medium text-navy underline decoration-steel underline-offset-4 hover:decoration-navy"
        >
          Read all 266 Google reviews
        </a>
      </div>

      {/* review photo strip */}
      <div className="relative overflow-hidden pb-1" aria-hidden>
        <div className="flex w-max animate-marquee gap-1 [animation-duration:60s]">
          {[...photos, ...photos].map((src, i) => (
            <div key={i} className="relative h-44 w-64 shrink-0 overflow-hidden sm:h-56 sm:w-80">
              <Image src={src} alt="" fill sizes="320px" className="object-cover" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
