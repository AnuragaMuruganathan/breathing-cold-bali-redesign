"use client";

import { useState } from "react";
import { contact, socials } from "@/content/site";
import Reveal from "../Reveal";
import SocialIcon from "../SocialIcon";

const field =
  "w-full rounded-2xl border border-navy/15 bg-white px-5 pb-3 pt-7 text-base text-ink outline-none transition focus:border-navy focus:ring-2 focus:ring-ice/40";
const label = "pointer-events-none absolute left-5 top-2.5 text-xs font-medium tracking-wide text-ink-soft";
const btn =
  "inline-flex min-h-12 cursor-pointer items-center justify-center rounded-full px-8 text-[0.8rem] font-medium uppercase tracking-[0.16em] transition sm:w-auto";

export default function ContactBlock() {
  // The MailerLite form only stores subscribers, so the message itself goes out through WhatsApp or the visitor's
  // mail app — the only channels that actually reach Alex. Newsletter sign-up is a separate, explicit opt-in.
  const [sent, setSent] = useState<"whatsapp" | "email" | null>(null);

  function compose(form: HTMLFormElement) {
    const d = new FormData(form);
    const name = String(d.get("name") || "").trim();
    const email = String(d.get("email") || "").trim();
    const phone = String(d.get("phone") || "").trim();
    const message = String(d.get("message") || "").trim();
    if (d.get("newsletter")) {
      const ml = new FormData();
      ml.set("fields[name]", name);
      ml.set("fields[email]", email);
      ml.set("ml-submit", "1");
      ml.set("anticsrf", "true");
      // Opaque response: we can't read the result, so the UI never claims the subscription succeeded.
      fetch(contact.mailerlite, { method: "POST", body: ml, mode: "no-cors" }).catch(() => {});
    }
    return { name, email, phone, message };
  }

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const via = ((e.nativeEvent as SubmitEvent).submitter as HTMLButtonElement | null)?.value === "email" ? "email" : "whatsapp";
    const { name, email, phone, message } = compose(e.currentTarget);
    const text = `Hi Alex, I'm ${name}${phone ? ` (${phone})` : ""}.

${message}

— ${email}`;
    if (via === "whatsapp") window.open(`${contact.whatsappUrl}&text=${encodeURIComponent(text)}`, "_blank", "noopener");
    else window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent(`Question from ${name}`)}&body=${encodeURIComponent(text)}`;
    setSent(via);
  }

  return (
    <section className="section tone-sand">
      <div className="container-x grid gap-10 lg:grid-cols-12 lg:gap-16">
        <Reveal className="lg:col-span-5">
          <h2 className="heading">Send Alex a message</h2>
          <p className="lead muted mt-5 max-w-md">Questions about a training, retreat or private session? Alex replies personally, usually within a day.</p>
          <dl className="mt-10 grid gap-6">
            <div>
              <dt className="text-sm font-medium text-steel">Email</dt>
              <dd className="mt-1 text-xl font-light">
                <a className="hover:text-navy" href={`mailto:${contact.email}`}>{contact.email}</a>
              </dd>
            </div>
            <div>
              <dt className="text-sm font-medium text-steel">WhatsApp</dt>
              <dd className="mt-1 text-xl font-light">
                <a className="hover:text-navy" href={contact.whatsappUrl} target="_blank" rel="noopener noreferrer">{contact.whatsapp}</a>
              </dd>
            </div>
            <div>
              <dt className="text-sm font-medium text-steel">Location</dt>
              <dd className="mt-1 text-xl font-light">{contact.location}</dd>
            </div>
          </dl>
          <div className="mt-8 flex gap-3">
            {socials.map((s) => (
              <a key={s.label} href={s.href} target={s.href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer" aria-label={s.label} className="grid h-11 w-11 place-items-center rounded-full bg-navy text-white transition hover:bg-steel hover:text-ice">
                <SocialIcon name={s.label} />
              </a>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.1} className="lg:col-span-7">
          <form onSubmit={onSubmit} className="grid h-full gap-4 rounded-3xl bg-white/60 p-6 sm:grid-cols-2 md:p-10">
            <div className="relative">
              <input id="c-name" name="name" required autoComplete="name" className={field} />
              <label htmlFor="c-name" className={label}>Name</label>
            </div>
            <div className="relative">
              <input id="c-email" name="email" type="email" required autoComplete="email" className={field} />
              <label htmlFor="c-email" className={label}>Email</label>
            </div>
            <div className="relative sm:col-span-2">
              <input id="c-phone" name="phone" type="tel" autoComplete="tel" className={field} />
              <label htmlFor="c-phone" className={label}>Phone / WhatsApp (optional)</label>
            </div>
            <div className="relative sm:col-span-2">
              <textarea id="c-message" name="message" required rows={5} className={`${field} resize-y`} />
              <label htmlFor="c-message" className={label}>Your message</label>
            </div>
            <label className="flex cursor-pointer items-start gap-3 text-sm text-ink-soft sm:col-span-2">
              <input type="checkbox" name="newsletter" className="mt-0.5 h-5 w-5 shrink-0 accent-navy" />
              <span>Also send me the BreathingCold newsletter (optional — unsubscribe anytime).</span>
            </label>
            <div className="flex flex-col gap-3 sm:col-span-2 sm:flex-row">
              <button type="submit" name="via" value="whatsapp" className={`${btn} bg-navy text-white hover:bg-navy-deep`}>
                Send via WhatsApp
              </button>
              <button type="submit" name="via" value="email" className={`${btn} border border-navy/30 text-navy hover:border-navy hover:bg-navy hover:text-white`}>
                Send by email
              </button>
            </div>
            {sent && (
              <p role="status" className="text-sm text-navy sm:col-span-2">
                Your message is ready in {sent === "whatsapp" ? "WhatsApp" : "your email app"} — just press send there. Nothing opened?{" "}
                <a className="underline underline-offset-2" href={contact.whatsappUrl} target="_blank" rel="noopener noreferrer">Message us on WhatsApp</a>.
              </p>
            )}
          </form>
        </Reveal>
      </div>
    </section>
  );
}
