import type { PageContent } from "../types";

const BUY = "https://breathingcoldbali.com/checkout/?add-to-cart=1111";

const page: PageContent = {
  slug: "breathwork-online-course",
  meta: {
    title: "Online Breathwork Course: Learn to Breathe for Healing",
    description:
      "An 11-week online breathwork journey with Alex Tsuk. Science-based techniques to heal, release stress and transform your daily life. $185 USD.",
  },
  hero: {
    title: "Breath Mastery: A Journey to Wellness",
    subtitle: "A powerful 11-week online journey into the breath, for beginners and experienced practitioners.",
    image: {
      src: "/images/202510-breathingcold-bali-facilitator-training-photo-where-you-see-people-laying-on-the-floor-having-a-profound-experience.-1.webp",
      alt: "People lying on the floor during a profound breathwork experience",
    },
    facts: [
      { label: "Duration", value: "11 weeks + bonus" },
      { label: "Format", value: "Online, self-paced" },
      { label: "Price", value: "$185 (was $485)" },
    ],
    ctas: [
      { label: "Get started today", href: BUY },
      { label: "Ask on WhatsApp", href: "https://api.whatsapp.com/send?phone=6281238177153" },
    ],
  },
  sections: [
    {
      type: "features",
      title: "The Essential Online Breathwork Training",
      items: [
        { title: "Weekly lessons", text: "Step-by-step videos, fun challenges and bonus content every week." },
        { title: "Private community", text: "Share the journey with like-minded humans in our Facebook group." },
        { title: "Live sessions with Alex", text: "Breathe together, ask questions and meet guest facilitators." },
      ],
      tone: "light",
    },
    {
      type: "split",
      title: "This training is for you if",
      bullets: [
        "You want to experience breathwork firsthand",
        "You feel overwhelmed and want effective solutions",
        "You want to reduce chronic pain and discomfort",
        "You want better sleep, digestion and regulation",
        "You're ready to overcome stress and find focus",
        "You crave a more purposeful life",
      ],
      image: { src: "/images/202306-8.webp", alt: "Alex Tsuk laughing with two course participants" },
      tone: "sand",
    },
    {
      type: "split",
      title: "A breath course that is really a listening course",
      body: [
        "Breathwork bypasses the mind to reach the true self that lives in the body.",
        "Having welcomed over 6,000 participants and mentored nearly 400 facilitators, I share the practical tools to live fully.",
      ],
      image: { src: "/images/202112-alex-min.webp", alt: "Alex Tsuk, founder of BreathingCold Bali" },
      reverse: true,
      tone: "light",
    },
    {
      type: "steps",
      title: "Your 11-week journey",
      items: [
        { title: "Week 1 · Let's Breathe", text: "Why the breath matters and tools to shift limiting beliefs." },
        { title: "Week 2 · Just Breathe!", text: "Feel what the breath can do, plus integration and journaling." },
        { title: "Week 3 · Nose vs Mouth", text: "Practise safely, and tips to change your nights." },
        { title: "Week 4 · The Other Side", text: "Inhale, exhale, breath holds and shaking to release tension." },
        { title: "Week 5 · The BreathingCold Method", text: "The science of a morning routine and post-breathwork self-care." },
        { title: "Week 6 · Change Your Mind", text: "Brainwaves and coherent breathing to reduce stress." },
        { title: "Week 7 · Types of Breathwork", text: "Breathing more or less, plus box breathing." },
        { title: "Week 8 · Swiss Army Knife", text: "Breathe into the state you want, and Coffee Breath." },
        { title: "Week 9 · CO2 Tolerance", text: "Performance, mental health and the Oxygen Advantage exercise." },
        { title: "Week 10 · All About Stress", text: "Shift your relationship with stress; alternate nostril breathing." },
        { title: "Week 11 · Trauma Healing", text: "Breath is a healer; practise the physiological sigh." },
        { label: "Bonus", title: "Ice Is the Answer", text: "Ice baths as a transformational tool and a 30-day challenge." },
      ],
      tone: "navy",
    },
    {
      type: "testimonials",
      title: "What our students say",
      items: [
        {
          quote:
            "This course isn't just about breathing techniques and science, it's also about showing up for yourself and loving yourself.",
          name: "Emi",
          image: { src: "/images/202303-screen-shot-2023-03-17-at-15.57.28.webp", alt: "Emi, online breathwork course student" },
        },
        {
          quote:
            "I was skeptical about an online course for something as experiential as breathwork, but it was immersive and engaging.",
          name: "Krish",
          image: { src: "/images/202303-screen-shot-2023-03-17-at-16.02.33.webp", alt: "Krish, online breathwork course student" },
        },
      ],
    },
    {
      type: "steps",
      title: "Join in 3 easy steps",
      items: [
        { title: "Purchase the course", text: "Pay by card or bank transfer, or apply for payment options." },
        { title: "Join our community", text: "Meet fellow breathworkers in our private Facebook group." },
        { title: "Begin the course", text: "Receive weekly content, assignments and learning bonuses." },
      ],
      tone: "sand",
    },
    {
      type: "pricing",
      title: "The investment",
      items: [
        {
          name: "Essential Online Breathwork Training",
          price: "$185 USD",
          note: "Instead of $485 USD",
          features: ["11 weekly modules + bonus week", "Live sessions with Alex", "Private community access", "Weekly emails with videos & challenges"],
          cta: { label: "Get started today", href: BUY },
          featured: true,
        },
      ],
    },
    { type: "video", title: "Not ready yet? Watch the free webinar", video: "youtube:vizrujkYd2k", poster: { src: "/images/202510-img-20200624-wa0024.webp", alt: "Alex Tsuk, host of the free webinar" } },
    {
      type: "cta",
      title: "It all begins with one breath",
      text: "You are in control, and you can change your life.",
      cta: { label: "Get started today", href: BUY },
      secondary: { label: "Facilitator training online", href: "/online/" },
      image: { src: "/images/202205-4-1.webp", alt: "Participants laughing together beside an ice bath" },
    },
  ],
};

export default page;
