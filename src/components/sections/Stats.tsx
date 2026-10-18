"use client";

import { useEffect, useRef } from "react";
import { animate, useInView, useReducedMotion } from "framer-motion";
import Hexagon from "../Hexagon";

function Counter({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -15% 0px" });
  const reduce = useReducedMotion();

  useEffect(() => {
    const m = value.match(/^([^\d]*)([\d,.]+)(.*)$/);
    if (!m || !inView || reduce || !ref.current) return;
    const target = parseFloat(m[2].replace(/,/g, ""));
    const decimals = (m[2].split(".")[1] || "").length;
    const el = ref.current;
    const ctrl = animate(0, target, {
      duration: 2,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => {
        el.textContent = m[1] + v.toLocaleString("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals }) + m[3];
      },
    });
    return () => ctrl.stop();
  }, [inView, reduce, value]);

  return <span ref={ref}>{value}</span>;
}

export default function Stats({ items }: { items: { value: string; label: string }[] }) {
  const three = items.length === 3;
  // Three stats share one row on phones too (smaller numerals) instead of leaving one alone on a second row.
  const cols = items.length >= 4 ? "grid-cols-2 lg:grid-cols-4" : three ? "grid-cols-3" : "grid-cols-2";
  return (
    <section className="relative overflow-hidden bg-navy-deep text-white">
      <Hexagon className="pointer-events-none absolute left-1/2 top-1/2 w-[640px] -translate-x-1/2 -translate-y-1/2 text-steel/15" rings={9} />
      <dl className={`container-x relative grid gap-y-10 py-14 lg:py-20 ${cols}`}>
        {items.map((s) => (
          // column-reverse keeps the number first visually while the label stays the <dt>; justify-end pins both to the top
          <div key={s.label} className={`flex flex-col-reverse justify-end border-l border-white/15 ${three ? "pl-3 pr-2 sm:pl-5 md:pl-8" : "pl-5 pr-3 md:pl-8"}`}>
            <dt className={`mt-3 max-w-[16rem] leading-snug text-balance text-mist ${three ? "text-xs sm:text-[0.95rem]" : "text-sm sm:text-[0.95rem]"}`}>{s.label}</dt>
            <dd
              className={`font-extralight leading-none tracking-tight text-white ${three ? "text-[clamp(1.9rem,1.2rem+3vw,4.8rem)]" : "text-[clamp(2.4rem,1.6rem+3vw,4.8rem)]"}`}
            >
              <Counter value={s.value} />
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
