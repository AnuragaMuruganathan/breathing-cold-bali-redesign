import type { PageContent } from "../types";
import { STATS } from "../site";

const g = (name: string, role: string, file: string) => ({
  name,
  role,
  image: { src: `/images/${file}`, alt: `${name}, certified BreathingCold breathwork facilitator` },
});

const page: PageContent = {
  slug: "graduates",
  meta: {
    title: "Graduates | Certified BreathingCold Facilitators",
    description:
      "Connect with certified BreathingCold breathwork and ice bath facilitators around the globe and schedule a session with them.",
  },
  hero: {
    title: "Our Graduates",
    subtitle: "Certified BreathingCold facilitators holding space for breath, cold and connection worldwide.",
    image: {
      src: "/images/202512-breathingcold-bali-about-alexandre-tsuk-.webp",
      alt: "BreathingCold graduates celebrating at the edge of a pool in Bali",
    },
    ctas: [
      { label: "Become a facilitator", href: "/breathwork-facilitator-training-bali/" },
      { label: "Train online", href: "/online/" },
    ],
  },
  sections: [
    {
      type: "stats",
      items: [
        { value: STATS.graduates, label: "Certified facilitators" },
        { value: STATS.countries, label: "Countries" },
        { value: STATS.participants, label: "Workshop participants" },
      ],
    },
    {
      type: "people",
      title: "Find a facilitator near you",
      items: [
        g("Deraison Tiphaine", "Yoga, sharing circle, breathwork · Canggu, Bali", "202505-dscf4972-tiphaine-d.webp"),
        g("Diëgo Pauel", "Breathwork, ice bath", "202506-diego.webp"),
        g("Gobind Vashdev", "Healing trauma in Indonesia · Jakarta", "202506-gobind.webp"),
        g("Ingeborg Leonoor", "Breathwork & Reiki, 1:1 or circle · Lombok", "202505-inge-june-24-27-ingeborg-netjes.webp"),
        g("Katya Melnikova", "Therapeutic yoga & breathwork · Singapore", "202505-img_3935-katya.webp"),
        g("Shashank Lalwani", "Breathwork, ice bath, sound healing · Pune, India", "202505-mtv00536-2-shashank-lalwani.webp"),
        g("Yukti Raj Kishore", "Yoga, pranayam, breathwork, ice bath · Bangalore", "202505-taj3-yoga-with-yuktiness.webp"),
        g("Carl Sokkar", "Breath, ice & connection workshops · Sydney", "202505-img_5221-carl-sokkar.webp"),
        g("Alexa Sparkks", "Breathwork · Belgium, France", "202505-alexa-4-alexa-sparkks.webp"),
        g("Amy Morgan", "Breathwork, somatics & retreats · Poole, England", "202506-amy.webp"),
        g("Carson", "Breathwork, cacao, ice bath · Canterbury, UK", "202506-square-profile-for-website-carson-carbery.webp"),
        g("Elin Wahlström Jardh", "Breathwork sessions & retreats · Stockholm", "202505-img_8626-elin-wahlstrom.webp"),
        g("Judith van Laarhoven", "Coaching, breathwork, ice baths · Amsterdam", "202505-a6408616-judith-van-laarhoven.webp"),
        g("Laura Burmeister", "1:1 and group breathwork · Berlin", "202505-img_8959-laura-burmeister.webp"),
        g("Suplacean Alina", "Breathwork & ice bath, naturopathy · Nottingham", "202505-dscf2944-alina-suplacean.webp"),
        g("Tamara Drexler", "Psychotherapy meets breathwork & ice · Passau", "202505-09_2024_tamaradrexler_01087-2-tamara-drexler.webp"),
        g("Tiffany Rauber", "Breathwork & ice baths, corporate workshops · Paris", "202505-img_4709-tiffany-rauber.webp"),
        g("Dave Pastanella", "Coach, breathwork & ice bath facilitator · Auroville", "202505-img-20250429-wa0027-dave-pastanella.webp"),
        g("Pashneet Kaur", "Mind-body-soul inner healing · Chandigarh", "202505-3f43fc4c-ae08-4291-821a-6e3f2d891294-pashneet-kaur.webp"),
        g("Gianni Neiviller", "Breathwork for healing & recovery · Los Angeles", "202510-gianni-graduate.webp"),
        g("Lauren Watkins", "Physical, emotional & energetic work · Washington DC", "202505-img_7596-lauren-watkins.webp"),
        g("Carla Flow", "Breathwork, ice bath, somatic · Mexico City", "202506-carla.webp"),
        g("Paula Andrea Vallejos Kokaly", "Breathwork and ice bath", "202506-paula.webp"),
        g("Elisa Fausto", "Alchemy of Wellness · Dubai", "202505-psx_20190608_142327-elisa-ice.webp"),
        g("Elisabeth Bohler", "Breathwork, ice bath, yoga · Dubai", "202506-eli.webp"),
        g("Sandra Abou Sleiman", "Yoga & breathwork · Beirut", "202506-sandra.webp"),
      ],
    },
    {
      type: "split",
      title: "From the training room to the world",
      body: [
        "Gianni left a 30-year restaurant career and opened respirOspace, helping people in recovery from drugs and alcohol.",
        "He and Alex have never met in person. He trained entirely online.",
      ],
      image: { src: "/images/202602-18.webp", alt: "BreathingCold graduates celebrating together at a waterfall" },
      cta: { label: "Watch his story", href: "https://www.youtube.com/watch?v=sXuNXmoM-jk" },
      tone: "sand",
    },
    {
      type: "testimonials",
      title: "In their words",
      items: [
        {
          quote: "This course has been the BEST investment I've EVER made in myself. This course is magic.",
          name: "Loz",
          role: "Facilitator Training, Bali",
          image: { src: "/images/202510-loz-breathwork-facilitator-training-bali.webp", alt: "Loz, BreathingCold graduate" },
        },
        {
          quote: "Through this training, I remembered who I am. It felt like years of therapy in three powerful weeks.",
          name: "Xenia",
          role: "Facilitator Training, Bali",
          image: {
            src: "/images/202510-xenia-did-the-facilitator-training-in-bali-seen-with-arms-leaning-on-knees-smiling-to-camera.webp",
            alt: "Xenia, BreathingCold graduate",
          },
        },
        {
          quote: "Somehow he's had more impact on the direction of my life than most people I've known for years in person.",
          name: "Gianni Neiviller",
          role: "Founder of respirOspace",
          video: "youtube:sXuNXmoM-jk",
        },
      ],
    },
    {
      type: "cta",
      title: "Join the next generation of facilitators",
      text: "Train in Bali or online and join a global community of 534+ certified facilitators.",
      cta: { label: "Facilitator training Bali", href: "/breathwork-facilitator-training-bali/" },
      secondary: { label: "Train online", href: "/online/" },
      image: {
        src: "/images/202510-breathwork-facilitator-group-with-training-with-alexandre-tsuk-under-a-river-in-bali-or-india.webp",
        alt: "Facilitator training group gathered by a river in Bali",
      },
    },
  ],
};

export default page;
