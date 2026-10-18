import type { PageContent } from "../types";
import { STATS, METAMORPHOSE_SPOTS, whatsappWith } from "../site";

const page: PageContent = {
  slug: "7-jours-retraites-metamorphose-margaux-alexandre",
  lang: "fr",
  meta: {
    title: "Métamorphose : 7 jours à Bali avec Margaux et Alex",
    description:
      "Retraite en français à Ubud avec Margaux et Alexandre : breathwork, bains froids, système nerveux et cérémonies. 20–27 fév 2027, 2 480 €.",
  },
  hero: {
    title: "Une semaine pour revenir à toi",
    subtitle: "Une retraite en français à Ubud, avec Margaux et Alexandre.",
    image: {
      src: "/images/202510-dsc00711.webp",
      alt: "Groupe de la retraite réuni dans les rizières d\'Ubud",
    },
    facts: [
      { label: "Durée", value: "7 jours" },
      { label: "Dates", value: "20–27 fév 2027" },
      { label: "Lieu", value: "Ubud, Bali" },
      { label: "Prix", value: "2 480 €" },
    ],
    ctas: [
      { label: "Réserver ma place", href: whatsappWith("Bonjour ! Je souhaite réserver ma place pour la retraite Métamorphose 7 jours à Bali (20–27 février 2027).") },
      { label: "Webinaire gratuit", href: "https://tally.so/r/1AZvLl" },
    ],
  },
  sections: [
    {
      type: "stats",
      items: [
        { value: "+7 000", label: "Participants" },
        { value: STATS.countries, label: "Pays" },
        { value: METAMORPHOSE_SPOTS, label: "Places disponibles" },
      ],
    },
    {
      type: "split",
      title: "Tu n'es pas cassé·e",
      body: [
        "Pendant quelques jours, dépose ce que tu portes : les rôles, les masques, le besoin de contrôler et de faire semblant.",
        "Ce n'est pas une retraite pour devenir quelqu'un d'autre. C'est une semaine pour revenir à toi.",
      ],
      image: {
        src: "/images/202302-14.webp",
        alt: "Un participant, la main sur le cœur, après une séance",
      },
      tone: "light",
    },
    {
      type: "features",
      title: "Ce que c'est réellement",
      intro: "Un groupe d'inconnus qui se font assez confiance pour laisser tomber les masques.",
      items: [
        { title: "Cacao et feu", text: "Des cérémonies pour ouvrir le cœur et libérer." },
        { title: "Eau et froid", text: "Bains froids, spa sacré et temple d'eau." },
        { title: "Souffle et mouvement", text: "Breathwork et régulation du système nerveux chaque jour." },
        { title: "Un sommet à l'aube", text: "L'ascension silencieuse d'un volcan sacré." },
        { title: "La jungle sauvage", text: "Les chemins cachés des rizières d'Ubud." },
        { title: "Cercles de partage", text: "Être entendu, soutenu, accueilli tel que tu es." },
      ],
      tone: "sand",
    },
    {
      type: "cta",
      title: "Webinaire découverte gratuit",
      text: "Les 3 clés pour vivre une vie plus authentique et la méthode Métamorphose. Samedi 24 à 9h, heure de Paris.",
      cta: { label: "Je m'inscris au webinaire", href: "https://tally.so/r/1AZvLl" },
    },
    {
      type: "steps",
      title: "Jour par jour",
      tone: "light",
      items: [
        { title: "Jour 1 — Tout est sacré", text: "Cérémonie d'ouverture, intention dite à voix haute, première phrase honnête." },
        { title: "Jour 2 — Système nerveux & souffle", text: "Première séance de respiration, premier cercle et bain froid." },
        { title: "Jour 3 — Maîtrise émotionnelle", text: "Un autre style de respiration et un bain froid différent." },
        { title: "Jour 4 — Ubud caché & spa", text: "Rizières et jungle jusqu'à un spa sacré, ancienne résidence royale." },
        { title: "Jour 5 — Le volcan à l'aube", text: "Ascension en silence, petit-déjeuner au sommet, sources chaudes." },
        { title: "Jour 6 — Cérémonie du feu", text: "Cacao, le cercle le plus profond, et les lettres de la semaine." },
        { title: "Jour 7 — Temple d'eau sacré", text: "Rituel de purification, puis intégration avant le retour." },
      ],
    },
    {
      type: "gallery",
      images: [
        {
          src: "/images/202606-participants-in-the-breathwork-session-on-the-floor-experiencing-transformation-and-healing-their-trauma.webp",
          alt: "Participants allongés pendant une séance de breathwork",
        },
        { src: "/images/202609-group-of-breathwork-retreat-ubud-bali-with-breathingcold.webp", alt: "Groupe de la retraite breathwork à Ubud" },
        { src: "/images/202606-landscape-1.webp", alt: "Paysage verdoyant autour d'Ubud" },
        { src: "/images/202101-dsc05296-min-min.webp", alt: "Un moment de retraite BreathingCold à Bali" },
      ],
    },
    {
      type: "split",
      title: "Pour qui est-ce ?",
      bullets: [
        "Tu es la personne forte sur qui tout le monde s'appuie",
        "Tu acceptes l'inconfort, en échange de quelque chose de réel",
        "Tu es fatigué·e de jouer un rôle qui t’épuise",
        "Tu veux des outils utiles bien après la semaine",
      ],
      body: ["Pas des vacances spa passives : cette retraite est intense. Personne ici n'est plus « guéri » que toi."],
      image: { src: "/images/202610-alex-web.webp", alt: "Alex Tsuk riant, assis sur un bain de glace", position: "object-top" },
      reverse: true,
      tone: "light",
    },
    {
      type: "features",
      title: "Logistique",
      items: [
        { title: "Logement inclus", text: "16 chambres proches, même standard. Premier inscrit, premier à choisir." },
        { title: "Aussi inclus", text: "Tous les repas, activités, cérémonies et l'appel d'intégration." },
        { title: "Non inclus", text: "Le vol." },
        { title: "À apporter", text: "Vêtements à superposer, lampe frontale, chaussures de marche, carnet, maillot." },
        { title: "Niveau physique", text: "Pas besoin d'être athlète : savoir marcher plusieurs heures en terrain irrégulier." },
      ],
      tone: "sand",
    },
    {
      type: "people",
      title: "Vos guides",
      items: [
        {
          name: "Alex Tsuk",
          role: "Fondateur de BreathingCold",
          bio: "Une seule inspiration a mis fin à trente ans sans larmes. Il a formé des centaines de facilitateurs. Viens comme tu es.",
          image: { src: "/images/202609-alex-tsuk-profile-picture-smiling.webp", alt: "Alex Tsuk souriant", position: "object-[50%_18%]" },
        },
        {
          name: "Margaux Nunez",
          role: "Fondatrice de la Méthode Miroir",
          bio: "Love coach certifiée, maître praticienne en PNL et facilitatrice de Breathwork, passionnée par les cercles de partage.",
          image: { src: "/images/202609-margaux-breathingcold-retraite.webp", alt: "Margaux Nunez, co-animatrice de la retraite", position: "object-top" },
        },
      ],
    },
    {
      type: "testimonials",
      title: "Ce que nos participants partagent",
      items: [
        {
          quote: "Le MEILLEUR investissement que j'aie JAMAIS fait sur moi-même. Cette formation, c'est de la magie.",
          name: "Loz",
          role: "Formation de facilitateur·rice, Bali",
          image: { src: "/images/202510-loz-breathwork-facilitator-training-bali.webp", alt: "Loz, participante BreathingCold" },
        },
        {
          quote: "Des années de thérapie en trois semaines intenses. Je suis rentrée plus forte, avec quelque chose pour quoi me battre : mon Moi.",
          name: "Xenia",
          role: "Formation de facilitateur·rice, Bali",
          image: {
            src: "/images/202510-xenia-did-the-facilitator-training-in-bali-seen-with-arms-leaning-on-knees-smiling-to-camera.webp",
            alt: "Xenia souriante, les bras posés sur les genoux",
          },
        },
      ],
    },
    { type: "video", title: "Ce que dit la Tribu en vidéo", video: "youtube:DlPaGHzi1Vo", poster: { src: "/images/202602-19.webp", alt: "Participants qui célèbrent ensemble dans les rizières" } },
    {
      type: "pricing",
      title: "L'investissement",
      intro: "Les places sont limitées.",
      items: [
        {
          name: "Retraite Métamorphose",
          price: "2 480 €",
          note: "Paiements échelonnés possibles. Acompte non remboursable de 500 €.",
          features: ["7 jours à Ubud, Bali", "Logement et repas inclus", "Vol non inclus"],
          cta: { label: "Réserver ma place", href: whatsappWith("Bonjour ! Je souhaite réserver ma place pour la retraite Métamorphose 7 jours à Bali (20–27 février 2027).") },
          featured: true,
        },
      ],
    },
    {
      type: "faq",
      title: "FAQ",
      items: [
        {
          q: "Combien ça coûte, et quelle est la politique d'annulation ?",
          a: "2 480 €. Un acompte non remboursable de 500 € réserve ta place ; le solde est à régler au plus tard 7 jours avant la retraite.",
        },
        {
          q: "Suis-je obligé de faire le bain froid ou l'ascension du volcan ?",
          a: "Chaque activité est une invitation, jamais une obligation. Tu peux t'abstenir sans pression ni jugement.",
        },
        {
          q: "Je n'ai jamais fait de respiration ou d'exposition au froid — est‑ce un problème ?",
          a: "Non. La plupart des participants arrivent sans expérience. Tout est enseigné depuis la base, et le groupe avance ensemble.",
        },
        {
          q: "Cette retraite est-elle liée à la certification de facilitateur ?",
          a: "Oui, en option : elle peut être vécue seule, ou être la première étape vers la certification GPBA.",
        },
      ],
    },
    {
      type: "cta",
      title: "On a hâte de t'accueillir à Bali",
      text: "20–27 février 2027, Ubud. Seulement 16 places.",
      cta: { label: "Réserver ma place", href: whatsappWith("Bonjour ! Je souhaite réserver ma place pour la retraite Métamorphose 7 jours à Bali (20–27 février 2027).") },
      secondary: { label: "Webinaire gratuit", href: "https://tally.so/r/1AZvLl" },
      image: { src: "/images/202609-waterfall-in-ubud-bali.webp", alt: "Cascade dans la jungle près d'Ubud" },
    },
  ],
};

export default page;
