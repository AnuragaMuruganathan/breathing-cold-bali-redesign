import type { PageContent } from "../types";
import { STATS } from "../site";

const INTAKE = "https://breathingcoldbali.com/online/#connect-us";

const page: PageContent = {
  slug: "online",
  meta: {
    title: "Online Breathwork Facilitator Training | BreathingCold",
    description:
      "GPBA-certified online training combining breathwork and cold exposure. 400 hours, self-paced, from $2,222. 534+ graduates. Book your intake call.",
  },
  hero: {
    title: "Facilitate from the heart, online",
    subtitle: "The full BreathingCold facilitator training, filmed live with a real group. Start from anywhere.",
    image: {
      src: "/images/202603-man-seated-doing-400h-breathwork-teacher-training-on-his-laptop-in-a-beautiful-space-with-lots-of-plants-around-him-he-has-his-hand-on-his-heart.webp",
      alt: "Man following the 400h online breathwork training on his laptop with a hand on his heart",
    },
    facts: [
      { label: "Format", value: "Self-paced online" },
      { label: "Duration", value: "Part 1 · 6 months" },
      { label: "Hours", value: "400h programme" },
      { label: "Price", value: "From $2,222 USD" },
      { label: "Certification", value: "GPBA" },
    ],
    ctas: [{ label: "Book your intake call", href: INTAKE }],
  },
  sections: [
    {
      type: "stats",
      items: [
        { value: STATS.graduates, label: "Certified graduates" },
        { value: STATS.reviews, label: "Five-star Google reviews" },
        { value: "7", label: "Modules" },
        { value: "170+", label: "Lessons" },
      ],
    },
    {
      type: "features",
      title: "What's included",
      items: [
        { title: "Self-paced, lifetime access", text: "Work through the modules on your own timeline." },
        { title: "6 x 1:1 sessions with Alex", text: "Direct mentorship built into the programme." },
        { title: "Live breathwork sessions", text: "Community, peer learning and integration support." },
        { title: "Ongoing access to Alex", text: "Mentorship continues beyond graduation." },
        { title: "Private cohort community", text: "Connection and peer support throughout." },
        { title: "International certification", text: "Internationally recognised certification upon completion." },
      ],
      image: {
        src: "/images/202603-breatwork-school-certified-by-the-global-professional-breathwork-breathingcold-bali.webp",
        alt: "Global Professional Breathwork Alliance certification badge",
        fit: "contain",
      },
      tone: "light",
    },
    {
      type: "split",
      title: "From Alex",
      body: [
        "For over a decade, the full BreathingCold training meant a flight to Bali. So I built the whole thing online: same curriculum, same depth.",
        "Filmed live with a real group in the room. You're not watching a lecture. You're sitting in the circle.",
      ],
      image: {
        src: "/images/202603-alex-breathwork-trainer-teacher-with-biological-model-of-throat-in-his-hands.webp",
        alt: "Alex Tsuk teaching breath anatomy with a model of the throat",
      },
      reverse: true,
      tone: "sand",
    },
    {
      type: "steps",
      title: "Modules",
      intro: "Each module builds on the last, guiding you step by step from foundation to mastery.",
      items: [
        { title: "Foundational values & mindsets", text: "Radical responsibility, integrity, authenticity and vulnerability." },
        { title: "Breath is work", text: "CO₂ tolerance, nasal breathing, retention, anatomy and Transformational Breath." },
        { title: "Cold exposure mastery", text: "Face fear, stay present in discomfort and co-regulate through challenge." },
        { title: "Conscious touch", text: "Trauma-informed, consent-based touch that deepens regulation and release." },
        { title: "Traumas & emotions", text: "Work in a trauma-informed way without re-traumatization." },
        { title: "Heartfelt connection", text: "Spaces where people feel seen, heard and met, not fixed." },
        { title: "Integration & embodiment", text: "Anchor breakthroughs into daily life so change lasts." },
      ],
      tone: "navy",
    },
    {
      type: "gallery",
      images: [
        { src: "/images/202603-28.webp", alt: "Facilitators in training guiding participants on mats" },
        { src: "/images/202603-27.webp", alt: "Participants lying in a circle around a flower mandala" },
        { src: "/images/202603-31.webp", alt: "Trainee smiling as she shares her drawings with the group" },
        { src: "/images/202603-29.webp", alt: "Facilitators in training offering hands-on support" },
        {
          src: "/images/202603-alex-tsuk-breathing-cold-facilitating-a-transformational-retreat-people-learn-breathwork-and-more-he-is-helping-someone-that-lies-down-on-a-yoga-mat.webp",
          alt: "Alex Tsuk supporting a participant lying on a yoga mat during a retreat",
        },
      ],
    },
    {
      type: "features",
      title: "The lost art of being human",
      intro: "Your most powerful tool isn't your protocol. It's your presence.",
      items: [
        { title: "Full-spectrum facilitation", text: "Breathwork, movement, circling, cold, somatics and heartfelt connection." },
        { title: "Presence over technique", text: "Attunement, emotional maturity, regulation and authentic leadership." },
        { title: "Active learning", text: "Practise throughout with direct feedback for 1:1 and group work." },
        { title: "Real safety", text: "Create psychological and physiological safety that transforms." },
      ],
      tone: "light",
    },
    {
      type: "testimonials",
      title: "From the training room to the world",
      items: [
        {
          quote:
            "I walked away from a career of over thirty years in restaurants and opened respirOspace almost as soon as I finished his program.",
          name: "Gianni Neiviller",
          role: "Founder of RespirOspace",
          image: { src: "/images/202510-gianni-graduate.webp", alt: "Gianni Neiviller, BreathingCold graduate" },
          video: "youtube:sXuNXmoM-jk",
        },
        { quote: "This course has been the BEST investment I've EVER made in myself.", name: "Loz" },
        {
          quote: "I will never thank you enough for this. The world needs to know about it!",
          name: "Prescilla",
        },
        {
          quote: "I did the art of being human breathwork from Alex, Breathingcoldbali, and it has changed my life.",
          name: "Monika",
        },
      ],
    },
    { type: "video", title: "Video testimonials", video: "youtube:cpDas4M1Nyk" },
    {
      type: "people",
      title: "Your trainers",
      items: [
        {
          name: "Alexandre Tsuk",
          role: "Founder & lead trainer",
          image: { src: "/images/202609-alex-tsuk-profile-picture-smiling.webp", alt: "Portrait of Alexandre Tsuk smiling", position: "object-[50%_18%]" },
        },
        {
          name: "Jonathan Matahi Lefevre",
          role: "Anatomy, fascia release & meditation",
          image: { src: "/images/202304-whatsapp-image-2023-04-11-at-19.08.51.webp", alt: "Portrait of trainer Jonathan Matahi Lefevre" },
        },
        {
          name: "Pau Castellsague",
          role: "Thai Yoga Massage & Osteopathy",
          image: { src: "/images/202605-559320290_18075131765325797_657258242417759412_n.webp", alt: "Portrait of trainer Pau Castellsague" },
        },
        {
          name: "Phill Hunt",
          role: "Health & human potential",
          image: { src: "/images/202506-pjil2.webp", alt: "Portrait of trainer Phill Hunt" },
        },
        {
          name: "Amasahara",
          role: "Voice Alchemy",
          image: { src: "/images/202509-2.webp", alt: "Portrait of trainer Amasahara" },
        },
      ],
    },
    {
      type: "split",
      title: "Who this is for",
      bullets: [
        "Aspiring facilitators seeking international certification",
        "Yoga teachers, coaches, therapists and bodyworkers",
        "Experienced facilitators raising safety and responsibility",
        "Practitioners committed to embodied leadership",
      ],
      image: {
        src: "/images/202605-alex-breathing-cold-facilitator-at-work-with-participant.webp",
        alt: "Alex facilitating a breathwork session with a participant",
      },
      tone: "light",
    },
    {
      type: "pricing",
      title: "Pricing",
      intro: "Not sure which path is right for you? Alex will walk you through your options on the intake call.",
      items: [
        {
          name: "Part 1 — Foundation",
          price: "$2,222 USD",
          note: "Self-paced · 6 months · Online",
          features: [
            "Full 400h curriculum (Part 1)",
            "6 x 1:1 sessions with Alex",
            "Live breathwork sessions",
            "Group cohort calls",
            "Private community access",
            "Lifetime module access",
          ],
          cta: { label: "Book your intake call", href: INTAKE },
          featured: true,
        },
      ],
    },
    {
      type: "faq",
      title: "FAQ",
      items: [
        { q: "Do I need prior breathwork experience?", a: "No. This training meets you where you are, whether complete beginner or experienced practitioner." },
        {
          q: "Can I facilitate professionally after this training?",
          a: "Yes. You'll receive full certification and practical experience to confidently guide individual and group sessions.",
        },
        { q: "What if I can't make all the live sessions?", a: "Sessions are recorded. However, live attendance is strongly encouraged for practice and feedback." },
        { q: "Is there a refund policy?", a: "Contact us to discuss. We want you fully committed and aligned before enrolling." },
        {
          q: "Can I join from anywhere in the world?",
          a: "Yes. The training is online with global participants. Live sessions are scheduled to accommodate multiple time zones.",
        },
        {
          q: "Is the online training enough to start facilitating?",
          a: "For many people, yes. For GPBA certification, Part 2 is an immersive training in Bali, followed if needed by Part 3: six months of mentorship and 40 practice sessions.",
        },
        {
          q: "How long does the training take?",
          a: "Part 1 takes 6 months at your own pace, supported by weekly live sessions and your 1:1 calls with Alex.",
        },
        {
          q: "How much does the training cost?",
          a: "Part 1 starts at $2,222 USD, including the full curriculum, 6 x 1:1 sessions with Alex, live breathwork sessions and group calls.",
        },
      ],
    },
    {
      type: "cta",
      title: "You don't need a flight to start",
      text: "Book an intake call and Alex will walk you through the full details and options.",
      cta: { label: "Book your intake call", href: INTAKE },
      secondary: { label: "In-person training in Bali", href: "/breathwork-facilitator-training-bali/" },
      image: {
        src: "/images/202602-3.webp",
        alt: "Alex speaking with facilitators in training",
      },
    },
  ],
};

export default page;
