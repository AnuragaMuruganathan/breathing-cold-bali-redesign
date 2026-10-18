import Image from "next/image";
import Button from "@/components/Button";
import Reveal from "@/components/Reveal";
import Hexagon from "@/components/Hexagon";
import HomeHero from "@/components/home/HomeHero";
import Manifesto from "@/components/home/Manifesto";
import ProgramsScroller from "@/components/home/ProgramsScroller";
import Voices from "@/components/home/Voices";
import Stats from "@/components/sections/Stats";
import Faq from "@/components/sections/Faq";
import { ClosingCta } from "@/components/sections/Sections";
import { contact } from "@/content/site";

const faq = [
  {
    q: "What makes BreathingCold’s certification different?",
    a: "GPBA-certified, with 534+ graduates in 40+ countries. Beyond breathwork, the method integrates nervous-system science, IFS-informed parts work, Circling, Authentic Relating and cold exposure.",
  },
  {
    q: "What can I do with the certification?",
    a: "Lead your own sessions, retreats and workshops, add breathwork and cold exposure to coaching, yoga or therapy — or build a full facilitation business, with ongoing mentoring.",
  },
  {
    q: "Should I train in person in Bali or online?",
    a: "Bali is a concentrated three-week immersion in a live group. Online is a six-month deep dive or a self-paced 400-hour certification. Many graduates do one, then add the other.",
  },
  {
    q: "Do I need any experience?",
    a: "No. Graduates range from complete beginners to yoga teachers, coaches and therapists. What matters is a genuine wish to facilitate from the heart, in a trauma-sensitive way.",
  },
  {
    q: "Is breathwork and cold exposure safe?",
    a: "Yes, with proper guidance and a strong safety framework. Cardiovascular issues, pregnancy, epilepsy and some mental-health conditions need caution or medical clearance first.",
  },
  {
    q: "Is there support after the training?",
    a: "Yes. Graduates stay connected through weekly live offerings, Q&A sessions and a network of practitioners across 40+ countries.",
  },
];

export default function Home() {
  return (
    <>
      <HomeHero />
      <Manifesto />

      {/* Meet Alexandre */}
      <section className="grid bg-navy text-white lg:grid-cols-2">
        <div className="relative min-h-[480px] overflow-hidden lg:min-h-[760px]">
          <Image src="/images/202610-alex-web.webp" alt="Alexandre Tsuk laughing, seated on a chest-freezer ice bath" fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover object-top" />
        </div>
        <div className="relative flex items-center overflow-hidden">
          <Hexagon className="pointer-events-none absolute -bottom-24 -right-24 w-[420px] text-steel/20" rings={7} />
          <Reveal className="relative max-w-[40rem] px-[clamp(1rem,0.5rem+2.5vw,3rem)] py-16 lg:px-16 xl:px-20">
            <h2 className="heading">Meet Alexandre</h2>
            <p className="lead mt-7 text-white/80">
              Ten years ago I was a shut-down businessman. My back hurt every day. I hadn’t cried in thirty years.
            </p>
            <p className="mt-8 text-[clamp(1.6rem,1.2rem+1.6vw,2.6rem)] font-extralight leading-tight tracking-wide text-ice">All it took was one breath.</p>
            <p className="lead mt-8 text-white/80">
              Something frozen since childhood began to thaw — and I dedicated my life to the Breath. Come as you are. That’s the only requirement.
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-6">
              <Button href="/about-breathingcold/">His story</Button>
              <Image src="/brand/gpba.webp" alt="Global Professional Breathwork Alliance certified" width={64} height={64} className="h-14 w-auto" />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Upcoming experience */}
      <section className="relative isolate overflow-hidden bg-abyss text-white">
        <Image src="/images/202101-dsc05296-min-min.webp" alt="Breathwork facilitator training group in Bali" fill sizes="100vw" className="-z-10 object-cover" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-abyss/95 via-abyss/80 to-abyss/30" />
        <div className="container-x grid gap-10 py-14 lg:grid-cols-12 lg:py-20">
          <Reveal className="min-w-0 lg:col-span-7">
            <div className="flex flex-wrap gap-2">
              {["Nov 15 – Dec 4", "Ubud, Bali"].map((c) => (
                <span key={c} className="rounded-full bg-white/10 px-4 py-2 text-xs tracking-[0.16em] ring-1 ring-white/25 backdrop-blur">
                  {c}
                </span>
              ))}
            </div>
            {/* Tighter tracking on phones: "TRANSFORMATIONAL" is wider than a 390px screen at the desktop tracking */}
            <h2 className="display mt-7 max-w-3xl text-[clamp(1.7rem,1rem+3.2vw,4.2rem)] tracking-[0.06em] sm:tracking-[0.16em]">Transformational Facilitator Training</h2>
            <p className="lead mt-6 max-w-xl text-white/80">
              The skills, confidence and certification to facilitate breathwork, ice baths and trauma-informed practices — professionally and powerfully.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Button href="/breathwork-facilitator-training-bali/">More info</Button>
              <Button href={contact.whatsappUrl} variant="outline-light">
                Ask on WhatsApp
              </Button>
            </div>
          </Reveal>
        </div>
      </section>

      <ProgramsScroller />

      <Stats
        items={[
          { value: "7,345", label: "Participants who have experienced our workshops" },
          { value: "534+", label: "Certified facilitators graduated with us" },
          { value: "40+", label: "Countries where our graduates facilitate" },
          { value: "5.0", label: "Average rating from 266 Google reviews" },
        ]}
      />

      <Voices />

      {/* Monday ritual */}
      <section className="grid bg-navy text-white lg:grid-cols-12">
        <div className="relative min-h-[360px] overflow-hidden lg:col-span-5 lg:min-h-[520px]">
          <Image
            src="/images/202609-prepare-for-a-breathwork-session-eye-mask-yogamat.webp"
            alt="Yoga mat and eye mask laid out for a breathwork session at home"
            fill
            sizes="(min-width:1024px) 42vw, 100vw"
            className="object-cover"
          />
        </div>
        <div className="flex items-center lg:col-span-7">
          <Reveal className="w-full px-[clamp(1rem,0.5rem+2.5vw,3rem)] py-14 lg:px-16 xl:px-20">
            <h2 className="heading">The Monday Ritual</h2>
            <p className="lead mt-5 max-w-xl text-white/80">
              Breathe together online. Regulate your nervous system, release stress and reconnect — guided by a BreathingCold graduate.
            </p>
            <dl className="mt-8 grid max-w-xl gap-px overflow-hidden rounded-2xl bg-white/15 sm:grid-cols-3">
              {[
                ["Every", "Monday"],
                ["Time", "18:00 Bali · 12:00 CET"],
                ["Length", "2 hours"],
              ].map(([k, v]) => (
                <div key={k} className="bg-navy px-4 py-4">
                  <dt className="text-xs font-medium uppercase tracking-[0.16em] text-mist">{k}</dt>
                  <dd className="mt-1 text-sm">{v}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-9 flex flex-wrap gap-3">
              <Button href={contact.mondayZoom}>Register on Zoom</Button>
              <Button href="/live-breathwork-authentic-relating-circling/" variant="outline-light">
                Details
              </Button>
            </div>
          </Reveal>
        </div>
      </section>

      <Faq title="Questions, answered" items={faq} />
      <ClosingCta />
    </>
  );
}
