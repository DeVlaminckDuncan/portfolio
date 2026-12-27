import type { Copy } from ".";

/**
 * French as it is written in Belgium. The job title stays "software engineer", because "ingénieur"
 * is a protected title in Belgium. Punctuation such as : and ? has a no-break space before it.
 */
export const fr: Copy = {
  htmlLang: "fr-BE",
  ogLocale: "fr_BE",
  socialImage: {
    src: "/og/portfolio-preview-fr.png",
    alt: "Je suis Duncan, software engineer, et je développe avec l’IA. Portrait de Duncan De Vlaminck sur fond orange.",
  },
  downloadCv: "Télécharger mon CV",
  portraitAlt: "Portrait de Duncan De Vlaminck",

  header: {
    navigation: "Navigation principale",
    languages: "Langue",
    skipLink: "Aller au contenu",
    work: "Projets",
    about: "À propos",
    contact: "Contact",
  },
  footer: {
    title: "Discutons.",
    text: "Je suis à l’écoute de nouvelles opportunités. J’habite à Grammont (Geraardsbergen), en Belgique. Je parle néerlandais, anglais et français.",
  },

  projects: {
    optimus: {
      title: "Optimus ERP",
      seoTitle: "Optimus ERP | Duncan De Vlaminck",
      seoDescription:
        "Mon travail sur Optimus, la plateforme ERP de Team Solutions\u00a0: écrans de planning, IA qui lit les factures et les confirmations de commande, FileMaker et passage à Azure.",
    },
    mvEvents: {
      title: "Application M&V Events",
      seoTitle: "Application M&V Events | Duncan De Vlaminck",
      seoDescription:
        "Une application React Native pour M&V Events. Les familles scannent des codes QR lors d’activités, cumulent des points et les échangent contre des récompenses.",
    },
    codifly: {
      title: "Web et mobile chez Codifly",
      seoTitle: "Web et mobile chez Codifly | Duncan De Vlaminck",
      seoDescription:
        "Projets clients chez Codifly en 2021 et 2022\u00a0: applications web et mobiles en React et React Native, avec des API en Node.js, Koa.js et GraphQL.",
    },
  },
  nextProject: "Projet suivant",
  projectFacts: { role: "Rôle", where: "Où", when: "Quand", builtWith: "Technologies" },

  mvScreens: {
    cards: "Carte de fidélité avec des points dans l’application M&V Events",
    products: "Boutique de récompenses dans l’application M&V Events",
    scan: "Scanner de codes QR dans l’application M&V Events",
  },

  home: {
    seoTitle: "Duncan De Vlaminck | Software engineer",
    seoDescription:
      "Software engineer en Belgique\u00a0: logiciels ERP, web et mobiles, développés avec l’IA. Essayez les démos de planning et découvrez les projets.",
    title: "Je suis Duncan, software engineer, et je développe avec l’IA.",
    lead: "Je développe des logiciels ERP, web et mobiles depuis environ cinq ans. En ce moment, je crée des outils de planning et des automatisations par IA pour Optimus, la plateforme ERP de Team Solutions, qui compte environ 1\u00a0000 utilisateurs.",
    seeWork: "Voir mes projets",
    optimus: {
      title: "Optimus, l’ERP sur lequel je travaille",
      text: "Des entreprises de services et de projets y gèrent toute leur activité, du premier devis à la dernière facture. Une vingtaine de clients l’utilisent, soit environ 1\u00a0000 utilisateurs, dont beaucoup de techniciens sur les applications mobiles. Chez Team Solutions, je développe de nouvelles fonctionnalités et je refais d’anciens écrans FileMaker en JavaScript. Je participe aussi à la migration des applications de nos clients de notre propre infrastructure belge vers Azure.",
      link: "En savoir plus sur mon travail sur Optimus",
    },
    planning: {
      title: "De nouveaux écrans de planning pour Optimus",
      text: "J’ai conçu et développé ces écrans pour remplacer les anciens écrans FileMaker. Les deux démos ci-dessous sont de petites versions faites pour ce site, avec des projets et des personnes fictifs. Faites glisser les éléments, ou touchez un job puis l’endroit où le placer. Sur un téléphone, maintenez le doigt sur un job avant de le faire glisser, et balayez pour faire défiler les tableaux.",
    },
    tools: {
      title: "IA et outils internes chez Team Solutions",
      items: {
        documents: {
          title: "Des documents aux données ERP",
          text: "Les e-mails entrants sont classés. Les factures et les confirmations de commande deviennent des données ERP structurées, grâce à l’API OpenAI et à des schémas JSON.",
        },
        analyzer: {
          title: "Analyseur FileMaker",
          text: "Un outil web interne qui compare des applications FileMaker, avec un serveur MCP. Développé avec Go, Next.js et PostgreSQL.",
        },
        onCall: {
          title: "Optimus On-Call",
          text: "Un bot Grok interne que j’ai mis en place pour le support de première et de deuxième ligne.",
        },
      },
    },
    mvEvents: {
      title: "M&V Events, dans les deux stores",
      text: "Les familles cumulent des points en scannant des codes QR lors d’activités, puis les échangent contre des récompenses. Je développe le front-end en React Native et TypeScript, et j’assure la maintenance de l’application sur Google Play et l’App Store.",
      link: "En savoir plus sur l’application",
    },
    agents: {
      title: "Je planifie et je relis. Les agents tapent.",
      text: "Chaque modification commence par un plan écrit et des règles claires dans AGENTS.md. Des agents équipés de skills la réalisent, le plus souvent dans Claude Code. Je lis le résultat, je le teste et je le renvoie jusqu’à ce qu’il soit bon.",
      link: "Ce que les agents IA m’ont appris",
      exampleLink: "Voir comment j’ai refait ce site avec Claude",
    },
  },

  timeline: {
    label: "Chronologie de mon parcours",
    thatsWhy: "Stage, 2021",
    codifly: "Web et mobile, de 2021 à 2022",
    mvEvents: "Application React Native, depuis 2022",
    teamSolutions: "Optimus ERP, depuis 2023",
    before:
      "Avant cela\u00a0: un bachelier professionnalisant en Multimedia & Creative Technologies à la Howest, de 2018 à 2021.",
  },

  optimusHome: {
    alt: "Écran d’accueil d’Optimus avec les menus ventes, opérations, logistique, RH, bureau et finances",
    theme: "Thème d’Optimus",
    black: "Thème noir",
    blue: "Thème bleu",
    viewLarger: "Agrandir",
    openLabel: "Agrandir l’écran d’accueil d’Optimus",
    dialogLabel: "Écran d’accueil d’Optimus, agrandi",
    close: "Fermer",
  },

  optimusGo: {
    intro: {
      before:
        "Trois applications mobiles qui complètent Optimus. J’ai participé à leur développement pendant quelques mois en 2023, et j’ai préparé les applications Optimus de plusieurs clients à leur utilisation. Toutes les trois sont sur ",
      link: "Google Play",
      after: ", et Go Field est aussi dans l’App Store.",
    },
    field: {
      text: "Pour les techniciens sur site\u00a0: leurs jobs, helpdesks, entretiens et sites.",
      alt: "Écran d’accueil de Go Field avec jobs, helpdesks, entretiens et sites",
    },
    time: {
      text: "Pour pointer à l’arrivée et au départ, et consulter les heures prestées.",
      alt: "Application Go Time avec un calendrier et des heures pointées",
    },
    connect: {
      text: "Pour les clients\u00a0: messages et demandes au helpdesk concernant leurs sites.",
      alt: "Écran d’accueil de Go Connect avec messages et helpdesks",
    },
  },

  about: {
    seoTitle: "À propos | Duncan De Vlaminck",
    seoDescription:
      "Des boutiques en ligne aux logiciels ERP\u00a0: le parcours complet de Duncan De Vlaminck, ses outils et ses principes de travail.",
    title: "Des boutiques en ligne à l’ERP",
    lead: "J’ai commencé par le développement web et mobile. Depuis 2023, je travaille sur des logiciels de gestion, où un seul écran peut décider de la semaine de toute une équipe. Aujourd’hui, j’en développe une bonne partie avec l’IA, dans le produit comme dans ma façon d’écrire du code.",
    historyTitle: "Mon parcours",
    history: {
      teamSolutions: {
        when: "Depuis 2023",
        title: "Software engineer, Team Solutions",
        text: "Outils de planning, automatisation par IA et développement FileMaker pour Optimus.",
        link: "Mon travail sur Optimus",
      },
      mvEvents: {
        when: "Depuis 2022",
        title: "Application M&V Events",
        text: "Une application React Native de cartes de fidélité et de récompenses, dont j’assure toujours la maintenance.",
        link: "L’application M&V Events",
      },
      codifly: {
        when: "De 2021 à 2022",
        title: "Développement web et mobile, Codifly",
        text: "Projets clients en React, React Native et Node.js.",
        link: "Mon travail chez Codifly",
      },
      thatsWhy: {
        when: "2021",
        title: "Stage, That’s Why",
        text: "Comparaison de Flutter et de React Native en créant une application de boutique en ligne avec chacun.",
      },
      howest: {
        when: "De 2018 à 2021",
        title: "Multimedia & Creative Technologies, Howest",
        text: "Bachelier professionnalisant.",
      },
      school: {
        when: "De 2016 à 2018",
        title: "TIC industrielles, KA Geraardsbergen",
        text: "Enseignement secondaire.",
      },
    },
    toolsTitle: "Mes outils",
    tools: {
      languages: { title: "Langages", text: "JavaScript, TypeScript, Go, SQL" },
      web: {
        title: "Web et mobile",
        text: "React, React Native, Next.js, Node.js, Flutter, API REST et GraphQL",
      },
      erp: { title: "ERP", text: "FileMaker, et des interfaces web qui s’y intègrent" },
      data: { title: "Données et hébergement", text: "PostgreSQL, Docker, Azure" },
      ai: {
        title: "IA",
        text: "API OpenAI, schémas JSON, Claude Code, Claude Design, Cursor, Codex, OpenCode",
      },
    },
    aiTitle: "Ce que les agents IA m’ont appris",
    ai: {
      checking:
        "Les premiers modèles avec lesquels j’ai programmé pouvaient se tromper tout en paraissant sûrs d’eux. Des prompts soignés aidaient un peu. J’ai appris à vérifier ce qu’ils disaient avant de m’en servir.",
      planning:
        "Plus tard, j’avais souvent trois agents ou plus en parallèle, chacun sur sa propre issue GitHub. J’ai alors vu à quel point le résultat dépend du plan, de la relecture et des tests.",
      focus:
        "Aujourd’hui, je travaille le plus souvent sur une seule issue à la fois, ou sur deux ou trois si elles sont petites. Je fais un plan, je laisse un agent le réaliser, puis je relis et je teste le résultat. Le plan et la vérification comptent le plus.",
    },
    exampleTitle: "Comment j’ai refait ce site",
    exampleLead:
      "En décembre 2026, j’ai repensé ce portfolio avec Claude. Le code est public sur GitHub.",
    example: {
      plan: {
        title: "J’ai fait le plan",
        text: "Claude devait d’abord étudier l’ancien site et me poser des questions. Ensuite venait un prototype, et seulement après, le code. J’ai gardé les technologies et exclu un formulaire de contact qui demande un backend.",
      },
      prototype: {
        title: "J’ai choisi à partir d’un prototype",
        text: "Claude a créé quatre designs. J’ai combiné des éléments de trois d’entre eux, puis j’ai relu deux autres versions. La première démo de planning ne fonctionnait pas comme les vrais outils. J’ai donc renvoyé Claude vers leur code et je l’ai fait refaire.",
      },
      build: {
        title: "Claude a développé le site",
        text: "Claude Code a transformé le prototype en pages et en démos, celles que vous voyez ici. Les tests automatiques ont tourné dans les moteurs de Chrome, Firefox et Safari. J’ai parcouru l’aperçu avant la mise en ligne.",
        link: "Pull request 48",
      },
      test: {
        title: "J’ai testé sur mon téléphone",
        text: "Après le lancement, j’ai maintenu le doigt sur un job dans une démo de planning pour le déplacer, mais mon téléphone a sélectionné le texte. Claude a corrigé cela et a ajouté un test. J’ai réessayé sur mon téléphone avant la mise en ligne de la correction.",
        link: "La correction pour téléphones",
      },
    },
    valuesTitle: "Ce qui compte pour moi",
    values: {
      people:
        "Je veux savoir comment les gens travaillent avant de modifier l’écran sur lequel ils le font.",
      code: "J’aime le code que la personne suivante peut lire, qu’il s’agisse d’un collègue ou d’un agent.",
      ai: "L’IA peut prendre en charge la partie répétitive. La décision doit rester humaine.",
    },
  },

  contact: {
    seoTitle: "Contact | Duncan De Vlaminck",
    seoDescription:
      "Contactez Duncan De Vlaminck par e-mail ou sur LinkedIn. À l’écoute de nouvelles opportunités, en néerlandais, en anglais ou en français.",
    title: "Discutons.",
    lead: "Je suis à l’écoute de nouvelles opportunités. L’e-mail est le moyen le plus rapide de me joindre, en néerlandais, en anglais ou en français.",
    email: "E-mail",
    cv: "CV, PDF en français",
    downloadCv: "Télécharger mon CV",
    place: "Grammont (Geraardsbergen), Belgique",
  },

  notFound: {
    seoTitle: "Page introuvable | Duncan De Vlaminck",
    title: "Cette page n’existe pas.",
    lead: "Le lien n’est peut-être plus à jour, ou l’adresse contient une faute de frappe. Ces pages-ci fonctionnent.",
    home: { label: "Qui je suis et ce que je développe", text: "Accueil" },
    work: { label: "Optimus, M&V Events et Codifly", text: "Projets" },
    planning: {
      label: "Deux petites versions d’outils que j’ai développés",
      text: "Démos de planning",
    },
    contact: { label: "E-mail, LinkedIn et CV", text: "Contact" },
  },

  work: {
    seoTitle: "Projets | Duncan De Vlaminck",
    seoDescription:
      "Les projets de Duncan De Vlaminck\u00a0: l’ERP Optimus chez Team Solutions, l’application M&V Events, des projets clients chez Codifly et un stage chez That’s Why.",
    title: "L’ERP le jour, des apps dans les deux stores.",
    optimus: {
      when: "Team Solutions, Ternat. Depuis 2023",
      text: "De nouveaux écrans de planning, une IA qui lit les factures et les confirmations de commande, de nouvelles fonctionnalités FileMaker, la mise en place chez de nouveaux clients et le passage à Azure.",
      link: "Voir mon travail sur Optimus",
    },
    mvEvents: {
      when: "Application mobile. Depuis 2022",
      text: "Une carte de fidélité pour les familles. Elles scannent des codes QR lors d’activités, cumulent des points et les échangent contre des récompenses. Développée avec React Native.",
      link: "Voir l’application M&V Events",
    },
    codifly: {
      when: "Codifly, Alost. De 2021 à 2022",
      text: "Des projets clients en React et React Native, avec des API en Node.js, Koa.js et GraphQL.",
      link: "Voir mon travail chez Codifly",
    },
    thatsWhy: {
      title: "Flutter ou React Native\u00a0?",
      when: "Stage chez That’s Why, Wevelgem. 2021",
      text: "J’ai créé la même application de boutique en ligne avec les deux frameworks et je les ai comparés. J’ai aussi fait de l’analyse technique et participé à des revues de code.",
      link: "En savoir plus sur mon parcours",
    },
  },

  optimusPage: {
    logoAlt: "Optimus business automation software",
    title: "Un ERP qui reste facile à utiliser",
    lead: "Optimus est la plateforme ERP de Team Solutions. Des entreprises de services et de projets l’utilisent pour les ventes, le planning, le stock, les RH et la facturation. Elle fonctionne sous FileMaker et j’y travaille depuis janvier 2023.",
    role: "Software engineer",
    when: "Depuis 2023",
    builtWith: "FileMaker, JavaScript, HTML et CSS, API OpenAI, SQL, Azure",
    tasksTitle: "Ce que j’y fais",
    tasksText:
      "Optimus est le travail de toute une équipe. J’ai travaillé dans presque toutes ses parties et je connais bien presque tous ses modules. Celui que je connais le mieux est Operations\u00a0: projets, helpdesk, entretiens, jobs, enregistrement du temps et le planning qui les relie.",
    tasks: {
      planning: {
        title: "Écrans de planning",
        text: "J’ai conçu et développé un nouveau planning pour les sites, les projets et les jobs. Les écrans sont des pages web intégrées à FileMaker.",
      },
      features: {
        title: "Fonctionnalités et corrections",
        text: "Je fais aussi avancer la partie FileMaker\u00a0: nouvelles fonctionnalités, améliorations et corrections de bugs dans toute la plateforme.",
      },
      customer: {
        title: "La mise en place chez de nouveaux clients",
        text: "J’ai participé à la mise en place d’Optimus chez plusieurs clients. Je m’occupe surtout de l’installation initiale du serveur, de l’application et de ce qui va avec. Sur demande, j’importe aussi des données ou j’adapte l’application. J’ai mis en place la facturation électronique via Peppol pour un grand nombre de nos clients.",
      },
      azure: {
        title: "Le passage à Azure",
        text: "Nous migrons les applications des clients de notre propre infrastructure belge vers Azure. Je travaille sur la migration des données, FileMaker Server, les liaisons API, le monitoring, les sauvegardes, les certificats SSL et les mises à niveau.",
      },
    },
    planningTitle: "Pourquoi j’ai refait les écrans de planning",
    planningText:
      "Sur ces écrans, les planificateurs décident qui fait quel job, et quand. Les anciens avaient atteint les limites des outils avec lesquels ils étaient faits.",
    planningStory: {
      before: {
        title: "Les anciens écrans",
        text: "Ils étaient faits uniquement avec FileMaker et xmCHART, un plug-in FileMaker qui dessine des graphiques. L’interface était vieillissante et on ne pouvait pas faire glisser un job vers un autre jour.",
      },
      choice: {
        title: "Pourquoi un web viewer",
        text: "Un web viewer affiche une page web dans une fenêtre FileMaker. J’ai ainsi pu développer le planning en HTML, CSS et JavaScript, sans les limites des modèles et des graphiques de FileMaker. Les planificateurs l’ouvrent toujours dans Optimus.",
      },
      webSide: {
        title: "Écrire la partie web",
        text: "La partie web n’était pas trop difficile, mais elle a pris du temps. Au début, j’écrivais le code à la main. Les agents de code étaient encore récents et les modèles d’IA étaient loin d’être aussi bons qu’aujourd’hui. J’ai commencé à utiliser l’IA quelques mois plus tard.",
      },
      hardPart: {
        title: "Le plus difficile, c’était FileMaker",
        text: "Échanger les données, enregistrer les modifications et garder le tout rapide a demandé du travail. Une modification dans le web viewer devait aussi arriver dans la fiche du job de la même manière qu’une modification dans FileMaker. Les entrées automatiques, les déclencheurs et les scripts créaient parfois des différences. Même le clic droit posait problème, car le menu contextuel d’Optimus avait priorité sur celui de la page web.",
      },
      now: {
        title: "Les nouveaux écrans",
        text: "Les planificateurs font glisser un job vers un autre jour ou un autre technicien, et filtrent ce qu’ils voient. Des indicateurs de charge montrent à quel point une journée est remplie. Ils peuvent aussi modifier plusieurs jobs à la fois.",
      },
    },
    tryDemos: "Essayer les démos de planning",
    emailTitle: "D’un e-mail à une fiche dans l’ERP",
    emailText:
      "Les e-mails entrants sont d’abord classés. Ensuite, l’API OpenAI lit les factures et les confirmations de commande et remplit un schéma JSON fixe, pour que FileMaker reçoive toujours les mêmes champs. Voici un exemple fictif. Choisissez un champ pour voir d’où il vient.",
    toolsTitle: "Des outils pour notre propre équipe",
    tools: {
      analyzer: {
        title: "Analyseur FileMaker",
        text: "Un outil web qui compare des applications FileMaker, avec un serveur MCP pour que les agents de code puissent aussi l’utiliser. Développé avec Go, Next.js et PostgreSQL.",
      },
      onCall: {
        title: "Optimus On-Call",
        text: "Un bot Grok que j’ai mis en place pour le support de première et de deuxième ligne.",
      },
    },
  },

  email: {
    fields: "Champs extraits",
    subject: "Confirmation de commande",
    greeting: "Cher client,",
    thanks: "Merci pour votre commande chez",
    supplier: "Pompes Mertens",
    pump: "4 x Circulateur CP-32",
    pumpPrice: "212,50\u00a0€ pièce",
    gasket: "10 x Jeu de joints 32 mm",
    gasketItem: "Joint 32",
    gasketPrice: "6,80\u00a0€ pièce",
    deliveryBefore: "Nous livrons le",
    deliveryDate: "jeudi 1er avril 2027",
    deliveryAfter: "à votre atelier.",
    total: "Total hors TVA\u00a0:",
    totalPrice: "918,00\u00a0€",
  },

  mvEventsPage: {
    role: "Développement front-end",
    logoAlt: "Logo de M&V Events",
    title: "Une carte de fidélité impossible à perdre",
    lead: "M&V Events organise des stages, des journées sportives, des ateliers et des activités en famille. Les enfants y cumulent des points. L’application remplace la carte en papier, et les points sont toujours dans la poche d’un parent.",
    stepsTitle: "Scanner, cumuler, choisir",
    steps: {
      scan: {
        title: "Scanner un code QR",
        text: "Lors d’une activité, un scan suffit pour ajouter des points à la carte d’un enfant.",
      },
      cards: {
        title: "Voir la carte se remplir",
        text: "Chaque enfant a sa carte, dans un seul profil familial.",
      },
      products: {
        title: "Choisir une récompense",
        text: "Les points s’échangent contre des produits dans la boutique, et la commande se suit dans l’application.",
      },
    },
    partTitle: "Ma contribution",
    part: {
      app: {
        title: "L’application",
        text: "Je développe le front-end mobile en React Native et Expo avec TypeScript\u00a0: profils, cartes, scanner, boutique et commandes. J’ai créé l’application avec deux amis. L’un s’est chargé du design et a un peu aidé pour le front-end, l’autre a développé le backend.",
      },
      data: {
        title: "Données et connexion",
        text: "Les écrans communiquent avec des API GraphQL et REST via Apollo Client, avec JWT pour la connexion.",
      },
      stores: {
        title: "Les deux stores",
        text: "J’ai publié l’application sur Google Play et l’App Store, et j’en assure toujours la maintenance.",
      },
      upkeep: {
        title: "La maintenance",
        text: "Nouvelles fonctionnalités, mises à jour de sécurité de Node.js et tests automatisés à chaque modification.",
      },
    },
  },

  codiflyPage: {
    title: "Mon premier emploi, à tous les niveaux de la stack",
    lead: "Codifly développe des logiciels web et mobiles pour ses clients. J’ai rejoint l’équipe après mon stage et j’ai travaillé sur ces projets d’octobre 2021 à août 2022.",
    role: "Développement web et mobile",
    where: "Codifly, Alost",
    when: "De 2021 à 2022",
    projectsTitle: "Quatre de ces projets",
    projects: {
      staffing: {
        title: "Application de planning du personnel",
        text: "Le personnel temporaire y indique ses disponibilités et y pointe ses heures. J’ai travaillé sur l’application React Native pour iOS et Android, y compris les notifications push.",
      },
      access: {
        title: "Application d’accès intelligent",
        text: "On ouvre des portes avec son téléphone et on partage l’accès avec d’autres personnes. J’ai travaillé sur l’application React Native et sur son API.",
      },
      roadside: {
        title: "Outil de dépannage routier",
        text: "Les dispatchers envoient des dépanneuses et voient chaque mise à jour en direct. J’ai travaillé sur l’application web, l’API et les documents PDF.",
      },
      vehicles: {
        title: "Réservation de véhicules pour une ville",
        text: "Le personnel de la ville réserve un véhicule en ligne. J’ai travaillé sur les écrans de réservation et sur l’API.",
      },
    },
    tasksTitle: "Ce que j’y ai fait",
    tasks: {
      apps: {
        title: "Applications web et mobiles",
        text: "De nouvelles fonctionnalités en React et React Native, dans du code commencé par d’autres.",
      },
      apis: {
        title: "API",
        text: "La logique derrière ces écrans, en Node.js avec Koa.js et GraphQL.",
      },
      shipping: {
        title: "Corrections et mises en production",
        text: "Trouver les bugs, les corriger et déployer le résultat.",
      },
    },
    note: "Les projets appartiennent aux clients de Codifly, je les décris donc sans les nommer.",
    visit: "Visiter codifly.be",
  },

  planningDemos: {
    week: "Semaine 13, 2027",
    legend: "Couleurs des jobs",
    projects: {
      title: "Planning des projets",
      windowTitle: "Planning des projets",
      hint: "Faites glisser un job jaune vers un autre jour, ou touchez-le puis touchez un jour.",
      text: "Une ligne par projet, avec les heures par qualification\u00a0: budgétées (B), réalisées (R), planifiées mais encore ouvertes (OP) et encore à planifier (OTP). Déplacez un job vers un autre jour, ou faites glisser une qualification sur un jour pour en planifier un nouveau, et les chiffres suivent.",
      filter: "Filtrer les projets",
      placeholder: "Ex.\u00a0: clinique",
    },
    jobs: {
      title: "Planning des jobs",
      windowTitle: "Planning des jobs",
      hint: "Faites glisser un job non attribué vers un technicien, ou touchez-le puis touchez un jour.",
      text: "La même semaine, par technicien. La barre montre à quel point une journée est remplie\u00a0: vert sous 6 heures, jaune jusqu’à 8, rouge au-delà.",
      pill: "Afficher sur chaque job",
      start: "Début",
      hours: "Heures",
      skills: "Filtrer par qualification",
      allSkills: "Toutes",
      search: "Rechercher les jobs",
    },
  },

  planning: {
    decimalSeparator: ",",
    dayNames: {
      none: "Sans jour",
      mon: "lun.",
      tue: "mar.",
      wed: "mer.",
      thu: "jeu.",
      fri: "ven.",
      sat: "sam.",
      sun: "dim.",
    },
    week: "Semaine 13",
    noDayYet: "semaine 13, sans jour",
    status: { open: "Ouvert", done: "Terminé", cancelled: "Annulé" },
    jobLabel: { open: "Job ouvert", done: "Job terminé", cancelled: "Job annulé" },
    locked: {
      done: "Ce job est terminé, il reste donc à sa place.",
      cancelled: "Ce job est annulé, il reste donc à sa place.",
    },
    selected: "Élément sélectionné. Choisissez maintenant un jour dans la grille.",
    selectedWithKeys: "Élément sélectionné. Déplacez le job avec les flèches du clavier.",
    nothingSelected: "Aucune sélection.",

    projectsHeading: "Projets",
    skillsHeading: "Qualifications",
    skillsHint: "Glissez vers un jour pour planifier",
    skill: "Qual.",
    columns: {
      budgeted: { short: "B", long: "Heures budgétées" },
      realised: { short: "R", long: "Heures réalisées" },
      percent: { short: "% R", long: "Réalisé, en pour cent du budget" },
      planned: { short: "OP", long: "Heures planifiées, encore ouvertes" },
      toPlan: { short: "OTP", long: "Heures encore à planifier" },
    },
    total: "Total",
    hoursPerDay: "Heures par jour",
    noProjects: "Aucun projet ne correspond à ce filtre.",
    planSkillBefore: "Planifier ",
    planSkillAfter: " pour {project}. Heures\u00a0: ",
    noSkillOnProject: "{project}\u00a0: pas de travaux {skill}, le job reste donc à sa place.",
    moved: "Job {skill} déplacé vers {project}, {day}.",
    otherProject: "Une qualification ne peut être planifiée que sur son propre projet.",
    added: "Nouveau job {skill} de {hours} heures pour {project}, {day}.",

    techniciansHeading: "Techniciens",
    hourUnit: "h",
    unassignedHeading: "Jobs non attribués",
    unassignedOne: "{count} job, {time} heures",
    unassignedMany: "{count} jobs, {time} heures",
    unassigned: "{job} n’est plus attribué.",
    assigned: "{job} est planifié pour {technician}, {day}{warning}.",
    absences: {
      holiday: { label: "Jour férié", warning: ", mais c’est un jour férié" },
      leave: { label: "Congé", warning: ", mais un congé est prévu ce jour-là" },
      training: { label: "Formation", warning: ", mais une formation est prévue ce jour-là" },
    },
    teams: { east: "Équipe Est", air: "Équipe Air", water: "Équipe Eau" },

    projectStatus: { inProgress: "En cours", toPlan: "À planifier", planned: "Planifié" },
    projects: {
      school: { name: "École du Port", site: "Nouvelle aile est" },
      clinic: { name: "Clinique des Tilleuls", site: "Ventilation" },
      depot: { name: "Dépôt Nord", site: "Bureaux, rez-de-chaussée" },
      apartments: { name: "Résidence du Moulin", site: "Coffrets de compteurs" },
    },
    tasks: {
      mainBoard: "Tableau principal",
      lighting: "Éclairage, étage 1",
      doorEntry: "Panne du parlophone",
      chargingPoints: "Bornes de recharge",
      airUnit: "Groupe de ventilation",
      ductwork: "Gaines de ventilation",
      yearlyService: "Entretien annuel",
      boiler: "Contrôle du boiler",
      pipes: "Tuyaux des sanitaires",
      valve: "Vanne qui fuit",
      filters: "Remplacement des filtres",
      meterCabinet: "Nouveau coffret de compteur",
      emergencyLight: "Éclairage de secours",
    },
  },
};
