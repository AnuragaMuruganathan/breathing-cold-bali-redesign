import Image from "next/image";
import Link from "next/link";
import Button from "@/components/Button";
import { ClosingCta } from "@/components/sections/Sections";

const paths = [
  { href: "/breathwork-facilitator-training-bali/", title: "Facilitator Training — Bali", note: "3-week GPBA certification in Ubud" },
  { href: "/online/", title: "Facilitator Training — Online", note: "Train from home, at your pace" },
  { href: "/blog/", title: "Journal", note: "Notes on breath, cold and connection" },
];

export default function NotFound() {
  return (
    <>
      <section className="relative isolate flex min-h-[85svh] items-end overflow-hidden bg-abyss text-white">
        <Image src="/images/202606-river-in-bali-for-breathingcold-bali.webp" alt="" fill sizes="100vw" className="-z-10 object-cover" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-abyss via-abyss/75 to-abyss/45" />
        <div className="container-x w-full pb-14 pt-36 lg:pb-20">
          <p className="text-sm font-medium tracking-wide text-mist">404 · Page not found</p>
          <h1 className="display mt-4 text-[clamp(2.4rem,1.4rem+4vw,5rem)]">Take a breath</h1>
          <p className="lead mt-5 max-w-lg text-white/85">This page drifted away. Here are a few good places to land instead.</p>
          <ul className="mt-10 grid gap-3 md:grid-cols-3">
            {paths.map((p) => (
              <li key={p.href}>
                <Link
                  href={p.href}
                  className="block h-full rounded-2xl bg-white/10 p-5 ring-1 ring-white/20 backdrop-blur transition-colors hover:bg-white/20"
                >
                  <span className="block text-lg font-light tracking-wide">{p.title}</span>
                  <span className="mt-1 block text-sm text-white/75">{p.note}</span>
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button href="/">Back to home</Button>
            <Button href="/contact/" variant="outline-light">
              Contact us
            </Button>
          </div>
        </div>
      </section>
      <ClosingCta />
    </>
  );
}
