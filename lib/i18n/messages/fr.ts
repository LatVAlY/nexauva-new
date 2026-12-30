import type { Messages } from "../config"

export const fr: Messages = {
  meta: {
    home: {
      title: "Nexauva – Conseil en IA, diagnostic IA et développement logiciel",
      description:
        "Nexauva est un cabinet de conseil en IA : diagnostic IA, pilote IA, conseil IA continu, automatisation et logiciels sur mesure.",
    },
    contact: { title: "Contact – Nexauva", description: "Réservez un appel gratuit ou envoyez-nous un message." },
    about: {
      title: "À propos – Nexauva",
      description: "Nexauva est dirigé par Abdelfettah Latrache. Vous travaillez directement avec l'ingénieur qui construit votre solution d'IA.",
    },
  },
  common: {
    bookCall: "Réserver un appel gratuit",
    bookCallAria: "Réserver un appel gratuit sur Calendly",
    language: "Langue",
    menu: "Menu",
  },
  nav: { about: "À propos", services: "Services", contact: "Contact", getStarted: "Prendre rendez-vous" },
  footer: {
    imprint: "Mentions légales",
    privacy: "Politique de confidentialité",
    headquarters: "Siège en Allemagne",
    operating: "Présence au Qatar et en Algérie",
  },
  hero: {
    title: "Faites de l'IA des résultats",
    accent: "que votre équipe utilise vraiment.",
    subtitle:
      "Stratégie IA, audits et réalisation concrète par un ingénieur avec 8 ans d'expérience de systèmes en production, notamment pour Mercedes-Benz et Siemens.",
    cta: "Réserver un appel gratuit de 30 min",
    languages: "Français, anglais, allemand, arabe",
    scroll: "Voir les services",
  },
  features: {
    badge: "Services",
    title: "Des solutions complètes en",
    accent: "IA et logiciel",
    subtitle:
      "Du développement de produits IA à la digitalisation d'entreprise, nous livrons des solutions de bout en bout qui transforment votre activité",
    code: {
      title: "Développement IA et logiciel sur mesure",
      description:
        "Nous créons des logiciels adaptés à vos besoins, avec une architecture moderne et des technologies évolutives.",
    },
    intelligence: {
      title: "Informations en temps réel",
      description: "Prenez de meilleures décisions grâce à des données actualisées en direct",
      placeholder: "Rechercher un sujet...",
      button: "Rechercher",
      loading: "Recherche...",
      suggestions: ["Secteur logiciels et apps", "Secteur design UX et UI", "Clients à fort potentiel"],
    },
    analytics: {
      title: "Analyse intelligente",
      description:
        "Des plateformes qui transforment vos données brutes en informations exploitables grâce au machine learning et à l'analyse statistique.",
      months: ["Janv", "Févr", "Mars", "Avr", "Mai", "Juin"],
    },
    automation: {
      title: "Automatisation des processus",
      description:
        "Automatisation robotisée (RPA) et workflows intelligents qui réduisent les tâches manuelles et optimisent vos processus.",
      tasks: ["Saisie", "Factures", "Rapports", "Accueil client"],
      manual: "Temps manuel (heures)",
      automated: "Temps automatisé (heures)",
    },
    repetitive: {
      title: "Automatisez les tâches répétitives",
      description: "Nous simplifions vos opérations internes en automatisant les tâches manuelles",
      tasks: ["Publication sociale", "Suivi des employés", "Relance de paiement", "Gestion des coûts"],
    },
  },
  integrations: {
    badge: "Intégrations",
    title: "Des intégrations",
    accent: "sans friction",
    subtitle: "Azure, OpenAI, LangGraph, bases vectorielles, Kubernetes, Terraform, CI/CD et plus encore",
    quote: "Notre automatisation IA s'intègre à vos outils pour créer un workflow unifié et intelligent",
  },
  process: {
    title: "Le",
    accent: "parcours",
    subtitle: "Du premier appel au lancement, et au-delà",
    steps: [
      {
        title: "Premier appel et découverte",
        description:
          "Un premier appel nous permet de comprendre votre activité, vos objectifs et vos défis. Nous étudions ensuite vos processus en détail pour repérer les opportunités à plus fort impact.",
        duration: "1 à 2 semaines",
      },
      {
        title: "Stratégie et planification",
        description:
          "Nous en tirons une feuille de route sur mesure : conception de la solution, choix des outils et un plan concret sur lequel vous pouvez nous juger.",
        duration: "1 semaine",
      },
      {
        title: "Réalisation et intégration",
        description:
          "Notre équipe développe votre solution, l'intègre à vos outils existants et teste rigoureusement chaque étape.",
        duration: "2 à 4 semaines",
      },
      {
        title: "Lancement",
        description:
          "Nous mettons en production sous surveillance étroite, formons votre équipe et veillons à ce que tout fonctionne dès le premier jour.",
        duration: "Semaine de lancement",
      },
      {
        title: "Optimisation et suivi",
        description:
          "Après le lancement, nous continuons à mesurer, améliorer et accompagner, pour que les résultats progressent dans la durée.",
        duration: "En continu",
      },
    ],
  },
  offers: {
    title: "Travailler",
    accent: "avec moi",
    subtitle:
      "Trois étapes : identifier où l'IA est rentable, le prouver avec un pilote, puis déployer ce qui fonctionne. Vous décidez après chaque étape.",
    highlight: "Commencez ici",
    note:
      "Offres réservées aux entreprises. Prix hors taxes et hors frais de déplacement. Projets dans le Golfe, périmètres plus larges, prototypes et agents IA : prix sur demande.",
    hourly: { label: "Conseil à l'heure : 200 €/heure", oneHour: "Réserver 1 heure", fiveHours: "Forfait 5 heures (800 €)" },
    items: [
      {
        name: "Diagnostic IA",
        price: "2 900 €",
        period: "2 semaines, un service",
        description:
          "Sachez où l'IA fait gagner du temps et de l'argent, et où elle n'en vaut pas la peine, avant d'investir",
        features: [
          "Entretiens avec vos interlocuteurs clés",
          "Revue de 3 processus maximum, données et outils compris",
          "Gains et coûts estimés pour chaque cas d'usage",
          "Recommandations neutres vis-à-vis des éditeurs",
          "Rapport écrit avec une feuille de route à 90 jours",
        ],
        cta: "Commencer le diagnostic",
      },
      {
        name: "Pilote IA",
        price: "Sur demande",
        period: "prix fixe, un cas d'usage",
        description:
          "Prouvez la valeur avec une solution qui fonctionne avant d'investir davantage",
        features: [
          "Critères de réussite convenus avant le démarrage",
          "Un agent IA ou une automatisation opérationnels",
          "Connexion à vos outils existants",
          "Résultats mesurés par rapport à la situation de départ",
          "Recommandation claire : déployer, ajuster ou arrêter",
        ],
        cta: "Discuter d'un pilote",
      },
      {
        name: "Conseil IA",
        price: "1 500 €",
        period: "par mois, 1 jour",
        description:
          "Un ingénieur IA indépendant qui aide votre direction à prendre les bonnes décisions pendant le déploiement",
        features: [
          "Un jour de travail par mois, planifié à l'avance",
          "Revue des priorités et de l'avancement",
          "Revue de l'architecture, des outils et des offres prestataires",
          "Notes de décision pour votre direction",
          "Jours supplémentaires sur demande",
        ],
        cta: "Réserver un appel",
      },
    ],
  },
  about: {
    title: "Vous travaillez directement avec",
    accent: "l'ingénieur qui construit.",
    paragraphs: [
      "Je suis Abdelfettah Latrache, fondateur de Nexauva. Depuis 8 ans, je construis des logiciels et des systèmes d'IA qui tournent en production, notamment pour Mercedes-Benz et Siemens.",
      "J'ai créé Nexauva parce que beaucoup de projets d'IA s'arrêtent aux présentations. Je vous aide à trouver où l'IA est rentable, je construis la première solution et je veille à ce que votre équipe l'utilise.",
      "Basé en Allemagne. Je travaille en français, anglais, allemand et arabe.",
    ],
  },
  team: {
    title: "Notre",
    accent: "équipe",
    subtitle:
      "8 ans à construire des systèmes d'IA et des logiciels en production, notamment pour Mercedes-Benz et Siemens. Lauréat du Microsoft x 42 Wolfsburg Code Challenge. EN · FR · AR · DE.",
    founderRole: "Fondateur · Stratégie & ingénierie IA",
  },
  work: {
    title: "Expérience",
    accent: "en entreprise",
    subtitle: "Des systèmes d'IA et des logiciels conçus pour la production.",
    experience: [
      {
        name: "ButterflAI",
        tag: "Tech Lead freelance, 2025",
        description:
          "Stratégie technique et développement d'une plateforme SaaS d'analyse de données basée sur l'IA.",
      },
      {
        name: "Mercedes-Benz",
        tag: "Grand compte, 2021–2025",
        description:
          "Livraison de produits prêts pour la production pour Mercedes-Benz, en tant qu'ingénieur logiciel dans une société allemande.",
      },
      {
        name: "Siemens",
        tag: "Grand compte, 2021–2025",
        description:
          "Livraison de produits prêts pour la production pour Siemens, en tant qu'ingénieur logiciel dans une société allemande.",
      },
    ],
  },
  faq: {
    badge: "FAQ",
    title: "Questions",
    accent: "fréquentes",
    subtitle: "Des réponses rapides aux questions les plus courantes",
    moreTitle: "Encore des questions ?",
    moreText: "Vous n'avez pas trouvé votre réponse ? Contactez-nous dès aujourd'hui !",
    moreCta: "Poser une question",
    items: [
      {
        question: "Quels types de processus pouvez-vous automatiser ?",
        answer:
          "Nous sommes spécialisés dans l'automatisation des tâches répétitives en opérations, marketing, vente et service client, avec l'IA et une logique sur mesure.",
      },
      {
        question: "Faut-il des connaissances techniques ?",
        answer:
          "Pas du tout. Notre équipe s'occupe de la mise en place, de l'intégration et de l'optimisation. Concentrez-vous sur vos objectifs, nous automatisons le reste.",
      },
      {
        question: "Pouvez-vous intégrer nos outils existants ?",
        answer:
          "Oui. Nous connectons CRM, outils de gestion de projet, applications de communication et bien d'autres, selon votre environnement.",
      },
      {
        question: "Combien de temps dure la mise en œuvre ?",
        answer:
          "La plupart des clients voient leur première automatisation en service en 1 à 2 semaines, selon la complexité et le nombre de workflows.",
      },
      {
        question: "Votre IA est-elle sécurisée et conforme ?",
        answer:
          "Oui. Nous appliquons des pratiques de sécurité de niveau entreprise et veillons au respect des grandes normes de protection des données comme le RGPD.",
      },
      {
        question: "Développez-vous des applications web et mobiles sur mesure ?",
        answer:
          "Oui. Nous concevons et développons des applications web et mobiles adaptées à vos objectifs, du MVP au produit d'entreprise.",
      },
      {
        question: "Réalisez-vous des architectures cloud-native et microservices ?",
        answer:
          "Nous concevons des systèmes cloud-native évolutifs avec conteneurs, Kubernetes et microservices, pour une croissance fiable.",
      },
      {
        question: "Quels clouds et technologies prenez-vous en charge ?",
        answer:
          "Nous travaillons avec AWS, Azure et GCP, des technologies modernes (TypeScript/Node.js, Python, GoLang, Flutter, React/Next.js, React Native, PostgreSQL) et les bonnes pratiques CI/CD.",
      },
    ],
  },
  cta: {
    tag: "Contactez-nous à tout moment",
    title: "Prêt à automatiser plus intelligemment ?",
    accent: "Construisons ensemble",
    subtitle: "Planifiez un appel et commencez à automatiser",
    preferEmail: "Vous préférez l'e-mail ?",
    formLink: "Écrivez-nous via le formulaire de contact",
  },
  contact: {
    badge: "Contact",
    title: "Nous sommes",
    accent: "à votre écoute",
    subtitle: "Une question ou besoin d'aide ? Nous sommes là pour vous",
    emailTitle: "Par e-mail",
    emailText: "Un défi technique ou une question sur un produit ? Nous sommes là pour vous aider",
    salesTitle: "Parler à un expert",
    salesText: "Discutons ensemble de votre solution sur mesure",
    formTitle: "Comment pouvons-nous vous aider ?",
    form: {
      name: "Nom complet",
      email: "Adresse e-mail",
      subject: "Objet",
      message: "Votre message",
      submit: "Envoyer le message",
      privacyNote:
        "Nous utilisons vos données uniquement pour répondre à votre demande. L'envoi passe par EmailJS. En savoir plus :",
      sending: "Envoi en cours...",
      sentTitle: "Message envoyé !",
      sentText: "Nous vous répondrons rapidement.",
      errorTitle: "Une erreur est survenue.",
      errorText: "Impossible d'envoyer le message. Veuillez réessayer.",
    },
  },
}
