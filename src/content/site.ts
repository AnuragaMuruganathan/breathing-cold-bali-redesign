export const SITE_URL = "https://breathingcoldbali.com";
export const LIVE = SITE_URL; // WooCommerce checkout, cart & accounts stay on WordPress

export const contact = {
  email: "alex@bookgreener.com",
  whatsapp: "+62 812 3817 7153",
  whatsappUrl: "https://api.whatsapp.com/send?phone=6281238177153",
  location: "Ubud, Bali — Indonesia",
  mailerlite: "https://assets.mailerlite.com/jsonp/231714/forms/178572602211567339/subscribe",
  mondayZoom: "https://us06web.zoom.us/meeting/register/2uLVfb0TTpeWf_WwQTKiyw#/registration",
};

/** One source for the numbers quoted across the site (stats bands, hero facts, footer). */
export const STATS = {
  participants: "7,345",
  graduates: "534+",
  countries: "40+",
  rating: "5.0",
  reviews: "266",
};

/** Places left on the February Métamorphose retreat — shared by both French pages. Update as bookings come in. */
export const METAMORPHOSE_SPOTS = "8/16";

/** WhatsApp chat with a prefilled message, for booking requests on pages without a checkout. */
export const whatsappWith = (text: string) => `${contact.whatsappUrl}&text=${encodeURIComponent(text)}`;

export const socials = [
  { label: "Instagram", href: "https://www.instagram.com/breathing_cold/", icon: "/brand/icon-ig.png" },
  { label: "Facebook", href: "https://www.facebook.com/breathingcold/", icon: "/brand/icon-fb.png" },
  { label: "YouTube", href: "https://www.youtube.com/channel/UCgbEaKQUMOtHiDB7GdQiyPw", icon: "/brand/icon-yt.png" },
  { label: "WhatsApp", href: contact.whatsappUrl, icon: "/brand/icon-wa.png" },
  { label: "Email", href: `mailto:${contact.email}`, icon: "/brand/icon-mail.png" },
];

export type NavItem = { label: string; href: string; note?: string };
export type NavGroup = { label: string; items: NavItem[]; image?: string };

// Mirrors the original WordPress menu
export const nav: NavGroup[] = [
  {
    label: "Mastery",
    image: "/images/202510-breathwork-facilitator-group-with-training-with-alexandre-tsuk-under-a-river-in-bali-or-india.webp",
    items: [
      { label: "Facilitator Training — Bali", href: "/breathwork-facilitator-training-bali/", note: "3-week in-person certification" },
      { label: "Facilitator Training — Online", href: "/online/", note: "GPBA certified, at your pace" },
    ],
  },
  {
    label: "Online",
    image: "/images/202606-online-breathwork-courses-with-beathingcold.webp",
    items: [
      { label: "Certified Facilitator Training", href: "/online/", note: "Become a facilitator from home" },
      { label: "Essential 11-Week Course", href: "/breathwork-online-course/", note: "Master your breath" },
      { label: "Free Masterclass", href: "/start-here-free-breathwork-masterclass/", note: "Start here" },
      { label: "Monday Live Session", href: "/live-breathwork-authentic-relating-circling/", note: "Breathe together weekly" },
    ],
  },
  {
    label: "Experiences",
    image: "/images/202606-retreats-breathingcold-experience-transformation-in-ubud.webp",
    items: [
      { label: "Private Retreat", href: "/private_retreat/", note: "1-on-1 in Bali" },
      { label: "2-Day Retreat — Bali", href: "/breathwork_icebath_experience/", note: "Breathwork & ice bath · Nov & Dec" },
      { label: "Métamorphose — Paris", href: "/1-jour-retraites-metamorphose-avec-alex-et-guy/", note: "1 jour · 12 décembre" },
      { label: "Métamorphose — Bali (FR)", href: "/7-jours-retraites-metamorphose-margaux-alexandre/", note: "7 jours · février" },
      { label: "7-Day Retreat — Ubud", href: "/7-day-nervous-system-and-breathwork-retreat-ubud-bali/", note: "Nervous system & breathwork · January" },
    ],
  },
];

export const navLinks: NavItem[] = [
  { label: "About", href: "/about-breathingcold/" },
  { label: "Graduates", href: "/graduates/" },
  { label: "Journal", href: "/blog/" },
  { label: "Contact", href: "/contact/" },
];
