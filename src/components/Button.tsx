import Link from "next/link";
import { cn, isExternal } from "@/lib/cn";

type Variant = "ice" | "navy" | "outline" | "outline-light" | "link";

const styles: Record<Variant, string> = {
  ice: "bg-ice text-abyss hover:bg-white",
  navy: "bg-navy text-white hover:bg-navy-deep",
  outline: "border border-navy/30 text-navy hover:border-navy hover:bg-navy hover:text-white",
  "outline-light": "border border-white/40 text-white hover:bg-white hover:text-navy",
  link: "text-current px-0! py-0! underline-offset-[6px] hover:underline",
};

export default function Button({
  href,
  children,
  variant = "ice",
  className,
}: {
  href: string;
  children: React.ReactNode;
  variant?: Variant;
  className?: string;
}) {
  const cls = cn(
    "group inline-flex min-h-12 items-center justify-center gap-3 rounded-full px-7 py-3.5 text-[0.8rem] font-medium uppercase tracking-[0.16em] transition-colors duration-300 cursor-pointer",
    styles[variant],
    className,
  );
  const arrow = (
    <svg aria-hidden width="14" height="14" viewBox="0 0 14 14" className="transition-transform duration-300 group-hover:translate-x-1">
      <path d="M1 7h11M8 3l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.3" />
    </svg>
  );
  if (isExternal(href))
    return (
      <a href={href} className={cls} target="_blank" rel="noopener noreferrer">
        {children}
        {arrow}
      </a>
    );
  return (
    <Link href={href} className={cls}>
      {children}
      {arrow}
    </Link>
  );
}
