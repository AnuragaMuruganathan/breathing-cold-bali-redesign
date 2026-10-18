import type { PageContent } from "../types";
import { contact } from "../site";

const page: PageContent = {
  slug: "online-thank-you",
  meta: {
    title: "Thank You | BreathingCold Online",
    description: "Thank you for joining BreathingCold online. Check your inbox for access details and keep breathing with our weekly live sessions.",
  },
  hero: {
    title: "Thank you, welcome in",
    subtitle: "Your registration is confirmed. Your breathwork journey has started.",
    image: {
      src: "/images/202603-man-seated-doing-400h-breathwork-teacher-training-on-his-laptop-in-a-beautiful-space-with-lots-of-plants-around-him-he-has-his-hand-on-his-heart.webp",
      alt: "Student following the online training at home, hand on heart",
    },
    ctas: [
      { label: "Message us on WhatsApp", href: contact.whatsappUrl },
      { label: "Back to home", href: "/" },
    ],
  },
  sections: [
    {
      type: "steps",
      title: "What happens next",
      tone: "sand",
      items: [
        { title: "Check your inbox", text: "Your access details and links arrive by email." },
        { title: "Set up your space", text: "A quiet room, a mat, a blanket and headphones." },
        { title: "Breathe with the community", text: "Join a live session to practise together." },
      ],
    },
    {
      type: "cta",
      title: "Breathe with us every Monday",
      text: "The Monday Ritual: a 2-hour online session, 18:00 Bali time / 12:00 Paris.",
      cta: { label: "Register on Zoom", href: "https://us06web.zoom.us/meeting/register/2uLVfb0TTpeWf_WwQTKiyw#/registration" },
      secondary: { label: "Explore online training", href: "/online/" },
      image: { src: "/images/202609-waterfall-in-ubud-bali.webp", alt: "Waterfall in the jungle near Ubud, Bali" },
    },
  ],
};

export default page;
