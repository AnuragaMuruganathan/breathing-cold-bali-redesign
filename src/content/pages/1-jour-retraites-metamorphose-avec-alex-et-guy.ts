import type { PageContent } from "../types";

const CHECKOUT = "https://breathingcoldbali.com/checkout/?add-to-cart=3505";

const page: PageContent = {
  slug: "1-jour-retraites-metamorphose-avec-alex-et-guy",
  lang: "fr",
  meta: {
    title: "Métamorphose : une journée à Paris avec Alex et Guy",
    description:
      "Une journée de souffle, mouvement et connexion authentique à Paris le 12 décembre avec Alex et Guy. 9h–18h, 16 places, 185 €. En français.",
  },
  hero: {
    title: "Une journée pour retrouver ton souffle",
    subtitle: "Ton corps, ton souffle, ton authenticité. Une journée en français avec Alex et Guy.",
    image: {
      src: "/images/202602-21.webp",
      alt: "Alex accompagne des participants allongés pendant une séance de breathwork",
    },
    facts: [
      { label: "Durée", value: "1 journée, 9h–18h" },
      { label: "Date", value: "12 décembre" },
      { label: "Lieu", value: "Paris, France" },
      { label: "Prix", value: "185 €" },
    ],
    ctas: [
      { label: "Réserver ma place", href: CHECKOUT },
      { label: "Webinaire gratuit", href: "https://tally.so/r/1AZvLl" },
    ],
  },
  sections: [
    {
      type: "split",
      title: "Retrouver la cour de récré",
      body: [
        "Tu as fait de ton corps un outil : tenir, courir, soulever. Pendant une journée, on lui rend sa récréation.",
        "Pas de chrono, pas d'objectif, pas de classement. Juste le plaisir de bouger — le corps sait jouer.",
      ],
      image: {
        src: "/images/202302-16.webp",
        alt: "Participants en mouvement pendant un atelier BreathingCold",
      },
      tone: "light",
    },
    {
      type: "steps",
      title: "Le déroulé de la journée",
      items: [
        { title: "D'abord le corps", text: "On bouge pour soi, puis avec les autres, sans chorégraphie." },
        { title: "Puis le souffle", text: "La tête lâche les commandes, les émotions montent par vagues." },
        { title: "Ensemble", text: "Le vivre à seize : un courant que chacun nourrit et emprunte." },
        { title: "Puis la parole", text: "On raconte, avec des mots simples et justes, à des gens qui étaient là." },
      ],
      tone: "navy",
    },
    {
      type: "features",
      title: "Ce que tu emportes",
      items: [
        { title: "Une joie claire", text: "Presque de la lumière, et de la matière pour plusieurs semaines." },
        { title: "Traverser l'inconfort", text: "Et apprendre à en faire quelque chose." },
        { title: "Lâcher le contrôle", text: "Pour rencontrer ta puissance, et même ta grâce." },
        { title: "Des portes qui s'ouvrent", text: "Souvent vers de nouvelles pratiques." },
      ],
      tone: "sand",
    },
    {
      type: "gallery",
      images: [
        {
          src: "/images/202606-participants-in-the-breathwork-session-on-the-floor-experiencing-transformation-and-healing-their-trauma.webp",
          alt: "Participants allongés pendant une séance de breathwork",
        },
        { src: "/images/202609-group-of-breathwork-retreat-ubud-bali-with-breathingcold.webp", alt: "Groupe BreathingCold réuni lors de la formation à Bali" },
        { src: "/images/202602-2.webp", alt: "Alex rit avec des participants pendant une séance" },
        { src: "/images/202602-4.webp", alt: "Cercle de participants assis pendant une séance de breathwork" },
      ],
    },
    {
      type: "split",
      title: "Pour qui ?",
      body: [
        "Pour ceux qui aiment les expériences puissantes et veulent aller plus loin que l'adrénaline. Pas besoin d'expérience, ni d'y croire.",
      ],
      bullets: [
        "Tu es la personne forte sur qui tout le monde s'appuie",
        "Tu acceptes d'être inconfortable, en échange de quelque chose de réel",
        "Tu es fatigué·e de jouer un rôle qui t'épuise",
        "Tu veux des outils utiles bien après la journée",
      ],
      image: { src: "/images/202610-alex-web.webp", alt: "Alex Tsuk riant, assis sur un bain de glace", position: "object-top" },
      reverse: true,
      tone: "light",
    },
    {
      type: "people",
      title: "Vos guides",
      items: [
        {
          name: "Alex Tsuk",
          role: "Fondateur de BreathingCold",
          bio: "Il n'avait pas pleuré depuis trente ans. Une seule inspiration a tout changé. Il a formé des centaines de facilitateurs.",
          image: { src: "/images/202609-alex-tsuk-profile-picture-smiling.webp", alt: "Alex Tsuk souriant", position: "object-[50%_18%]" },
        },
        {
          name: "Guy Winckler",
          role: "Fondateur de partsfulness.com",
          bio: "Dix ans d'accompagnement par le souffle, le mouvement et le travail des parts intérieures, avec près d'un millier de personnes.",
          image: { src: "/images/202610-guy.webp", alt: "Guy Winckler" },
        },
      ],
    },
    {
      type: "testimonials",
      title: "Ce que nos participants partagent",
      items: [
        {
          quote: "Le MEILLEUR investissement que j'aie JAMAIS fait sur moi-même. Ça m'a donné la permission de laisser tomber mon masque.",
          name: "Loz",
          image: { src: "/images/202510-loz-breathwork-facilitator-training-bali.webp", alt: "Loz, participante BreathingCold" },
        },
        {
          quote: "J'ai eu l'impression de vivre des années de thérapie en trois semaines intenses.",
          name: "Xenia",
          image: {
            src: "/images/202510-xenia-did-the-facilitator-training-in-bali-seen-with-arms-leaning-on-knees-smiling-to-camera.webp",
            alt: "Xenia souriante, les bras posés sur les genoux",
          },
        },
      ],
    },
    {
      type: "pricing",
      title: "L'investissement",
      intro: "Seulement 16 places disponibles.",
      items: [
        {
          name: "La journée Métamorphose",
          price: "185 €",
          note: "Déjeuner non inclus : 2 heures de pause pour manger à proximité.",
          features: ["12 décembre, 9h–18h à Paris", "Souffle, mouvement, cercle de parole", "Expérience en français"],
          cta: { label: "Réserver ma place", href: CHECKOUT },
          featured: true,
        },
      ],
    },
    {
      type: "faq",
      title: "FAQ",
      items: [
        {
          q: "Je n'ai jamais fait de respiration — est‑ce un problème ?",
          a: "Non. La plupart des participants arrivent sans aucune expérience. Tout est enseigné depuis la base, et le groupe avance ensemble.",
        },
        {
          q: "Le repas est-il inclus ?",
          a: "Non. Nous prenons 2 heures de pause à midi et proposons un restaurant abordable pour ceux qui veulent déjeuner ensemble.",
        },
        {
          q: "Que dois-je apporter ?",
          a: "Des vêtements confortables à superposer, une couverture, un carnet et un stylo.",
        },
      ],
    },
    {
      type: "cta",
      title: "Rencontrons-nous d'abord",
      text: "Webinaire gratuit : les 3 clés pour vivre une vie plus authentique. Samedi 24 à 9h, heure de Paris.",
      cta: { label: "Je m'inscris au webinaire", href: "https://tally.so/r/1AZvLl" },
      secondary: { label: "Réserver ma place", href: CHECKOUT },
      image: { src: "/images/202510-whatsapp-image-2024-07-13-at-09.08.36.webp", alt: "Cercle de participants autour d'un feu le soir" },
    },
  ],
};

export default page;
