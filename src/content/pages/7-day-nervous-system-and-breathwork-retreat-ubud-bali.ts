import type { PageContent } from "../types";
import { STATS } from "../site";

const page: PageContent = {
  slug: "7-day-nervous-system-and-breathwork-retreat-ubud-bali",
  meta: {
    title: "7-Day Nervous System & Breathwork Retreat in Ubud",
    description:
      "Reset your nervous system on a 7-day breathwork and cold exposure retreat in Ubud, Bali with Alex Tsuk. 17–23 Jan 2027. For those ready to drop the mask.",
  },
  hero: {
    title: "Return Home to Yourself",
    subtitle: "The 7-Day Nervous System & Breathwork Retreat with Alex Tsuk in Ubud.",
    image: {
      src: "/images/202609-group-of-breathwork-retreat-ubud-bali-with-breathingcold.webp",
      alt: "Group of the breathwork retreat in Ubud, Bali with BreathingCold",
    },
    facts: [
      { label: "Duration", value: "7 days" },
      { label: "Dates", value: "17–23 Jan 2027" },
      { label: "Location", value: "Ubud, Bali" },
      { label: "Price", value: "US$ 2,222" },
    ],
    ctas: [
      { label: "Secure your spot", href: "/contact/" },
      { label: "Chat on WhatsApp", href: "https://api.whatsapp.com/send?phone=6281238177153" },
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
      title: "Not built around fixing you",
      body: [
        "A room full of people who won't look away when you stop performing — and enough days for your nervous system to feel safe.",
        "No one rushes you to perform a breakthrough. You'll be witnessed. You'll witness others. That does most of the work.",
      ],
      image: { src: "/images/202205-38.webp", alt: "Retreat participants laughing together in an ice bath" },
      tone: "light",
    },
    {
      type: "features",
      title: "What this actually is",
      intro: "Seven days of heart connection: strangers becoming humans who trust each other enough to drop the masks.",
      items: [
        { title: "Cacao & fire", text: "Ceremonies that open the heart and mark what you release." },
        { title: "Water & cold", text: "Cold bath therapy, sacred spa and a water temple." },
        { title: "Breath & movement", text: "Daily breathwork, embodiment and nervous system regulation." },
        { title: "A sunrise summit", text: "A silent climb up one of Bali's sacred volcanoes." },
        { title: "Wild jungle", text: "Hidden paths through Ubud's rice terraces and forest." },
        { title: "Sharing circles", text: "Authentic Relating and Circling, every single day." },
      ],
      tone: "sand",
    },
    {
      type: "steps",
      title: "Day by day",
      items: [
        { title: "Day 1 — All is sacred", text: "An opening ceremony, a shared intention, and a sealed letter to yourself." },
        { title: "Day 2 — Nervous system & breath", text: "First breathwork, regulation tools, the first sharing circle and cold bath." },
        { title: "Day 3 — Emotional mastery", text: "A new breathwork style, partner check-ins and a different cold bath." },
        { title: "Day 4 — Hidden Ubud & spa", text: "Rice terrace paths to a sacred spa, former residence of the King." },
        { title: "Day 5 — Volcano at sunrise", text: "A silent pre-dawn climb, breakfast at the summit, then hot springs." },
        { title: "Day 6 — Fire ceremony", text: "Cacao, the deepest circle, and opening your Day 1 letter by the fire." },
        { title: "Day 7 — Water temple", text: "A purification ritual, then closing the space and integrating." },
      ],
      tone: "navy",
    },
    {
      type: "gallery",
      images: [
        { src: "/images/202609-waterfall-in-ubud-bali.webp", alt: "Waterfall in the jungle near Ubud, Bali" },
        { src: "/images/202606-landscape-1.webp", alt: "Lush Balinese landscape around Ubud" },
        { src: "/images/202205-38.webp", alt: "Retreat participants laughing together in an ice bath" },
        { src: "/images/202602-19.webp", alt: "Retreat group celebrating together in a rice field" },
        { src: "/images/202101-dsc05296-min-min.webp", alt: "BreathingCold retreat moment in Bali" },
      ],
    },
    {
      type: "split",
      title: "Who this is for",
      bullets: [
        "You've been the strong one — and wonder who holds you",
        "You're willing to be uncomfortable on purpose, for something real",
        "You're tired of performing a version that exhausts you",
        "You want tools you'll actually use afterward",
      ],
      body: ["Not a passive spa holiday. Nobody here is more “healed” than you — including us."],
      image: { src: "/images/202605-alex-breathing-cold-facilitator-at-work-with-participant.webp", alt: "Alexandre supporting a participant during a breathwork session" },
      reverse: true,
      tone: "light",
    },
    {
      type: "features",
      title: "Logistics",
      items: [
        { title: "Included", text: "All meals, activities and ceremonies, plus a post-retreat integration call." },
        { title: "Not included", text: "Accommodation and flights — we'll help you book a place to stay." },
        { title: "What to bring", text: "Layers, a headlamp, walking shoes, a journal and a swimsuit." },
        { title: "Physical level", text: "No athlete needed — just comfortable walking several hours on uneven terrain." },
      ],
      tone: "sand",
    },
    {
      type: "people",
      title: "Meet Alexandre",
      items: [
        {
          name: "Alex Tsuk",
          role: "Founder, BreathingCold",
          bio: "One breath ended thirty years without tears. He has since guided thousands and trained hundreds of facilitators. Come as you are.",
          image: { src: "/images/202609-alex-tsuk-profile-picture-smiling.webp", alt: "Alex Tsuk smiling", position: "object-[50%_18%]" },
        },
      ],
    },
    {
      type: "testimonials",
      title: "What our students say",
      items: [
        {
          quote: "This course has been the BEST investment I've EVER made in myself. It gave me permission to drop my mask.",
          name: "Loz",
          image: { src: "/images/202510-loz-breathwork-facilitator-training-bali.webp", alt: "Loz, BreathingCold graduate" },
        },
        {
          quote: "It felt like years of therapy in three powerful weeks. I came home stronger, with something to fight for: my Self.",
          name: "Xenia",
          image: {
            src: "/images/202510-xenia-did-the-facilitator-training-in-bali-seen-with-arms-leaning-on-knees-smiling-to-camera.webp",
            alt: "Xenia smiling, arms resting on her knees",
          },
        },
      ],
    },
    { type: "video", title: "Words from the tribe", video: "youtube:DlPaGHzi1Vo", poster: { src: "/images/202602-2.webp", alt: "Alexandre laughing with retreat participants" } },
    {
      type: "pricing",
      title: "Investment",
      intro: "Everything for seven days in Ubud except your flights.",
      items: [
        {
          name: "7-Day Nervous System & Breathwork Retreat",
          price: "US$ 2,222",
          note: "A US$ 500 non-refundable deposit holds your spot; the balance is due 7 days before arrival.",
          features: ["Daily breathwork, ice baths and nervous-system work", "Authentic relating and circling", "Accommodation, meals and excursions"],
          cta: { label: "Secure your spot", href: "/contact/" },
        },
      ],
    },
    {
      type: "dates",
      title: "Upcoming dates",
      items: [{ date: "17–23 Jan 2027", place: "Ubud, Bali", note: "7 days · small group", cta: { label: "Secure your spot", href: "/contact/" } }],
    },
    {
      type: "faq",
      title: "FAQ",
      items: [
        {
          q: "How much does it cost, and what's the cancellation policy?",
          a: "US$ 2,222. A US$ 500 non-refundable deposit blocks your spot; the balance is due at least 7 days before the retreat.",
        },
        {
          q: "Do I have to do the cold bath or the volcano climb?",
          a: "Every activity is invitational, not mandatory. You can opt out without pressure or judgment — listening to your limits is part of the work.",
        },
        {
          q: "I've never done breathwork or cold exposure — is that a problem?",
          a: "No. Most people arrive with zero experience. Everything is taught from the ground up, and the group moves through it together.",
        },
        {
          q: "Is this retreat connected to becoming a certified facilitator?",
          a: "Optionally. It can stand alone, or be the first step toward GPBA facilitator certification.",
        },
      ],
    },
    {
      type: "cta",
      title: "Step into your depth",
      text: "17–23 January 2027, Ubud. US$ 2,222, retreat only.",
      cta: { label: "Secure your spot", href: "/contact/" },
      secondary: { label: "More testimonial videos", href: "https://www.youtube.com/@BreathingCold/shorts" },
      image: { src: "/images/202606-river-in-bali-for-breathingcold-bali.webp", alt: "Jungle river near the retreat in Ubud" },
    },
  ],
};

export default page;
