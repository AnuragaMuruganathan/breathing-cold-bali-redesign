import type { PageContent } from "../types";
import { contact } from "../site";

const page: PageContent = {
  slug: "bali-thank-you",
  meta: {
    title: "Thank You | BreathingCold Bali",
    description: "Thank you for booking with BreathingCold in Bali. Here is what happens next, and how to keep breathing with us until we meet.",
  },
  hero: {
    title: "Thank you, see you in Bali",
    subtitle: "Your booking is received. We can't wait to breathe with you.",
    image: {
      src: "/images/202606-river-in-bali-for-breathingcold-bali.webp",
      alt: "Jungle river near Ubud, Bali",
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
        { title: "Check your inbox", text: "Your confirmation and details are on their way by email." },
        { title: "Prepare your trip", text: "Plan your stay in Bali and arrive rested." },
        { title: "Start breathing now", text: "Join our Monday online session before you arrive." },
      ],
    },
    {
      type: "cta",
      title: "Breathe with us every Monday",
      text: "The Monday Ritual: a 2-hour online session, 18:00 Bali time / 12:00 Paris.",
      cta: { label: "Register on Zoom", href: "https://us06web.zoom.us/meeting/register/2uLVfb0TTpeWf_WwQTKiyw#/registration" },
      secondary: { label: "Read the Journal", href: "/blog/" },
      image: { src: "/images/202609-waterfall-in-ubud-bali.webp", alt: "Waterfall in the jungle near Ubud, Bali" },
    },
  ],
};

export default page;
