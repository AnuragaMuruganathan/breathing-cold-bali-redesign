import type { PageContent } from "../types";
import { STATS } from "../site";

const page: PageContent = {
  slug: "breathwork_icebath_experience",
  meta: {
    title: "2-Day Breathwork & Ice Bath Retreat in Ubud, Bali",
    description:
      "Two immersive days of breathwork, ice bath and authentic connection in Ubud, Bali with Alex Tsuk. Nov 8/9 and Dec 6/7. US$ 345, vegan lunches included.",
  },
  hero: {
    title: "2-Day Breathwork Retreat Bali",
    subtitle: "Breath works. Ice bath works. Connection heals. Two days within your Self.",
    image: {
      src: "/images/202602-19.webp",
      alt: "Retreat participants celebrating together in a Bali rice field",
    },
    facts: [
      { label: "Duration", value: "2 days" },
      { label: "Dates", value: "Nov 8/9 · Dec 6/7" },
      { label: "Location", value: "Ubud, Bali" },
      { label: "Price", value: "US$ 345" },
    ],
    ctas: [
      { label: "Book your spot", href: "/contact/" },
      { label: "Chat on WhatsApp", href: "https://api.whatsapp.com/send?phone=6281238177153" },
    ],
  },
  sections: [
    {
      type: "stats",
      items: [
        { value: STATS.reviews, label: "Five-star Google reviews" },
        { value: STATS.graduates, label: "Certified graduates" },
        { value: STATS.rating, label: "Average Google rating" },
      ],
    },
    {
      type: "split",
      title: "Become the author of your life",
      body: [
        "Breathwork is the new yoga. Ice bath is the ultimate self-care ritual. Authentic Relating and Circling transform every relationship.",
        "You'll join a tribe of fellow seekers who support you every step of the way. So what are you breathing for?",
      ],
      image: { src: "/images/202306-7.webp", alt: "Participants during a breathwork experience in Bali" },
      tone: "light",
    },
    {
      type: "features",
      title: "For you if you're ready to",
      items: [
        { title: "Let go of control", text: "Release patterns and protective layers that no longer serve you." },
        { title: "Reconnect", text: "With your body, your breath and your inner wisdom." },
        { title: "Reset your nervous system", text: "Through breath and cold exposure." },
        { title: "Release stored stress", text: "Tension and unprocessed emotion, finally moving." },
        { title: "Feel fully alive", text: "Remember the joy of being here." },
      ],
      tone: "sand",
    },
    {
      type: "steps",
      title: "What's waiting for you",
      items: [
        { title: "Guided breathwork journeys", text: "Each day begins with breathwork to unlock emotion and bring clarity." },
        { title: "Cold bath therapy", text: "Use the cold as a mirror to meet your edges and move through fear." },
        { title: "Integration circles", text: "Authentic Relating and Circling — witness others and be deeply seen." },
        { title: "Embodied movement", text: "Sound, intuitive movement and somatic awareness to anchor breakthroughs." },
        { title: "Rest in nature", text: "Rice fields, vibrant plant-based meals and space to journal." },
        { title: "Sacred ceremonies", text: "Elemental rituals honouring the spirit of Bali." },
        { title: "Deep inner clarity", text: "Understand your patterns and triggers, with tools to move forward." },
      ],
      tone: "navy",
    },
    {
      type: "gallery",
      images: [
        {
          src: "/images/202510-breathingcoldbali-facilitator-training-in-india-or-bali-all-participants-stand-in-a-ricefield-lookling-alive-and-happy.webp",
          alt: "Participants standing in a rice field, looking alive and happy",
        },
        {
          src: "/images/202205-38.webp",
          alt: "Retreat group laughing together in the ice bath",
        },
        {
          src: "/images/202605-breathingcoldbali-participants-in-a-river-close-to-a-waterfall-arms-wide-open-looking-happy-and-transformed.webp",
          alt: "Participants in a river near a waterfall with arms wide open",
        },
        { src: "/images/202306-9.webp", alt: "Participants laughing in the ice bath" },
      ],
    },
    {
      type: "split",
      title: "Why this experience, why now?",
      body: [
        "Your nervous system is your compass. Your breath is your bridge. Your body holds the wisdom to transform everything.",
        "This isn't just a retreat. It's a return — to your truth, your strength, your wholeness.",
      ],
      image: {
        src: "/images/202302-breathing-cold-in-1-7.webp",
        alt: "Retreat group celebrating together after the ice bath",
      },
      reverse: true,
      tone: "light",
      cta: { label: "Book your spot", href: "/contact/" },
    },
    {
      type: "people",
      title: "Meet Alexandre",
      items: [
        {
          name: "Alex Tsuk",
          role: "Founder, BreathingCold",
          bio: "A shut-down businessman who hadn't cried in thirty years — until one breath changed everything. He has since trained hundreds of facilitators.",
          image: { src: "/images/202609-alex-tsuk-profile-picture-smiling.webp", alt: "Alex Tsuk smiling", position: "object-[50%_18%]" },
        },
      ],
    },
    {
      type: "testimonials",
      title: "What participants say",
      items: [
        { quote: "Taking this decision was one of the best things I did for myself. I feel like a new person now.", name: "Hika" },
        { quote: "What three months of classical in-clinic therapy couldn't do, Alex did within just five days.", name: "Jan Berndt" },
        { quote: "His sessions are deep, safe and truly transformative. I felt welcomed, seen and fully supported.", name: "Angelo" },
        { quote: "Alex held such a safe space for me to be vulnerable. I can't recommend working with him enough.", name: "Kaz Murata" },
      ],
    },
    {
      type: "pricing",
      title: "Investment",
      items: [
        {
          name: "Complete program",
          price: "US$ 345",
          note: "One-time payment. 50% non-refundable deposit to confirm. Accommodation not included.",
          features: ["2 full days, 8:30am–5:30pm", "Breathwork, ice bath and circles", "Delicious vegan lunches included"],
          cta: { label: "Book your spot", href: "/contact/" },
          featured: true,
        },
      ],
    },
    {
      type: "dates",
      title: "Upcoming dates",
      items: [
        { date: "Nov 8/9", place: "Ubud, Bali", cta: { label: "Book", href: "/contact/" } },
        { date: "Dec 6/7", place: "Ubud, Bali", cta: { label: "Book", href: "/contact/" } },
      ],
    },
    {
      type: "cta",
      title: "The call is here",
      text: "Join us in Bali for 2 unforgettable days of transformation, embodiment and self-discovery.",
      cta: { label: "Book your spot", href: "/contact/" },
      secondary: { label: "Watch testimonials", href: "https://www.youtube.com/watch?v=9mEkgQhDahk" },
      image: {
        src: "/images/202609-waterfall-in-ubud-bali.webp",
        alt: "Waterfall in the jungle near Ubud",
      },
    },
  ],
};

export default page;
