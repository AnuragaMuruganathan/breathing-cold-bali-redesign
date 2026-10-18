import type { PageContent } from "../types";
import { STATS } from "../site";

const page: PageContent = {
  slug: "limitedless-2021-x",
  meta: {
    title: "Breathwork, Ice Bath & Authentic Connection | Bali",
    description:
      "BreathingCold combines breathwork, ice baths and authentic connection to help you come home to yourself. Facilitator training, retreats and online courses.",
  },
  hero: {
    title: "Awaken the leader within",
    subtitle: "Become part of a movement inspiring conscious change.",
    image: {
      src: "/images/202205-4-1.webp",
      alt: "Participants laughing together beside an ice bath in Bali",
    },
    ctas: [
      { label: "Facilitator training", href: "/breathwork-facilitator-training-bali/" },
      { label: "Retreats & online", href: "/online/" },
    ],
  },
  sections: [
    {
      type: "split",
      title: "The lost art of being human",
      tone: "light",
      image: {
        src: "/images/202602-2.webp",
        alt: "Alexandre laughing with participants during a session",
      },
      body: [
        "There's a path back to what matters most: aliveness, presence, authentic expression. It begins when we meet ourselves with curiosity and compassion.",
        "We gather in circles to witness each other and practise radical responsibility. If this resonates with you — welcome home.",
      ],
    },
    {
      type: "split",
      title: "Meet Alexandre",
      tone: "navy",
      reverse: true,
      image: { src: "/images/202610-alex-web.webp", alt: "Alex Tsuk laughing, seated on a chest-freezer ice bath", position: "object-top" },
      body: [
        "Ten years ago I was a shut-down businessman who hadn't cried in three decades. I went to a breathwork session mostly to prove a point.",
        "All it took was ONE BREATH. I live in Bali now. Come as you are. That's the only requirement.",
      ],
      cta: { label: "Read Alex's story", href: "/about-breathingcold/" },
    },
    {
      type: "stats",
      items: [
        { value: STATS.participants, label: "Participants in our workshops" },
        { value: STATS.graduates, label: "Certified facilitators graduated" },
        { value: STATS.countries, label: "Countries" },
      ],
    },
    {
      type: "pricing",
      title: "Choose your path",
      items: [
        {
          name: "Transformational Facilitator Training Bali",
          price: "From $3,480",
          note: "3 weeks in Bali · Nov 15 – Dec 4",
          featured: true,
          features: [
            "GPBA certification",
            "Breathwork, ice baths and trauma-informed healing",
            "Work on your own healing while you train",
          ],
          cta: { label: "More info", href: "/breathwork-facilitator-training-bali/" },
        },
        {
          name: "Online Facilitator Training",
          price: "From $2,222",
          note: "Online, GPBA certified · at your pace",
          features: [
            "Guide groups and 1-on-1 sessions",
            "Breathwork, ice baths and trauma-informed healing",
            "Build a meaningful career in wellness",
          ],
          cta: { label: "More info", href: "/online/" },
        },
        {
          name: "11-Week Journey into the Breath",
          price: "$185",
          note: "11 weeks online · at your own pace",
          features: [
            "Guided online journey, from anywhere",
            "Practical techniques",
            "A community walking the path with you",
          ],
          cta: { label: "More info", href: "/breathwork-online-course/" },
        },
      ],
    },
    {
      type: "dates",
      title: "Upcoming experiences",
      items: [
        {
          date: "Nov 8/9",
          place: "Bali",
          note: "2-day retreat: Experience the Lost Art of Being Human",
          cta: { label: "More info", href: "/breathwork_icebath_experience/" },
        },
        {
          date: "Nov 15 – Dec 4",
          place: "Bali",
          note: "3-week Transformational Breathwork Facilitator Training",
          cta: { label: "More info", href: "/breathwork-facilitator-training-bali/" },
        },
        {
          date: "Jan 17 – 24",
          place: "Bali",
          note: "7-day retreat",
          cta: { label: "More info", href: "/7-jours-retraites-metamorphose-margaux-alexandre/" },
        },
        {
          date: "Feb 20 – 27",
          place: "Bali (French)",
          note: "7-day retreat in French",
          cta: { label: "More info", href: "/7-jours-retraites-metamorphose-margaux-alexandre/" },
        },
      ],
    },
    {
      type: "gallery",
      images: [
        { src: "/images/202609-group-of-breathwork-retreat-ubud-bali-with-breathingcold.webp", alt: "Group on a BreathingCold breathwork retreat in Ubud, Bali" },
        { src: "/images/202510-icebath-legs-in-ice-cubes-for-breathingcoldbali.webp", alt: "Legs submerged in an ice bath full of ice cubes" },
        { src: "/images/202302-bw16.webp", alt: "Small group breathing together in a golden meadow" },
        { src: "/images/202510-breathingcoldbali-enlightened-woman.webp", alt: "Woman glowing after a breathwork session" },
        { src: "/images/202509-whatsapp-image-2025-09-03-at-11.31.12-1.webp", alt: "Alexandre hugging participants after a session" },
        { src: "/images/202606-landscape-1.webp", alt: "Misty Bali rice terraces at sunrise" },
      ],
    },
    {
      type: "testimonials",
      title: "From the training room to the world",
      items: [
        {
          quote:
            "Thank you Alex for showing me the way! Doors have opened that I did not even know were there thanks to you. I am truly grateful today!",
          name: "Gianni Neiviller",
          role: "Founder of RespirOspace",
          image: { src: "/images/202510-gianni-graduate.webp", alt: "Gianni, BreathingCold facilitator graduate" },
          video: "youtube:sXuNXmoM-jk",
        },
        {
          quote:
            "It just changed me. It is one of the best things that happened to me. Now I know how to breathe. I come back home a new person.",
          name: "Sonakshi",
          role: "Founder, HOLA",
          image: {
            src: "/images/202510-sonakshi-with-microphone-in-hand-explaining-while-seated-on-floor.webp",
            alt: "Sonakshi speaking with a microphone while seated on the floor",
          },
          video: "youtube:aEhdPwM4X3g",
        },
      ],
    },
    {
      type: "features",
      title: "The Monday Ritual online",
      intro: "Let's breathe together on Mondays. A 2-hour session guided by a BreathingCold graduate.",
      tone: "sand",
      image: {
        src: "/images/202609-prepare-for-a-breathwork-session-eye-mask-yogamat.webp",
        alt: "Yoga mat and eye mask ready for an online breathwork session at home",
      },
      items: [
        { title: "Every Monday", text: "18:00 Bali time / 12:00 CET (Paris)." },
        { title: "Regulate and reset", text: "Reduce stress and build calm, clarity and emotional resilience." },
        { title: "Deeper connection", text: "Unlock trapped emotions and connect to yourself and others." },
      ],
    },
    {
      type: "faq",
      title: "FAQ",
      items: [
        {
          q: "What makes BreathingCold's certification different?",
          a: "BreathingCold is GPBA-certified, with 534+ graduates across 40+ countries. The method integrates nervous system science, IFS-informed parts work, Circling, Authentic Relating and cold exposure.",
        },
        {
          q: "What can I do with a facilitator certification?",
          a: "Lead your own sessions, retreats and workshops, add breathwork and cold exposure to coaching, yoga or therapy, or build a facilitation business. Ongoing mentoring is included.",
        },
        {
          q: "Should I train in person in Bali or online?",
          a: "The in-person immersion is a hands-on three-week experience in Bali. Online is a six-month deep dive or a self-paced 400-hour certification. Most graduates do one, then add the other.",
        },
        {
          q: "Do I need any experience to join?",
          a: "No specific background is required. Graduates range from complete beginners to yoga teachers, coaches and therapists. The common thread is a genuine wish to facilitate from the heart.",
        },
        {
          q: "Is breathwork and cold exposure safe, and who should avoid it?",
          a: "Yes, with proper guidance and a strong safety framework. Cardiovascular issues, pregnancy, epilepsy and mental conditions require caution or medical clearance first.",
        },
        {
          q: "Is there ongoing support after the training?",
          a: "Yes. Graduates stay connected through weekly live offerings, Q&A sessions and a network of practitioners across 40+ countries.",
        },
      ],
    },
    {
      type: "cta",
      title: "Breathe with us on Monday",
      text: "Every Monday, 18:00 Bali time / 12:00 Paris. 2 hours online.",
      cta: { label: "Register on Zoom", href: "https://us06web.zoom.us/meeting/register/2uLVfb0TTpeWf_WwQTKiyw#/registration" },
      secondary: { label: "Explore facilitator training", href: "/breathwork-facilitator-training-bali/" },
      image: {
        src: "/images/202510-tranformative-jhourney-breathing-cold-bali-woman-looks-enlightened-and-is-in-nature.webp",
        alt: "Woman in nature looking peaceful after a transformative journey",
      },
    },
  ],
};

export default page;
