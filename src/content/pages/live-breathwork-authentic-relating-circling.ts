import type { PageContent } from "../types";
import { STATS } from "../site";

const WED = "https://breathingcoldbali.com/product/wednesday-live-online-session-2h-breath-works/";
const SUN = "https://breathingcoldbali.com/product/sunday-live-online-session-2h-breath-works/";

const page: PageContent = {
  slug: "live-breathwork-authentic-relating-circling",
  meta: {
    title: "Live Breathwork, Authentic Relating & Circling",
    description:
      "Breath Works: a 2-hour live online journey with Alex Tsuk combining breathwork, authentic relating and circling. Wednesdays and Sundays, $10.",
  },
  hero: {
    title: "Breath Works, live online",
    subtitle: "Two hours of authentic relating, breathwork and circling, for real connection.",
    image: {
      src: "/images/202602-20.webp",
      alt: "Participants moving together during a live BreathingCold session",
    },
    facts: [
      { label: "Duration", value: "2 hours" },
      { label: "Format", value: "Live on Zoom" },
      { label: "When", value: "Wednesday & Sunday" },
      { label: "Price", value: "$10" },
    ],
    ctas: [
      { label: "Book Wednesday", href: WED },
      { label: "Book Sunday", href: SUN },
    ],
  },
  sections: [
    {
      type: "stats",
      items: [
        { value: STATS.graduates, label: "Graduates" },
        { value: STATS.reviews, label: "Five-star Google reviews" },
        { value: STATS.countries, label: "Countries" },
      ],
    },
    {
      type: "split",
      title: "Three practices, one journey",
      tone: "light",
      image: {
        src: "/images/202510-img-20200624-wa0024.webp",
        alt: "Alex Tsuk, host of Breath Works, smiling in a tropical garden",
      },
      body: [
        "Together these practices take you somewhere none of them reach alone. This isn't performance. It's practice. You leave with something you can actually use.",
      ],
      bullets: [
        "Regulate your nervous system and release tension",
        "Access expanded awareness",
        "Bring practical tools straight into your relationships",
      ],
    },
    {
      type: "steps",
      title: "Your Breath Works journey",
      intro: "From real connection, into the breath, into integration.",
      tone: "sand",
      items: [
        { title: "Authentic Relating", text: "Show up as you are. Listen and speak with clarity and emotional maturity." },
        { title: "Breathwork", text: "Trauma-informed conscious breathing to regulate, release and expand awareness." },
        { title: "Circling", text: "Integrate through presence, where what surfaced is witnessed and grounded." },
      ],
    },
    {
      type: "gallery",
      images: [
        { src: "/images/202608-experience-authentic-relating-and-profound-change-at-home-with-breathingcold-live-masterclass-.webp", alt: "Authentic relating from home in a BreathingCold live session" },
        { src: "/images/202608-experience-breathwork-at-home-with-breathingcold-live-masterclass.webp", alt: "Breathwork at home during a BreathingCold live masterclass" },
        { src: "/images/202608-experience-circling-from-the-comfort-of-your-own-home.webp", alt: "Circling from the comfort of home" },
        { src: "/images/202608-woman-with-arms-up-emotions-flowing-through-breathwork.webp", alt: "Woman with arms raised as emotions flow through breathwork" },
      ],
    },
    {
      type: "split",
      title: "Why this combination works",
      tone: "light",
      reverse: true,
      image: {
        src: "/images/202306-8.webp",
        alt: "Alex laughing with two participants after a session",
      },
      bullets: [
        "Authentic relating creates safety and belonging from the start",
        "Breathwork regulates the nervous system and opens the body",
        "Circling holds it all together in live presence",
      ],
      body: ["Alone, each is powerful. Together, they build something that lasts past the two hours."],
    },
    {
      type: "features",
      title: "Who this is for",
      tone: "light",
      items: [
        { title: "First-time explorers", text: "New to these practices? No experience required." },
        { title: "Those craving connection", text: "Ready to practise real vulnerability and presence." },
        { title: "Practitioners & facilitators", text: "Coaches and therapists who want to feel how it all works together." },
      ],
    },
    {
      type: "split",
      title: "What you will leave with",
      tone: "sand",
      image: {
        src: "/images/202608-alexandre-tsuk-in-front-of-ricefield-with-in-the-back-his-participants-of-breathingcold-and-behind-them-palmtrees.webp",
        alt: "Alexandre Tsuk in front of a rice field with BreathingCold participants and palm trees",
        position: "object-left",
      },
      bullets: [
        "A calmer, more regulated nervous system",
        "Real practice in honest communication",
        "A felt sense of connection to yourself and others",
        "Tools for your relationships, starting today",
        "A reminder of what it feels like to be truly seen",
      ],
      cta: { label: "Meet your host, Alex Tsuk", href: "/about-breathingcold/" },
    },
    {
      type: "features",
      title: "How to prepare",
      tone: "navy",
      image: {
        src: "/images/202609-prepare-for-a-breathwork-session-eye-mask-yogamat.webp",
        alt: "Eye mask and yoga mat prepared for a breathwork session",
      },
      items: [
        { title: "Stable tech", text: "Good WiFi, camera on, good microphone, headphones recommended." },
        { title: "Quiet space", text: "Phone on airplane mode, soft lighting." },
        { title: "On the floor", text: "Yoga mat or mattress. Keep the bed for sleeping." },
        { title: "Stay comfortable", text: "Comfortable clothes and a blanket nearby." },
        { title: "Bring along", text: "Eye mask, cushion, journal and a bottle of water." },
      ],
    },
    {
      type: "pricing",
      title: "Join the experience",
      intro: "Live access to the full 2-hour workshop.",
      items: [
        {
          name: "Wednesday",
          price: "$10",
          note: "7PM Bali / 1PM Rome / 7AM NY",
          features: ["Full 2-hour live session", "Authentic relating, breathwork and circling", "Zoom link sent by email"],
          cta: { label: "Book your spot", href: WED },
        },
        {
          name: "Sunday",
          price: "$10",
          note: "7AM Bali / 1AM Rome / 7PM NY",
          features: ["Full 2-hour live session", "Authentic relating, breathwork and circling", "Zoom link sent by email"],
          cta: { label: "Book your spot", href: SUN },
        },
      ],
    },
    {
      type: "faq",
      title: "FAQ",
      items: [
        { q: "Where does the event take place?", a: "This is a live ZOOM online event. You'll receive the access link by email before the session." },
        { q: "Will there be a recording?", a: "Yes, if you choose the Live + Replay ticket. Only the Breathwork is recorded, not the Circling part, which is confidential." },
        { q: "How long is the session?", a: "2 hours." },
        { q: "Is there a refund policy?", a: "No refund possible. This is a virtual event." },
        { q: "Do I need headphones?", a: "Recommended, for full immersion and to protect your privacy if others are around." },
      ],
    },
    {
      type: "cta",
      title: "Ready for deep connection?",
      text: "Every Wednesday and Sunday, live online. $10 per session.",
      cta: { label: "Book Wednesday", href: WED },
      secondary: { label: "Book Sunday", href: SUN },
    },
  ],
};

export default page;
