import type { PageContent } from "../types";

const page: PageContent = {
  slug: "conquer-stress-through-breath",
  meta: {
    title: "Conquer Stress Through Breath | BreathingCold",
    description:
      "A free 5-day breathwork masterclass with Alexandre Tsuk to conquer stress, or as your introduction to breathwork. Trusted by 500+ participants.",
  },
  hero: {
    title: "Conquer stress through breath",
    subtitle: "Find calm and balance through 5 guided breathwork sessions, at your own pace.",
    image: {
      src: "/images/202302-14.webp",
      alt: "Man breathing calmly with a hand on his heart",
    },
    facts: [
      { label: "Sessions", value: "5 guided" },
      { label: "Format", value: "Online, self-paced" },
      { label: "Price", value: "Free (instead of US$125)" },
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
        { value: "500+", label: "Participants in the masterclass" },
        { value: "7,000+", label: "People guided by Alexandre" },
        { value: "~600", label: "Facilitators trained worldwide" },
      ],
    },
    {
      type: "video",
      title: "Watch how breathwork transforms stress into calm",
      video: "youtube:xB7Ij79lTNI",
      poster: { src: "/images/202302-breathing-cold-in-1-3.webp", alt: "Facilitator guiding a participant through a breathing session" },
    },
    {
      type: "split",
      title: "Break free from stress",
      tone: "light",
      image: {
        src: "/images/202510-blue-calm-mountains-for-breathingcoldbali.webp",
        alt: "Calm blue mountains at dawn",
      },
      body: [
        "Feeling overwhelmed or anxious? Your breath holds the power to calm your mind and reset your body.",
        "My goal is to empower you to heal yourself with simple, safe and free tools. — Alexandre",
      ],
      cta: { label: "Get free access", href: "/free-5-day-breathwork-online-course/" },
    },
    {
      type: "features",
      title: "What you will experience",
      tone: "sand",
      items: [
        { title: "Confidence", text: "Know you can make tangible changes in your life." },
        { title: "Powerful healing modalities", text: "Simple, safe and free tools to heal yourself." },
        { title: "Inner connection", text: "To your body, mind and soul." },
        { title: "Understanding stress", text: "Change your relationship to it." },
        { title: "Listening to stress", text: "Appreciate what stress is trying to tell you." },
        { title: "Becoming limitless", text: "Turn the breath into a daily tool for calm and clarity." },
      ],
    },
    {
      type: "split",
      title: "This masterclass is for you if",
      tone: "navy",
      reverse: true,
      image: { src: "/images/202601-add-a-heading-4.webp", alt: "Group standing together in a Bali rice field" },
      bullets: [
        "You feel occasional stress or want a more balanced life",
        "You want breathwork to conquer stress and prevent burnout",
        "You want better sleep, digestion and a regulated nervous system",
        "You need tools to soften daily stressors",
      ],
    },
    {
      type: "people",
      title: "Meet Alexandre",
      items: [
        {
          name: "Alexandre Tsuk",
          role: "Founder, BreathingCold",
          bio: "Born in France, rooted in Bali and India. After facing depression he found breathwork and cold exposure. 10+ years, 7,000+ people guided, nearly 600 facilitators trained.",
          image: {
            src: "/images/202510-alexandre-breathingcoldbali-founder.webp",
            alt: "Alexandre Tsuk, founder of BreathingCold",
          },
        },
      ],
    },
    {
      type: "testimonials",
      title: "What our students say",
      items: [
        {
          quote:
            "Mini course for stress was really awesome. I've shared the technique with my daughter before bed, which really helped her calm down.",
          name: "Hika",
          image: { src: "/images/202401-2.webp", alt: "Portrait of Hika, masterclass student" },
        },
        {
          quote:
            "Practical and well-organized. Easy to follow and put into practice. An accessible day-to-day tool for self-care. Highly recommended.",
          name: "Cristina",
          image: { src: "/images/202401-1.webp", alt: "Portrait of Cristina, masterclass student" },
        },
      ],
    },
    {
      type: "gallery",
      images: [
        { src: "/images/202603-29.webp", alt: "Participants practising together during a workshop" },
        { src: "/images/202510-chijpziazh890i0r5auvkyrn-ee_img_0ca14e62ce2534847f86c5170f79164d.webp", alt: "Participant photo from a BreathingCold review" },
        { src: "/images/202510-chijpziazh890i0r5auvkyrn-ee_img_a4576e7d3b5fa4eb7417744e6dcc1991.webp", alt: "Group session photo from a participant review" },
        { src: "/images/202510-chijpziazh890i0r5auvkyrn-ee_img_00da4f875047184a920da018d31d8ede.webp", alt: "Breathwork workshop moment from a Google review" },
        { src: "/images/202510-chijpziazh890i0r5auvkyrn-ee_img_ae1bdd94edebd9f845e3e4452857e5f9.webp", alt: "Community moment shared by a participant" },
      ],
    },
    {
      type: "cta",
      title: "Get started today. It's free.",
      text: "The 5-session masterclass is free, instead of US$125.",
      cta: { label: "Get free access", href: "/free-5-day-breathwork-online-course/" },
    },
  ],
};

export default page;
