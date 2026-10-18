import type { PageContent } from "../types";

const page: PageContent = {
  slug: "private_retreat",
  meta: {
    title: "Private 1:1 Breathwork Retreat in Bali | BreathingCold",
    description:
      "A one-on-one healing retreat with Alex Tsuk: breathwork, trauma-aware ice bath and somatic work, guided moment by moment around you.",
  },
  hero: {
    title: "Your Private 1:1 Retreat",
    subtitle: "Breath works. Ice bath works. Connection heals. A space built entirely around you.",
    image: {
      src: "/images/202505-copy-of-copy-of-dsc09478.webp",
      alt: "Alex Tsuk smiling under a Balinese roof, welcoming a participant",
      position: "object-[70%_30%]",
    },
    facts: [
      { label: "Format", value: "Private 1:1" },
      { label: "Location", value: "Bali" },
      { label: "Price", value: "US$ 485 / half day (3h)" },
    ],
    ctas: [
      { label: "Book your spot", href: "/contact/" },
      { label: "Chat on WhatsApp", href: "https://api.whatsapp.com/send?phone=6281238177153" },
    ],
  },
  sections: [
    {
      type: "split",
      title: "Not a program you fit into",
      body: [
        "For a few days, everything slows down. No group to adapt to, no pace to follow, no role to perform.",
        "Only a carefully held container where your nervous system can soften and what's been held inside can finally move.",
      ],
      image: {
        src: "/images/202512-whatsapp-image-2022-11-29-at-14.53.09.webp",
        alt: "A private breathwork session held by BreathingCold in Bali",
      },
      tone: "light",
    },
    {
      type: "features",
      title: "What we work with together",
      intro: "Guided moment by moment, based on your needs, history, capacity and intention. Nothing forced, nothing rushed.",
      items: [
        { title: "Conscious Breathwork", text: "Breath as the doorway: we start where your body is today." },
        { title: "Integrating wounded parts", text: "Appreciating the parts of you that were hurt, and welcoming them home." },
        { title: "A new mindset", text: "Rewiring your brain and the stories you live by." },
        { title: "Nervous system regulation", text: "Somatic tools to come back to safety on purpose." },
        { title: "Emotional release", text: "Letting what's stored move through, then integrating it." },
        { title: "Deep, caring listening", text: "Presence that lets you be fully met." },
        { title: "Joy of being alive", text: "Remembering what it feels like to be fully here." },
      ],
      tone: "sand",
    },
    {
      type: "steps",
      title: "What you will experience",
      items: [
        { title: "The breath of life", text: "Guided breathwork journeys to unlock emotion, clarity and a new relationship with stress." },
        { title: "Cold plunge therapy", text: "Ice bath used in a trauma-aware way — a portal for releasing what the body holds." },
        { title: "Heartfelt connection", text: "Authentic Relating and Circling to bring inner shifts into honest connection." },
        { title: "Embodied movement", text: "Shaking, sound, intuitive dance and somatic awareness to anchor change." },
        { title: "A reset. A return.", text: "Back to your body. Back to presence. Back to your truth." },
      ],
      tone: "navy",
    },
    {
      type: "gallery",
      images: [
        { src: "/images/202606-river-in-bali-for-breathingcold-bali.webp", alt: "A jungle river in Bali where BreathingCold sessions take place" },
        { src: "/images/202603-30.webp", alt: "Walking a jungle path near Ubud" },
        { src: "/images/202306-9.webp", alt: "Laughing in the ice bath" },
        { src: "/images/202306-6.webp", alt: "Hands shaped into hearts in a Bali rice field" },
        { src: "/images/202302-breathing-cold-in-1-3.webp", alt: "One-to-one guidance during a breathing session" },
      ],
    },
    {
      type: "split",
      title: "A space of safety above all",
      body: ["Transformation only happens when the body feels safe. You are never pushed. You are never “worked on.” You are met."],
      bullets: [
        "Trauma-informed facilitation",
        "Precise nervous system attunement",
        "Clear boundaries and consent",
        "Deep respect for your pace",
      ],
      image: {
        src: "/images/202505-copy-of-dsc01671.webp",
        alt: "Alex supporting a participant during a one-to-one session",
        position: "object-top",
      },
      reverse: true,
      tone: "light",
    },
    {
      type: "features",
      title: "Who this retreat is for",
      items: [
        { title: "You feel stuck", text: "Despite having done a lot of personal work already." },
        { title: "You carry weight", text: "Stress, emotional load or unprocessed experiences." },
        { title: "You hold others", text: "Leaders, facilitators and sensitive people who need to be held too." },
        { title: "You feel the call", text: "To reconnect with your body, intuition and aliveness." },
        { title: "You want depth", text: "Clarity and integration — not another technique." },
      ],
      tone: "sand",
    },
    {
      type: "testimonials",
      title: "What participants say",
      items: [
        {
          quote: "Taking this decision was one of the best things I did for myself. I feel more powerful, confident, centered and happy!",
          name: "Hika",
        },
        {
          quote: "What three months of classical in-clinic therapy couldn't do, Alex did within just five days.",
          name: "Jan Berndt",
        },
        {
          quote: "The program compels you to look deep inside yourself and confront whatever fears you have in place.",
          name: "Ben",
        },
        {
          quote: "Uncomfortable, but in a safe place with such a knowledgeable facilitator — that is where magic happens.",
          name: "Nikki Geelen",
        },
        {
          quote: "He is a humble master of breath, and his empathy for his students is as apparent as ice is cold.",
          name: "Kaz Murata",
        },
      ],
    },
    { type: "video", title: "Watch: an introduction to the retreat", video: "youtube:9mEkgQhDahk" },
    {
      type: "pricing",
      title: "Investment",
      intro: "The private retreat is tailored to your needs.",
      items: [
        {
          name: "Half day (3h)",
          price: "US$ 485",
          note: "50% non-refundable deposit to confirm. Accommodation not included.",
          features: ["1:1 with Alex", "Breathwork, ice bath and somatic work", "Fully tailored to you"],
          cta: { label: "Book your spot", href: "/contact/" },
          featured: true,
        },
      ],
    },
    {
      type: "quote",
      quote: "There is no more profitable investment than investing in yourself.",
      author: "Roy T. Bennett",
      role: "The Light in the Heart",
    },
    {
      type: "cta",
      title: "Why this experience, why now?",
      text: "This is not about fixing you. It's about creating the conditions where your system remembers how to heal.",
      cta: { label: "Book your spot", href: "/contact/" },
      secondary: { label: "Chat on WhatsApp", href: "https://api.whatsapp.com/send?phone=6281238177153" },
      image: { src: "/images/202609-waterfall-in-ubud-bali.webp", alt: "Waterfall in the jungle near Ubud" },
    },
  ],
};

export default page;
