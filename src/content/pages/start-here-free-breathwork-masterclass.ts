import type { PageContent } from "../types";

const page: PageContent = {
  slug: "start-here-free-breathwork-masterclass",
  meta: {
    title: "Start Here: Free Breathwork Masterclass | BreathingCold",
    description:
      "New here? Start with Alexandre Tsuk's free 5-session breathwork masterclass to conquer stress and find calm, at your own pace.",
  },
  hero: {
    title: "Start your journey to calm",
    subtitle: "Five guided breathwork sessions with Alexandre Tsuk, free and at your own pace.",
    image: {
      src: "/images/202601-add-a-heading-4.webp",
      alt: "Group standing together in a Bali rice field",
    },
    facts: [
      { label: "Sessions", value: "5 guided" },
      { label: "Format", value: "Online, self-paced" },
      { label: "Price", value: "Free (instead of US$125)" },
      { label: "Guide", value: "Alexandre Tsuk" },
    ],
    ctas: [
      { label: "Get free access", href: "/free-5-day-breathwork-online-course/" },
      { label: "Meet Alexandre", href: "/about-breathingcold/" },
    ],
  },
  sections: [
    {
      type: "stats",
      items: [
        { value: "500+", label: "Participants trust the masterclass" },
        { value: "5", label: "Guided breathwork sessions" },
        { value: "US$0", label: "Instead of US$125" },
      ],
    },
    {
      type: "features",
      title: "What you will experience",
      tone: "light",
      items: [
        { title: "Confidence", text: "Know you can make tangible changes in your life." },
        { title: "Powerful healing modalities", text: "Simple, safe and free tools to heal yourself." },
        { title: "Inner connection", text: "A strong connection to your body, mind and soul." },
        { title: "Understanding stress", text: "Learn what stress is so you can change your relationship to it." },
        { title: "Listening to stress", text: "Appreciate what stress is trying to communicate with you." },
        { title: "Becoming limitless", text: "Turn the breath into a daily tool for calm and clarity." },
      ],
    },
    {
      type: "split",
      title: "This masterclass is for you if",
      tone: "sand",
      image: {
        src: "/images/202509-whatsapp-image-2025-09-03-at-11.31.12-1.webp",
        alt: "Alexandre hugging participants after a BreathingCold session",
      },
      bullets: [
        "You feel occasional stress or want a more balanced life",
        "You want breathwork to manage stress and prevent burnout",
        "You want better sleep, digestion and a regulated nervous system",
        "You need tools to soften the impact of daily stressors",
      ],
      cta: { label: "Get free access", href: "/free-5-day-breathwork-online-course/" },
    },
    {
      type: "split",
      title: "Meet Alexandre",
      tone: "navy",
      reverse: true,
      image: {
        src: "/images/202609-alex-tsuk-profile-picture-smiling.webp",
        alt: "Alexandre Tsuk smiling, founder of BreathingCold", position: "object-[50%_18%]",
      },
      body: [
        "Ten years ago I was a shut-down businessman who hadn't cried in three decades. I went to one breathwork session to prove a point.",
        "All it took was ONE BREATH. Since then I've guided thousands and trained hundreds of facilitators. Come as you are. That's the only requirement.",
      ],
      cta: { label: "Read Alex's story", href: "/about-breathingcold/" },
    },
    {
      type: "quote",
      quote:
        "My goal is to empower participants to heal themselves using simple, safe, and free tools and techniques.",
      author: "Alexandre Tsuk",
      role: "Founder, BreathingCold",
    },
    {
      type: "testimonials",
      title: "What our students say",
      items: [
        {
          quote:
            "I've shared the technique with my daughter before bed when she is too hyperactive, which really helped her calm down. Thank you Alex!!",
          name: "Hika",
          image: { src: "/images/202401-2.webp", alt: "Portrait of Hika, masterclass student" },
        },
        {
          quote:
            "Practical and well-organized. User-friendly, easy to follow and put into practice. Highly recommended — it's truly remarkable.",
          name: "Cristina",
          image: { src: "/images/202401-1.webp", alt: "Portrait of Cristina, masterclass student" },
        },
      ],
    },
    {
      type: "gallery",
      images: [
        { src: "/images/202603-27.webp", alt: "Participants lying in a circle around a flower mandala" },
        { src: "/images/202510-chijpziazh890i0r5auvkyrn-ee_img_0ca14e62ce2534847f86c5170f79164d.webp", alt: "Participant photo from a BreathingCold review" },
        { src: "/images/202510-chijpziazh890i0r5auvkyrn-ee_img_947d096d526690a0e4948f04513c8b85.webp", alt: "Workshop moment shared by a BreathingCold participant" },
        { src: "/images/202510-chijpziazh890i0r5auvkyrn-ee_img_a4576e7d3b5fa4eb7417744e6dcc1991.webp", alt: "Group session photo from a participant review" },
      ],
    },
    {
      type: "cta",
      title: "Get started today. It's free.",
      text: "The full 5-session masterclass is free, instead of US$125.",
      cta: { label: "Get free access", href: "/free-5-day-breathwork-online-course/" },
      image: {
        src: "/images/202510-blue-calm-mountains-for-breathingcoldbali.webp",
        alt: "Calm blue mountains at dawn",
      },
    },
  ],
};

export default page;
