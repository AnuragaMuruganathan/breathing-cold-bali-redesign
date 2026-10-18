import type { PageContent } from "../types";

const SIGNUP = "https://breathingcoldbali.com/free-5-day-breathwork-online-course/";

const page: PageContent = {
  slug: "free-5-day-breathwork-online-course",
  meta: {
    title: "Free 5-Day Breathwork Online Course | BreathingCold",
    description:
      "Free 5-day breathwork online course with 12 videos and practical sheets to conquer stress or start breathwork with Alexandre Tsuk.",
  },
  hero: {
    title: "Free 5-day breathwork masterclass",
    subtitle: "Conquer stress. One breathwork email a day for five days, guided by Alexandre Tsuk.",
    image: {
      src: "/images/202603-30.webp",
      alt: "Participants walking a jungle path together in Bali",
    },
    facts: [
      { label: "Duration", value: "5 days" },
      { label: "Includes", value: "12 videos" },
      { label: "Format", value: "Daily email" },
      { label: "Price", value: "Free" },
    ],
    ctas: [
      { label: "Get free access", href: SIGNUP },
    ],
  },
  sections: [
    {
      type: "steps",
      title: "How it works",
      tone: "light",
      items: [
        { title: "Sign up with your email", text: "It takes seconds and costs nothing." },
        { title: "Check your mailbox", text: "A new breathwork email arrives each day for 5 days." },
        { title: "Breathe along", text: "Watch, practise and feel the shift at your own pace." },
      ],
    },
    {
      type: "features",
      title: "What's included",
      tone: "sand",
      items: [
        { title: "12 videos", text: "Explanation and guided practice for every technique." },
        { title: "Step-by-step plans", text: "Exercises to master your breath day by day." },
        { title: "Practical sheets", text: "Keep the tools close long after the five days." },
      ],
    },
    {
      type: "split",
      title: "Calm and balance in five sessions",
      tone: "navy",
      image: {
        src: "/images/202306-6.webp",
        alt: "Group making heart shapes with their hands in a rice field",
      },
      body: [
        "Find calm and balance through five breathwork sessions guided and explained by Alexandre Tsuk.",
        "Let us know how you feel afterwards! Stay human — be cool!",
      ],
      cta: { label: "Get free access", href: SIGNUP },
    },
    {
      type: "gallery",
      images: [
        { src: "/images/202603-28.webp", alt: "Participants breathing together during a workshop" },
        { src: "/images/202510-chijpziazh890i0r5auvkyrn-ee_img_0ca14e62ce2534847f86c5170f79164d.webp", alt: "Participant photo from a BreathingCold review" },
        { src: "/images/202510-chijpziazh890i0r5auvkyrn-ee_img_947d096d526690a0e4948f04513c8b85.webp", alt: "Workshop moment shared by a BreathingCold participant" },
        { src: "/images/202510-chijpziazh890i0r5auvkyrn-ee_img_d2aa1f53fb2f92e1561f5a488ea94c30.webp", alt: "Breathwork session photo from a participant review" },
        { src: "/images/202510-chijpziazh890i0r5auvkyrn-ee_img_a88a146b217aed95101c52229022bfa2.webp", alt: "Community photo shared in a Google review" },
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
      type: "cta",
      title: "Your breathwork journey starts today",
      text: "Free. Five days. Twelve videos.",
      cta: { label: "Get free access", href: SIGNUP },
    },
  ],
};

export default page;
