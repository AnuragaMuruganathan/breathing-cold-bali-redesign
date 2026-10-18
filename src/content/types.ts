// Content model for every data-driven page. Copy rules:
// - No eyebrow/kicker labels: a section has one title, nothing above it.
// - Short copy: each `body` paragraph ≤ ~30 words, ≤ 2 paragraphs per section.
// - Images are local paths under /public/images (see content/assets.json).

export type Img = {
  src: string;
  alt: string;
  /** Letterbox on navy instead of cropping (screenshots, graphics). */
  fit?: "contain";
  /** Tailwind object-position class for the crop, e.g. "object-top" or "object-[50%_20%]". */
  position?: string;
};
export type Cta = { label: string; href: string };
export type Fact = { label: string; value: string };
export type Tone = "light" | "sand" | "navy";

/** "vimeo:123456" | "youtube:VIDEOID" */
export type VideoRef = string;

export type Section =
  | {
      type: "split";
      title: string;
      body?: string[];
      bullets?: string[];
      image: Img;
      reverse?: boolean;
      tone?: Tone;
      cta?: Cta;
    }
  | {
      type: "features";
      title: string;
      intro?: string;
      items: { title: string; text?: string }[];
      image?: Img;
      tone?: Tone;
    }
  | {
      type: "steps";
      title: string;
      intro?: string;
      /** `label` replaces the running number (e.g. "Bonus"). */
      items: { title: string; text?: string; label?: string }[];
      image?: Img;
      tone?: Tone;
    }
  | { type: "gallery"; images: Img[] }
  | { type: "quote"; quote: string; author: string; role?: string; image?: Img }
  | {
      type: "testimonials";
      title: string;
      items: { quote: string; name: string; role?: string; image?: Img; video?: VideoRef }[];
    }
  | {
      type: "people";
      title: string;
      items: { name: string; role?: string; bio?: string; image: Img }[];
    }
  | {
      type: "pricing";
      title: string;
      intro?: string;
      items: { name: string; price: string; note?: string; features: string[]; cta: Cta; featured?: boolean }[];
    }
  | { type: "video"; title?: string; video: VideoRef; poster?: Img }
  | { type: "faq"; title: string; items: { q: string; a: string }[] }
  | { type: "stats"; items: { value: string; label: string }[] }
  | {
      type: "dates";
      title: string;
      items: { date: string; place: string; note?: string; cta?: Cta }[];
    }
  | { type: "logos"; images: Img[] }
  | { type: "cta"; title: string; text?: string; cta: Cta; secondary?: Cta; image?: Img }
  | { type: "contact" };

export type PageContent = {
  slug: string;
  lang?: "en" | "fr";
  meta: { title: string; description: string };
  hero: {
    title: string;
    subtitle?: string;
    image: Img;
    facts?: Fact[];
    ctas?: Cta[];
    video?: VideoRef;
  };
  sections: Section[];
};
