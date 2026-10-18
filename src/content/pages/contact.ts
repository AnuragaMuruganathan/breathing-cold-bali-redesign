import type { PageContent } from "../types";

const WHATSAPP = "https://api.whatsapp.com/send?phone=6281238177153";

const page: PageContent = {
  slug: "contact",
  meta: {
    title: "Contact | BreathingCold Bali",
    description:
      "Get in touch with Alex Tsuk and BreathingCold Bali about breathwork retreats, facilitator trainings, online courses and private sessions.",
  },
  hero: {
    title: "Let's talk",
    subtitle: "Questions about a training, retreat or course? Alex will get back to you soon.",
    image: {
      src: "/images/202602-breathingcoldbali-alex-tsuk-facilitator-training-teacher-training-breathwork-training-transformation-2021-julien-l.-balmer-all-rights-reserved.webp",
      alt: "Alex Tsuk speaking to a facilitator training group in a garden pavilion in Bali",
    },
    ctas: [{ label: "Message on WhatsApp", href: WHATSAPP }],
  },
  sections: [
    { type: "contact" },
    {
      type: "split",
      title: "A path of transformation",
      body: [
        "\"I will show you a path of transformation, so that you can change the life of others.\" — Alex",
      ],
      bullets: ["Facilitator training in Bali", "Online facilitator training", "11-week online breathwork course", "Private retreats"],
      image: { src: "/images/202505-copy-of-dsc01671.webp", alt: "Alex Tsuk supporting a participant during a breathwork session", position: "object-top" },
      reverse: true,
      tone: "sand",
    },
    {
      type: "cta",
      title: "Not sure where to start?",
      text: "Explore the in-person facilitator training, or start online from anywhere.",
      cta: { label: "Facilitator training Bali", href: "/breathwork-facilitator-training-bali/" },
      secondary: { label: "Train online", href: "/online/" },
      image: { src: "/images/202602-4.webp", alt: "Participants seated in a breathwork circle" },
    },
  ],
};

export default page;
