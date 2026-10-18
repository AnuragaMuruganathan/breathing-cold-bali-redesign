import type { PageContent } from "../types";

const BOOK = "https://breathingcoldbali.com/breathwork-facilitator-training-bali/#connect-us";
const WHATSAPP = "https://api.whatsapp.com/send?phone=6281238177153";

const page: PageContent = {
  slug: "breathwork-facilitator-training-bali",
  meta: {
    title: "Breathwork Facilitator Training Bali | BreathingCold",
    description:
      "Transformational 3-week breathwork and ice bath facilitator training in Ubud, Bali. GPBA-certified. Personal transformation, clarity and healing.",
  },
  hero: {
    title: "Breathwork Facilitator Training Bali",
    subtitle: "Guide others through breath, cold and embodiment, transforming wounds into gifts.",
    image: {
      src: "/images/202510-breathwork-facilitator-group-with-training-with-alexandre-tsuk-under-a-river-in-bali-or-india.webp",
      alt: "Breathwork facilitator training group with Alexandre Tsuk by a river in Bali",
    },
    facts: [
      { label: "Duration", value: "3 weeks" },
      { label: "Next starts", value: "Nov 15 · Jan 17" },
      { label: "Location", value: "Ubud, Bali" },
      { label: "Price", value: "From $3,480 USD" },
      { label: "Certification", value: "GPBA" },
    ],
    ctas: [
      { label: "Book your spot", href: BOOK },
      { label: "Ask on WhatsApp", href: WHATSAPP },
    ],
  },
  sections: [
    {
      type: "dates",
      title: "Upcoming trainings",
      items: [
        { date: "Nov 15 – Dec 4", place: "Ubud, Bali", note: "3 weeks · in person", cta: { label: "Book your spot", href: BOOK } },
        { date: "Jan 17 – Feb 5", place: "Ubud, Bali", note: "3 weeks · in person", cta: { label: "Book your spot", href: BOOK } },
      ],
    },
    {
      type: "split",
      title: "Who this is for",
      bullets: [
        "Aspiring facilitators building a certified healing practice",
        "Transformation seekers wanting profound tools for themselves",
        "Facilitation is optional: come for your own healing",
      ],
      image: {
        src: "/images/202510-breathingcoldbali-facilitator-training-in-india-or-bali-all-participants-stand-in-a-ricefield-lookling-alive-and-happy.webp",
        alt: "Facilitator training group standing together in a rice field",
      },
      tone: "light",
    },
    {
      type: "features",
      title: "What makes this training different",
      intro: "The tools, techniques and real experience to develop your own practice and facilitate with confidence.",
      items: [
        { title: "Comprehensive approach", text: "Breath, cold, somatics and authentic connection, at every level of transformation." },
        { title: "Facilitating from the heart", text: "Authenticity, radical responsibility and community, not scripts or masks." },
        { title: "Real-world experience", text: "Live feedback throughout. Leave ready to guide 1:1 and group sessions." },
        { title: "Ongoing support", text: "Join 534+ certified facilitators, lifetime materials and continued mentorship." },
      ],
      tone: "navy",
    },
    {
      type: "steps",
      title: "Module overview",
      items: [
        { title: "Sanctuary of Self", text: "Release suppressed emotions and reconnect with your authentic Self." },
        { title: "The BreathingCold Method", text: "Breath physiology, CO2 balance, safety, technique and integration." },
        { title: "Trauma-informed facilitation", text: "Safe spaces, emotional releases, ethics and boundaries." },
        { title: "Group & advanced practices", text: "Group dynamics, sound, guided imagery, touch and movement." },
        { title: "Integration & certification", text: "Supervised practice, a final assessed session and closing ceremony." },
      ],
      image: {
        src: "/images/202603-alex-trainer-facilitator-training-online-with-real-examples.webp",
        alt: "Alex teaching facilitation with real examples in the training hall",
      },
      tone: "light",
    },
    {
      type: "split",
      title: "Meet Alexandre",
      body: [
        "A once shut-down businessman who hadn't cried in thirty years, until one breath changed everything.",
        "He has guided thousands in workshops and trained hundreds of facilitators, including the therapist who sent him to his first session.",
      ],
      image: { src: "/images/202610-alex-web.webp", alt: "Alex Tsuk laughing, seated on a chest-freezer ice bath", position: "object-top" },
      reverse: true,
      tone: "sand",
    },
    {
      type: "gallery",
      images: [
        { src: "/images/202602-4.webp", alt: "Trainees seated in a circle during a facilitation practicum" },
        { src: "/images/202510-b6a0958-1.webp", alt: "Alex demonstrating hands-on support with a trainee" },
        { src: "/images/202602-3.webp", alt: "Alex speaking with trainees in the training hall", position: "object-[82%_center]" },
        { src: "/images/202302-15.webp", alt: "Trainees practising supportive touch in pairs" },
        { src: "/images/202602-20.webp", alt: "Morning movement practice during the training" },
      ],
    },
    {
      type: "testimonials",
      title: "What our students say",
      items: [
        {
          quote:
            "This course has been the BEST investment I've EVER made in myself. It gave me permission to drop my mask and be fully seen.",
          name: "Loz",
          role: "Facilitator Training, Bali",
          image: { src: "/images/202510-loz-breathwork-facilitator-training-bali.webp", alt: "Loz, graduate of the Bali facilitator training" },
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
      type: "people",
      title: "Amazing trainers",
      items: [
        {
          name: "Alexandre Tsuk",
          role: "Founder & lead trainer",
          bio: "Ten years of guiding breathwork and ice baths; has trained 534+ facilitators across 40+ countries.",
          image: { src: "/images/202609-alex-tsuk-profile-picture-smiling.webp", alt: "Portrait of Alexandre Tsuk smiling", position: "object-[50%_18%]" },
        },
        {
          name: "Jonathan Matahi Lefevre",
          role: "Anatomy, fascia release & meditation",
          bio: "Blends Western science with Eastern spirituality; trained in shiatsu and osteopathy in Tokyo, San Diego and London.",
          image: { src: "/images/202304-whatsapp-image-2023-04-11-at-19.08.51.webp", alt: "Portrait of trainer Jonathan Matahi Lefevre" },
        },
        {
          name: "Pau Castellsague",
          role: "Thai Yoga Massage & Osteopathy",
          bio: "Authorized Sunshine Network teacher and licensed osteopath from the Swiss International College of Osteopathy.",
          image: { src: "/images/202605-559320290_18075131765325797_657258242417759412_n.webp", alt: "Portrait of trainer Pau Castellsague" },
        },
      ],
    },
    {
      type: "pricing",
      title: "Investment",
      intro: "Enrolment is limited. 7.30am to 5.30pm, one day off per week. Accommodation not included.",
      items: [
        {
          name: "Early Bird",
          price: "$3,480 USD",
          note: "First 6 spots only",
          features: ["Full 3-week Metamorphosis training", "GPBA certification", "Lifetime access to materials"],
          cta: { label: "Book your spot", href: BOOK },
          featured: true,
        },
        {
          name: "Metamorphosis",
          price: "$3,980 USD",
          note: "One-time payment",
          features: ["Payment plan available", "Discount for locals", "$500 USD non-refundable deposit"],
          cta: { label: "Book your spot", href: BOOK },
        },
      ],
    },
    {
      type: "features",
      title: "Specials & considerations",
      items: [
        { title: "Learn with a friend", text: "10% off the normal price when you join with a friend." },
        { title: "Payment plans", text: "Not in a position to pay now? Get in touch and we'll work it out." },
        { title: "Full scholarship", text: "One place for someone actively working with refugees or prisoners." },
      ],
      tone: "sand",
    },
    {
      type: "cta",
      title: "Your journey begins in Ubud",
      text: "There is no more profitable investment than investing in yourself. Secure your spot now.",
      cta: { label: "Book your spot", href: BOOK },
      secondary: { label: "Watch testimonials", href: "https://www.youtube.com/@BreathingCold/shorts" },
      image: {
        src: "/images/202205-38.webp",
        alt: "Training group laughing together in an outdoor ice bath",
      },
    },
  ],
};

export default page;
