import type { PageContent } from "../types";

const CHECKOUT = "https://breathingcoldbali.com/checkout/?add-to-cart=1403";

const page: PageContent = {
  slug: "stress2strength",
  meta: {
    title: "Transform Stress into Strength | BreathingCold",
    description:
      "A 5-week journey of breathwork, authentic relating, somatic movement and cold baths with Alex Tsuk. Live weekly sessions plus the online course. US$28.",
  },
  hero: {
    title: "Transform stress into strength",
    subtitle: "A 5-week journey to reset your nervous system, build resilience and feel supported.",
    image: { src: "/images/202101-dsc05296-min-min.webp", alt: "BreathingCold group celebrating with arms raised in a Bali rice field" },
    video: "youtube:xB7Ij79lTNI",
    facts: [
      { label: "Duration", value: "5 weeks" },
      { label: "Live", value: "2 hours weekly" },
      { label: "Format", value: "Online + community" },
      { label: "Price", value: "US$28 (instead of US$125)" },
    ],
    ctas: [
      { label: "Join for US$28", href: CHECKOUT },
      { label: "Try the free masterclass", href: "/free-5-day-breathwork-online-course/" },
    ],
  },
  sections: [
    {
      type: "split",
      title: "Work with stress, not against it",
      tone: "light",
      image: { src: "/images/202205-4-1.webp", alt: "Alex joking with participants beside an ice bath in a tropical garden" },
      body: [
        "Stress can drain us or strengthen us. It can be a teacher, a motivator and a doorway to deeper self-awareness.",
        "Learn simple, safe and free tools to regulate your nervous system, release tension and reclaim your energy.",
      ],
    },
    {
      type: "features",
      title: "Five weeks, four practices",
      tone: "sand",
      items: [
        { title: "Breathwork", text: "A new practical technique every week." },
        { title: "Authentic Relating", text: "Open up to others in a safe, supportive space." },
        { title: "Conscious Somatic Movement", text: "Let the body release what it holds." },
        { title: "Cold Bath", text: "Build resilience through cold immersion." },
      ],
    },
    {
      type: "steps",
      title: "What's included",
      tone: "navy",
      items: [
        { title: "Weekly live sessions", text: "2 hours to breathe, share, ask questions and witness one another." },
        { title: "Unlimited course access", text: "The Breathingcold Online Course on Stress: videos and practices." },
        { title: "Weekly emails", text: "Step-by-step videos, fun challenges and bonus content." },
        { title: "Private community", text: "A caring Facebook group of like-minded breathworkers." },
      ],
    },
    {
      type: "features",
      title: "What you will gain",
      tone: "light",
      items: [
        { title: "Five breathing techniques", text: "To support you throughout the day." },
        { title: "Understanding stress", text: "Change your relationship to it." },
        { title: "Inner connection", text: "To your body, mind and soul." },
        { title: "Tools and hacks", text: "Amazing tools to improve your life." },
        { title: "Confidence", text: "Make tangible changes in your life." },
        { title: "Becoming limitless", text: "Make the breath your everyday tool for calm, focus and resilience." },
      ],
    },
    {
      type: "split",
      title: "This course is for you if",
      tone: "sand",
      reverse: true,
      image: { src: "/images/202603-28.webp", alt: "Participants breathing together during a workshop" },
      bullets: [
        "You feel overwhelmed and want effective solutions",
        "You want to prevent burnout and reduce chronic stress",
        "You want focus and clear decisions",
        "You want better sleep, digestion and a regulated nervous system",
        "You have a high-pressure job or demanding schedule",
      ],
    },
    {
      type: "testimonials",
      title: "What our students say",
      items: [
        {
          quote:
            "The online course allowed me to take my time and fully absorb the material. Alex shares from a very heartfull position. If you're questioning it, just do it!",
          name: "Guy",
          role: "Breathwork facilitator",
          image: { src: "/images/202303-guy.webp", alt: "Portrait of Guy, course participant" },
        },
        {
          quote:
            "Mini course for stress was really awesome. I've shared the technique with my daughter before bed, which really helped her calm down.",
          name: "Hika",
          image: { src: "/images/202401-2.webp", alt: "Portrait of Hika, course participant" },
        },
        {
          quote:
            "Practical and well-organized. Easy to follow and put into practice. Highly recommended — it's truly remarkable.",
          name: "Cristina",
          image: { src: "/images/202401-1.webp", alt: "Portrait of Cristina, course participant" },
        },
      ],
    },
    {
      type: "steps",
      title: "Join in 3 easy steps",
      tone: "navy",
      items: [
        { title: "Purchase the course", text: "Pay by card or bank transfer. Payment options available." },
        { title: "Join our community", text: "Meet fellow breathworkers in our private Facebook group." },
        { title: "Begin the course", text: "Receive weekly content, assignments and learning bonuses." },
      ],
    },
    {
      type: "pricing",
      title: "Get started today",
      items: [
        {
          name: "Stress Mastery Breathwork Training",
          price: "US$28",
          note: "Instead of US$125",
          featured: true,
          features: [
            "5 weeks of live 2-hour sessions",
            "Unlimited access to the Online Course on Stress",
            "Weekly videos, challenges and bonuses",
            "Private Facebook community",
          ],
          cta: { label: "Sign up today", href: CHECKOUT },
        },
      ],
    },
    {
      type: "people",
      title: "Your facilitator",
      items: [
        {
          name: "Alex Tsuk",
          role: "Founder, BreathingCold",
          bio: "Guiding breathwork, ice baths and authentic relating is my passion. My intention: to help you in your everyday struggle with stress.",
          image: { src: "/images/202112-alex-min.webp", alt: "Alex Tsuk smiling, holding an anatomical model of the airways" },
        },
      ],
    },
    {
      type: "video",
      title: "Not ready yet? Watch the free webinar",
      video: "youtube:vizrujkYd2k",
      poster: { src: "/images/202510-img-20200624-wa0024.webp", alt: "Alex Tsuk, host of the free webinar" },
    },
    {
      type: "cta",
      title: "It all begins with one breath",
      text: "Join the 5-week Stress to Strength journey for US$28.",
      cta: { label: "Get started today", href: CHECKOUT },
      secondary: { label: "Try the free masterclass", href: "/free-5-day-breathwork-online-course/" },
    },
  ],
};

export default page;
