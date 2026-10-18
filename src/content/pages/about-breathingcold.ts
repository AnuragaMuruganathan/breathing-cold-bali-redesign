import type { PageContent } from "../types";
import { STATS } from "../site";

const page: PageContent = {
  slug: "about-breathingcold",
  meta: {
    title: "About BreathingCold Bali | Alex Tsuk & the Method",
    description:
      "Meet Alex Tsuk and the BreathingCold method: breath, cold, movement and relationship to restore nervous system regulation and radical responsibility.",
  },
  hero: {
    title: "A Return to Human Aliveness",
    subtitle: "Breath, cold, movement and relationship to restore regulation, responsibility and emotional truth.",
    image: {
      src: "/images/202512-breathingcold-bali-about-alexandre-tsuk-.webp",
      alt: "BreathingCold Bali group celebrating at the edge of a pool surrounded by palm trees",
    },
    facts: [
      { label: "Founder", value: "Alexandre Tsuk" },
      { label: "Based in", value: "Ubud, Bali" },
      { label: "Participants", value: STATS.participants },
      { label: "Certification", value: "GPBA-certified school" },
    ],
    ctas: [
      { label: "Connect with us", href: "https://api.whatsapp.com/send?phone=6281238177153" },
      { label: "Facilitator training", href: "/breathwork-facilitator-training-bali/" },
    ],
  },
  sections: [
    {
      type: "split",
      title: "A human-centered school of transformation",
      body: [
        "BreathingCold restores the natural intelligence of the body, the breath and the heart through breathwork, cold exposure, movement and relational mastery.",
        "Every retreat, training or corporate immersion is held with precision, warmth and deep respect for the human experience.",
      ],
      image: {
        src: "/images/202511-breathingcold-bali-facilitator-training-photo-where-you-see-people-laying-on-the-floor-having-a-profound-experience.-1.webp",
        alt: "Participants lying on the floor during a deep breathwork journey in Bali",
      },
      tone: "light",
    },
    {
      type: "stats",
      items: [
        { value: STATS.participants, label: "Participants in our workshops" },
        { value: STATS.graduates, label: "Certified facilitators graduated" },
        { value: STATS.countries, label: "Countries reached" },
      ],
    },
    {
      type: "split",
      title: "Meet Alexandre",
      body: [
        "Ten years ago I was a shut-down businessman. My back had hurt for 25 years and I hadn't cried in three decades.",
        "All it took was ONE BREATH. Something frozen since childhood started to thaw, and I dedicated my life to the Breath.",
      ],
      bullets: [
        "Thousands of people guided in workshops",
        "Hundreds of facilitators trained",
        "Lives in Bali with his family",
      ],
      image: {
        src: "/images/202609-alex-tsuk-profile-picture-smiling.webp",
        alt: "Portrait of Alex Tsuk, founder of BreathingCold Bali, smiling", position: "object-[50%_18%]",
      },
      reverse: true,
      tone: "sand",
    },
    {
      type: "quote",
      quote: "I'm not a superhero, and I've stopped pretending to be one. Come as you are. That's the only requirement.",
      author: "Alexandre Tsuk",
      role: "Founder, BreathingCold Bali",
    },
    {
      type: "features",
      title: "The 4 pillars of BreathingCold",
      items: [
        { title: "Trauma & Regulation", text: "Restoring nervous system safety so the body can release what it holds." },
        { title: "Radical Responsibility", text: "Owning your experience and choices instead of waiting to be fixed." },
        { title: "Embodied Self-Love", text: "Meeting sensations and emotions with radical acceptance, not judgment." },
        { title: "Purpose & Alignment", text: "Purpose is no longer chased. It is remembered." },
      ],
      tone: "navy",
    },
    {
      type: "steps",
      title: "What we do",
      items: [
        { title: "Breathwork Training", text: "The breath as a tool for healing, clarity and emotional liberation." },
        { title: "Cold Exposure", text: "Guided ice baths for resilience, presence and nervous system strength." },
        { title: "Embodied Movement", text: "Reconnecting with the body, instincts and inner alignment." },
        { title: "Relational Work", text: "Deeper communication, trust and emotional honesty between humans." },
        { title: "Corporate Immersions", text: "Team spirit, unity and leadership through shared challenge." },
      ],
      image: {
        src: "/images/202510-breathwork-and-icebath-combined-facilitator-training-breathingcold-bali.webp",
        alt: "Breathwork and ice bath combined during a BreathingCold training in Bali",
      },
      tone: "light",
    },
    {
      type: "gallery",
      images: [
        {
          src: "/images/202602-breathingcoldbali-alex-tsuk-facilitator-training-teacher-training-breathwork-training-transformation-2021-julien-l.-balmer-all-rights-reserved.webp",
          alt: "Alex teaching a facilitator training group in a garden pavilion",
        },
        { src: "/images/202205-38.webp", alt: "Laughing group packed into an outdoor ice bath in Bali" },
        { src: "/images/202505-copy-of-dsc01671.webp", alt: "Alex supporting a participant during a breathwork session" },
        {
          src: "/images/202510-facilitator-training-in-india-or-bali-woman-is-facilitating-breathwork-participants.webp",
          alt: "A trainee facilitating breathwork for participants lying on mats",
        },
        { src: "/images/202109-25.webp", alt: "Alex Tsuk leading a joyful circle with raised hands in the Bali jungle" },
      ],
    },
    {
      type: "features",
      title: "What clients go home with",
      items: [
        { title: "Aliveness", text: "Renewed energy, vitality and inner spark." },
        { title: "Alignment", text: "Clarity in choices, values and direction." },
        { title: "Emotional Freedom", text: "Feeling without fear and breathing through challenges." },
        { title: "Coming Home to Self", text: "Reconnection with truth, intuition and inner safety." },
        { title: "Stronger Relationships", text: "More openness, honesty and compassion with others." },
        { title: "Team Spirit & Unity", text: "Trust, collaboration and shared purpose for corporate groups." },
      ],
      tone: "sand",
    },
    {
      type: "testimonials",
      title: "What people say",
      items: [
        {
          quote: "This course has been the BEST investment I've EVER made in myself. This course is magic.",
          name: "Loz",
          role: "Facilitator Training, Bali",
          image: { src: "/images/202510-loz-breathwork-facilitator-training-bali.webp", alt: "Loz, BreathingCold facilitator training graduate" },
        },
        {
          quote: "Through this training, I remembered who I am. It felt like years of therapy in three powerful weeks.",
          name: "Xenia",
          role: "Facilitator Training, Bali",
          image: {
            src: "/images/202510-xenia-did-the-facilitator-training-in-bali-seen-with-arms-leaning-on-knees-smiling-to-camera.webp",
            alt: "Xenia smiling, graduate of the Bali facilitator training",
          },
        },
      ],
    },
    {
      type: "cta",
      title: "Come as you are",
      text: "Start with a conversation. We'll help you find the right retreat, course or training.",
      cta: { label: "Connect on WhatsApp", href: "https://api.whatsapp.com/send?phone=6281238177153" },
      secondary: { label: "Watch testimonials", href: "https://www.youtube.com/@BreathingCold/shorts" },
      image: { src: "/images/202510-dsc00711.webp", alt: "BreathingCold community standing together in a rice field" },
    },
  ],
};

export default page;
