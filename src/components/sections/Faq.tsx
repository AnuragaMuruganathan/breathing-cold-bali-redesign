"use client";

import { useId, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { cn } from "@/lib/cn";
import { contact } from "@/content/site";
import Button from "../Button";
import Reveal from "../Reveal";

const copy = {
  en: { ask: "Still have a question?", reply: "Message our team directly — we usually reply within a day." },
  fr: { ask: "Encore une question ?", reply: "Écris-nous directement — on répond en général sous 24 h." },
};

export default function Faq({
  title,
  items,
  tone = "light",
  lang = "en",
}: {
  title: string;
  items: { q: string; a: string }[];
  tone?: "light" | "sand";
  lang?: "en" | "fr";
}) {
  const t = copy[lang];
  const [open, setOpen] = useState<number | null>(0);
  const base = useId();
  const help = (cls: string) => (
    <div className={cn("rounded-3xl bg-navy p-7 text-white", cls)}>
      <p className="text-xl font-light tracking-wide">{t.ask}</p>
      <p className="mt-2 text-sm leading-relaxed text-white/75">{t.reply}</p>
      <Button href={contact.whatsappUrl} className="mt-6">
        WhatsApp
      </Button>
    </div>
  );
  return (
    <section className={cn("section", tone === "sand" ? "tone-sand" : "tone-light")}>
      <div className="container-x grid gap-10 lg:grid-cols-12 lg:gap-16">
        <Reveal className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <h2 className="heading">{title}</h2>
            {help("mt-8 hidden lg:block")}
          </div>
        </Reveal>
        <div className="lg:col-span-8">
        <ul className="border-t border-navy/15">
          {items.map((it, i) => {
            const isOpen = open === i;
            return (
              <li key={it.q} className="border-b border-navy/15">
                <h3>
                  <button
                    type="button"
                    id={`${base}-q${i}`}
                    aria-expanded={isOpen}
                    aria-controls={`${base}-a${i}`}
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="flex w-full cursor-pointer items-center justify-between gap-6 py-6 text-left text-lg font-light tracking-wide transition-colors hover:text-navy md:text-xl"
                  >
                    <span className="min-w-0 flex-1 [hyphens:manual]">{it.q}</span>
                    <span aria-hidden className="relative grid h-9 w-9 shrink-0 place-items-center rounded-full ring-1 ring-navy/20">
                      <span className="absolute h-px w-3.5 bg-current" />
                      <span className={cn("absolute h-3.5 w-px bg-current transition-transform duration-300", isOpen && "scale-y-0")} />
                    </span>
                  </button>
                </h3>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`${base}-a${i}`}
                      role="region"
                      aria-labelledby={`${base}-q${i}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="muted max-w-3xl pb-7 leading-relaxed">{it.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            );
          })}
        </ul>
        {/* On phones the help card follows the questions instead of disappearing */}
        {help("mt-10 lg:hidden")}
        </div>
      </div>
    </section>
  );
}
