import type { Messages } from "../config"

export const fr: Messages = {
  meta: {
    home: {
      title: "Nexauva – Ateliers IA, audits IA et développement logiciel",
      description:
        "Nexauva intègre l'IA dans votre entreprise : atelier IA, audit IA, Head of AI à temps partagé, automatisation et logiciels sur mesure.",
    },
    contact: { title: "Contact – Nexauva", description: "Réservez un appel gratuit ou envoyez-nous un message." },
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
    tagline: "L'ingénieur IA qui construit, pas seulement qui conseille",
    subtitle:
      "Ateliers IA, audits et Head of AI à temps partagé pour les entreprises d'Europe, d'Afrique du Nord et du Golfe.",
    cta: "Réserver un appel gratuit de 30 min",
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
      "Trois façons claires de travailler ensemble. Une simple question ? Le conseil à l'heure est disponible à 200 €/heure.",
    popular: "Le plus demandé",
    hourly: { label: "Conseil à l'heure : 200 €/heure", oneHour: "Réserver 1 heure", fiveHours: "Forfait 5 heures (800 €)" },
    items: [
      {
        name: "Atelier IA",
        price: "à partir de 2 500 €",
        period: "1 jour",
        description:
          "Pour les dirigeants et les équipes de 5 à 20 personnes : de « ce qui est possible » à un plan IA concret en une journée",
        features: [
          "Adapté à votre secteur et à vos outils",
          "Pratique sur de vrais cas d'usage de votre entreprise",
          "Liste priorisée des opportunités IA",
          "Synthèse et prochaines étapes après l'atelier",
          "Sur site ou à distance, en français, anglais, allemand ou arabe",
        ],
        cta: "Réserver un atelier",
      },
      {
        name: "Audit IA",
        price: "à partir de 3 500 €",
        period: "2 semaines",
        description:
          "Où l'IA fait gagner du temps et de l'argent à votre entreprise, et où elle n'apporte rien",
        features: [
          "Entretiens avec vos équipes clés",
          "Revue des processus et des données",
          "Gains rapides et estimations du ROI",
          "Recommandations d'outils et de prestataires",
          "Feuille de route de mise en œuvre",
        ],
        cta: "Démarrer un audit",
      },
      {
        name: "Head of AI à temps partagé",
        price: "à partir de 1 500 €",
        period: "par mois",
        description:
          "Stratégie IA, outils et mise en œuvre, sans recrutement à temps plein",
        features: [
          "Stratégie et pilotage mensuels",
          "Développement concret d'agents IA et d'automatisations",
          "Formation des équipes et adoption de l'IA",
          "Choix des prestataires et des outils",
          "Accès direct à moi",
        ],
        cta: "Réserver un appel",
      },
    ],
  },
  team: {
    title: "Notre",
    accent: "équipe",
    subtitle:
      "8 ans à construire des systèmes d'IA et des logiciels en production, notamment pour Mercedes-Benz et Siemens. Lauréat du Microsoft x 42 Wolfsburg Code Challenge. EN · FR · AR · DE.",
    founderRole: "Fondateur · Tech Lead chez ButterflAI · Principal AI Engineer",
  },
  work: {
    title: "Nos",
    accent: "réalisations",
    subtitle:
      "Expérience et produits : des systèmes pour de grands groupes et des applications que nous avons conçues, développées et lancées.",
    visit: "Découvrir",
    experienceTitle: "Expérience en entreprise",
    productsTitle: "Nos propres produits",
    experience: [
      {
        name: "ButterflAI",
        tag: "Tech Lead",
        description: "Direction technique chez ButterflAI.",
      },
      {
        name: "Mercedes-Benz",
        tag: "Systèmes en production",
        description: "Contribution à des systèmes d'IA et des logiciels en production pour Mercedes-Benz.",
      },
      {
        name: "Siemens",
        tag: "Systèmes en production",
        description: "Contribution à des systèmes d'IA et des logiciels en production pour Siemens.",
      },
    ],
    items: {
      rechnungfix: {
        tag: "SaaS · Allemagne",
        description:
          "Un logiciel de facturation électronique pour petites entreprises et artisans en Allemagne : créer des factures XRechnung et ZUGFeRD, et vérifier gratuitement celles reçues.",
      },
      mycaisse: {
        tag: "Application web et mobile",
        description:
          "Une application de caisse pour les petites entreprises et les équipes qui manient des espèces chaque jour : qui dépense, combien il reste, et des exports pour la comptabilité.",
      },
      bonuzo: {
        tag: "SaaS · Allemagne",
        description:
          "Des cartes de fidélité numériques pour petites entreprises : les clients cumulent leurs tampons sur leur téléphone et les commerçants gèrent leur propre programme.",
      },
      djazairi: {
        tag: "Site web",
        description:
          "Un site de recettes dédié à la cuisine algérienne traditionnelle et moderne, du couscous aux pâtisseries.",
      },
    },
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
      sending: "Envoi en cours...",
      sentTitle: "Message envoyé !",
      sentText: "Nous vous répondrons rapidement.",
      errorTitle: "Une erreur est survenue.",
      errorText: "Impossible d'envoyer le message. Veuillez réessayer.",
    },
  },
}
