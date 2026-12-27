import type { Copy } from ".";

/** Dutch as it is written in Belgium. */
export const nl: Copy = {
  htmlLang: "nl-BE",
  ogLocale: "nl_BE",
  socialImage: {
    src: "/og/portfolio-preview-nl.png",
    alt: "Ik ben Duncan, een software engineer die bouwt met AI. Portret van Duncan De Vlaminck op een oranje achtergrond.",
  },
  downloadCv: "Download mijn cv",
  portraitAlt: "Portret van Duncan De Vlaminck",

  header: {
    navigation: "Hoofdnavigatie",
    languages: "Taal",
    skipLink: "Naar de inhoud",
    work: "Werk",
    about: "Over mij",
    contact: "Contact",
  },
  footer: {
    title: "Laten we praten.",
    text: "Ik sta open voor nieuwe kansen. Mijn thuisbasis is Geraardsbergen. Ik spreek Nederlands, Engels en Frans.",
  },

  projects: {
    optimus: {
      title: "Optimus ERP",
      seoTitle: "Optimus ERP | Duncan De Vlaminck",
      seoDescription:
        "Mijn werk aan Optimus, het ERP-platform van Team Solutions: planningsschermen, AI die facturen en orderbevestigingen leest, FileMaker-functies en de overstap naar Azure.",
    },
    mvEvents: {
      title: "M&V Events-app",
      seoTitle: "M&V Events-app | Duncan De Vlaminck",
      seoDescription:
        "Een React Native-app voor M&V Events. Gezinnen scannen QR-codes op activiteiten, sparen punten en ruilen die in voor beloningen. Op Google Play en in de App Store.",
    },
    codifly: {
      title: "Web en mobiel bij Codifly",
      seoTitle: "Web en mobiel bij Codifly | Duncan De Vlaminck",
      seoDescription:
        "Klantprojecten bij Codifly in 2021 en 2022: web- en mobiele apps in React en React Native, met API’s in Node.js, Koa.js en GraphQL.",
    },
  },
  nextProject: "Volgend project",
  projectFacts: { role: "Rol", where: "Waar", when: "Wanneer", builtWith: "Gebouwd met" },

  mvScreens: {
    cards: "Spaarkaart met punten in de M&V Events-app",
    products: "Shop met beloningen in de M&V Events-app",
    scan: "QR-scanner in de M&V Events-app",
  },

  home: {
    seoTitle: "Duncan De Vlaminck | Software engineer",
    seoDescription:
      "Software engineer in België die ERP-, web- en mobiele software bouwt met AI. Probeer de planningsdemo’s en bekijk het werk.",
    title: "Ik ben Duncan, een software engineer die bouwt met AI.",
    lead: "Ik bouw al ongeveer vijf jaar ERP-, web- en mobiele software. Op dit moment maak ik planningstools en AI-automatisering voor Optimus, het ERP-platform van Team Solutions, met ongeveer 1.000 gebruikers.",
    seeWork: "Bekijk mijn werk",
    optimus: {
      title: "Optimus, het ERP waaraan ik werk",
      text: "Service- en projectbedrijven regelen er hun hele werking mee, van de eerste offerte tot de laatste factuur. Een twintigtal klanten werkt ermee, samen goed voor ongeveer 1.000 gebruikers. Veel van hen zijn techniekers die de mobiele apps gebruiken. Bij Team Solutions bouw ik nieuwe functies en maak ik oude FileMaker-schermen opnieuw met JavaScript. Ik help ook om de applicaties van onze klanten te verhuizen van onze eigen Belgische infrastructuur naar Azure.",
      link: "Lees meer over mijn werk aan Optimus",
    },
    planning: {
      // The soft hyphen lets the long word break on a phone.
      title: "Nieuwe plannings\u00adschermen voor Optimus",
      text: "Ik heb deze schermen ontworpen en gebouwd om de oude FileMaker-schermen te vervangen. De twee demo’s hieronder zijn kleine versies voor deze site, met verzonnen projecten en mensen. Versleep wat je wil, of tik op een job en daarna op de plaats waar die moet komen. Op een telefoon hou je een job even vast voor je ze versleept, en veeg je om door de tabellen te scrollen.",
    },
    tools: {
      title: "AI en interne tools bij Team Solutions",
      items: {
        documents: {
          title: "Van document naar ERP-data",
          text: "Inkomende e-mails worden geclassificeerd. Facturen en orderbevestigingen worden gestructureerde ERP-data, met de OpenAI API en JSON-schema’s.",
        },
        analyzer: {
          title: "FileMaker-analyzer",
          text: "Een interne webtool die FileMaker-applicaties vergelijkt, met een MCP-server. Gebouwd met Go, Next.js en PostgreSQL.",
        },
        onCall: {
          title: "Optimus On-Call",
          text: "Een interne Grok-bot die ik heb opgezet voor eerste- en tweedelijnssupport.",
        },
      },
    },
    mvEvents: {
      title: "M&V Events, in beide appstores",
      text: "Gezinnen sparen punten door QR-codes te scannen op activiteiten en ruilen die daarna in voor beloningen. Ik bouw de front-end in React Native en TypeScript, en onderhoud de app op Google Play en in de App Store.",
      link: "Lees meer over de app",
    },
    agents: {
      title: "Ik plan en controleer. Agents typen.",
      text: "Elke wijziging begint met een geschreven plan en duidelijke regels in AGENTS.md. Agents met skills voeren ze uit, meestal in Claude Code. Ik lees het resultaat na, test het en stuur het terug tot het goed is.",
      link: "Wat AI-agents me geleerd hebben",
      exampleLink: "Bekijk hoe ik deze site met Claude vernieuwde",
    },
  },

  timeline: {
    label: "Tijdlijn van mijn loopbaan",
    thatsWhy: "Stage, 2021",
    codifly: "Web en mobiel, 2021 tot 2022",
    mvEvents: "React Native-app, 2022 tot nu",
    teamSolutions: "Optimus ERP, 2023 tot nu",
    before:
      "Daarvoor: een professionele bachelor Multimedia & Creative Technologies aan Howest, 2018 tot 2021.",
  },

  optimusHome: {
    alt: "Startscherm van Optimus met menu’s voor verkoop, operaties, supply chain, HR, kantoor en financiën",
    theme: "Thema van Optimus",
    black: "Zwart thema",
    blue: "Blauw thema",
    viewLarger: "Groter bekijken",
    openLabel: "Het startscherm van Optimus groter bekijken",
    dialogLabel: "Startscherm van Optimus, groter",
    close: "Sluiten",
  },

  optimusGo: {
    intro: {
      before:
        "Drie telefoonapps die bij Optimus horen. In 2023 heb ik er enkele maanden aan meegebouwd, en ik heb de Optimus-applicaties van verschillende klanten ervoor klaargemaakt. Ze staan alle drie op ",
      link: "Google Play",
      after: ", en Go Field staat ook in de App Store.",
    },
    field: {
      text: "Voor techniekers op de baan: hun jobs, helpdesks, onderhoud en sites.",
      alt: "Startscherm van Go Field met jobs, helpdesks, onderhoud en sites",
    },
    time: {
      text: "Om in en uit te klokken en de gewerkte uren te bekijken.",
      alt: "Go Time-app met een kalender en geklokte uren",
    },
    connect: {
      text: "Voor klanten: berichten en helpdeskaanvragen over hun sites.",
      alt: "Startscherm van Go Connect met berichten en helpdesks",
    },
  },

  about: {
    seoTitle: "Over mij | Duncan De Vlaminck",
    seoDescription:
      "Hoe Duncan De Vlaminck van webshops bij ERP-software terechtkwam, met de volledige loopbaan, tools en werkprincipes.",
    title: "Van webshops naar ERP",
    lead: "Ik ben begonnen in web- en mobiele ontwikkeling. Sinds 2023 werk ik aan bedrijfssoftware, waar één scherm kan bepalen hoe een heel team zijn week doorbrengt. Vandaag bouw ik er veel van met AI, zowel in het product als in hoe ik code schrijf.",
    historyTitle: "Hoe ik hier gekomen ben",
    history: {
      teamSolutions: {
        when: "2023 tot nu",
        title: "Software engineer, Team Solutions",
        text: "Planningstools, AI-automatisering en FileMaker-ontwikkeling voor Optimus.",
        link: "Mijn werk aan Optimus",
      },
      mvEvents: {
        when: "2022 tot nu",
        title: "M&V Events-app",
        text: "Een React Native-app voor spaarkaarten en beloningen, die ik nog altijd onderhoud.",
        link: "De M&V Events-app",
      },
      codifly: {
        when: "2021 tot 2022",
        title: "Web- en mobiel ontwikkelaar, Codifly",
        text: "Klantprojecten in React, React Native en Node.js.",
        link: "Mijn werk bij Codifly",
      },
      thatsWhy: {
        when: "2021",
        title: "Stage, That’s Why",
        text: "Flutter en React Native vergeleken door met beide een webshopapp te bouwen.",
      },
      howest: {
        when: "2018 tot 2021",
        title: "Multimedia & Creative Technologies, Howest",
        text: "Professionele bachelor.",
      },
      school: {
        when: "2016 tot 2018",
        title: "Industriële ICT, KA Geraardsbergen",
        text: "Secundair onderwijs.",
      },
    },
    toolsTitle: "Waar ik mee werk",
    tools: {
      languages: { title: "Programmeertalen", text: "JavaScript, TypeScript, Go, SQL" },
      web: {
        title: "Web en mobiel",
        text: "React, React Native, Next.js, Node.js, Flutter, REST- en GraphQL-API’s",
      },
      erp: { title: "ERP", text: "FileMaker, en webinterfaces die erin draaien" },
      data: { title: "Data en hosting", text: "PostgreSQL, Docker, Azure" },
      ai: {
        title: "AI",
        text: "OpenAI API, JSON-schema’s, Claude Code, Claude Design, Cursor, Codex, OpenCode",
      },
    },
    aiTitle: "Wat AI-agents me geleerd hebben",
    ai: {
      checking:
        "De eerste modellen waarmee ik programmeerde, konden fout zijn en toch heel zeker klinken. Zorgvuldige prompts hielpen een beetje. Ik leerde om na te kijken wat ze zeiden voor ik het gebruikte.",
      planning:
        "Later had ik vaak drie of meer agents tegelijk aan het werk, elk aan een eigen GitHub-issue. Toen zag ik hoe hard het resultaat afhangt van het plan, de review en de tests.",
      focus:
        "Nu werk ik meestal aan één issue tegelijk, of aan twee of drie als ze klein zijn. Ik maak een plan, laat een agent het uitvoeren, en daarna controleer en test ik het resultaat. Het plannen en het controleren zijn het belangrijkst.",
    },
    exampleTitle: "Hoe ik deze site vernieuwde",
    exampleLead:
      "In december 2026 heb ik dit portfolio met Claude opnieuw ontworpen. De code staat openbaar op GitHub.",
    example: {
      plan: {
        title: "Ik maakte het plan",
        text: "Claude moest eerst de oude site bekijken en me vragen stellen. Daarna kwam een prototype, en pas dan de code. Ik behield de technologie en wilde geen contactformulier waar een backend voor nodig is.",
      },
      prototype: {
        title: "Ik koos uit een prototype",
        text: "Claude maakte vier ontwerpen. Ik combineerde delen van drie ervan en bekeek daarna nog twee versies. De eerste planningsdemo werkte niet zoals de echte tools, dus verwees ik Claude naar de code daarvan en liet ik de demo opnieuw maken.",
      },
      build: {
        title: "Claude bouwde de site",
        text: "Claude Code maakte van het prototype de pagina’s en demo’s die je hier ziet. De automatische tests liepen in de engines van Chrome, Firefox en Safari. Ik bekeek de preview voor alles live ging.",
        link: "Pull request 48",
      },
      test: {
        title: "Ik testte op mijn gsm",
        text: "Na de lancering hield ik een job in een planningsdemo ingedrukt om die te verslepen, maar mijn gsm selecteerde de tekst. Claude loste dat op en voegde een test toe. Ik probeerde het opnieuw op mijn gsm voor de oplossing live ging.",
        link: "De oplossing voor gsm’s",
      },
    },
    valuesTitle: "Wat ik belangrijk vind",
    values: {
      people:
        "Ik wil weten hoe mensen hun werk doen voor ik het scherm verander waarop ze het doen.",
      code: "Ik hou van code die de volgende persoon kan lezen, of dat nu een collega of een agent is.",
      ai: "AI kan het repetitieve deel overnemen. De beslissing hoort nog altijd bij een mens.",
    },
  },

  contact: {
    seoTitle: "Contact | Duncan De Vlaminck",
    seoDescription:
      "Mail Duncan De Vlaminck of neem contact op via LinkedIn. Staat open voor nieuwe kansen, in het Nederlands, Engels of Frans.",
    title: "Laten we praten.",
    lead: "Ik sta open voor nieuwe kansen. Via e-mail bereik je me het snelst, in het Nederlands, Engels of Frans.",
    email: "E-mail",
    cv: "Cv, pdf in het Nederlands",
    downloadCv: "Download mijn cv",
    place: "Geraardsbergen, België",
  },

  notFound: {
    seoTitle: "Pagina niet gevonden | Duncan De Vlaminck",
    title: "Deze pagina bestaat niet.",
    lead: "Misschien is de link verouderd of staat er een tikfout in het adres. Deze pagina’s werken wel.",
    home: { label: "Wie ik ben en wat ik bouw", text: "Home" },
    work: { label: "Optimus, M&V Events en Codifly", text: "Werk" },
    planning: { label: "Twee kleine versies van tools die ik bouwde", text: "Planningsdemo’s" },
    contact: { label: "E-mail, LinkedIn en cv", text: "Contact" },
  },

  work: {
    seoTitle: "Werk | Duncan De Vlaminck",
    seoDescription:
      "Projecten van Duncan De Vlaminck: het Optimus-ERP bij Team Solutions, de M&V Events-app, klantprojecten bij Codifly en een stage bij That’s Why.",
    title: "Overdag ERP, en apps in beide stores.",
    optimus: {
      when: "Team Solutions, Ternat. 2023 tot nu",
      text: "Nieuwe planningsschermen, AI die facturen en orderbevestigingen leest, nieuwe FileMaker-functies, de opstart van nieuwe klanten en de overstap naar Azure.",
      link: "Bekijk mijn werk aan Optimus",
    },
    mvEvents: {
      when: "Mobiele app. 2022 tot nu",
      text: "Een spaarkaart voor gezinnen. Ze scannen QR-codes op activiteiten, sparen punten en ruilen die in voor beloningen. Gebouwd met React Native.",
      link: "Bekijk de M&V Events-app",
    },
    codifly: {
      when: "Codifly, Aalst. 2021 tot 2022",
      text: "Klantprojecten in React en React Native, met daarachter API’s in Node.js, Koa.js en GraphQL.",
      link: "Bekijk mijn werk bij Codifly",
    },
    thatsWhy: {
      title: "Flutter of React Native?",
      when: "Stage bij That’s Why, Wevelgem. 2021",
      text: "Ik bouwde dezelfde webshopapp in beide frameworks en vergeleek ze. Ik deed ook technische analyse en nam deel aan codereviews.",
      link: "Meer over hoe ik hier gekomen ben",
    },
  },

  optimusPage: {
    logoAlt: "Optimus business automation software",
    title: "Een ERP dat vlot blijft werken",
    lead: "Optimus is het ERP-platform van Team Solutions. Service- en projectbedrijven gebruiken het voor verkoop, planning, voorraad, HR en facturatie. Het draait op FileMaker en ik werk eraan sinds januari 2023.",
    role: "Software engineer",
    when: "2023 tot nu",
    builtWith: "FileMaker, JavaScript, HTML en CSS, OpenAI API, SQL, Azure",
    tasksTitle: "Wat ik eraan doe",
    tasksText:
      "Optimus is het werk van een heel team. Ik heb in bijna elk onderdeel gewerkt en ken bijna alle modules goed. Operations ken ik het best: projecten, helpdesk, onderhoud, jobs, tijdsregistratie en de planning errond.",
    tasks: {
      planning: {
        title: "Planningsschermen",
        text: "Ik heb een nieuwe planning ontworpen en gebouwd voor sites, projecten en jobs. De schermen draaien als webpagina’s in FileMaker.",
      },
      features: {
        title: "Functies en bugfixes",
        text: "Ik werk ook verder aan de FileMaker-kant: nieuwe functies, verbeteringen en bugfixes in het hele platform.",
      },
      customer: {
        title: "Nieuwe klanten opstarten",
        text: "Ik heb bij verschillende klanten meegewerkt aan de opstart van Optimus. Meestal zorg ik voor de eerste installatie van de server, de applicatie en wat erbij hoort. Als het gevraagd wordt, importeer ik ook data of pas ik de applicatie aan. Voor veel van onze klanten heb ik e-facturatie via Peppol opgezet.",
      },
      azure: {
        title: "De overstap naar Azure",
        text: "We verhuizen de applicaties van klanten van onze eigen Belgische infrastructuur naar Azure. Ik werk aan datamigratie, FileMaker Server, API-koppelingen, monitoring, back-ups, SSL-certificaten en upgrades.",
      },
    },
    planningTitle: "Waarom ik de plannings\u00adschermen opnieuw heb gebouwd",
    planningText:
      "Planners beslissen op deze schermen wie welke job doet, en wanneer. De oude schermen botsten op de grenzen van de tools waarmee ze gemaakt waren.",
    planningStory: {
      before: {
        title: "De oude schermen",
        text: "Ze waren gebouwd met alleen FileMaker en xmCHART, een FileMaker-plug-in die grafieken tekent. De interface was verouderd en je kon een job niet naar een andere dag slepen.",
      },
      choice: {
        title: "Waarom een webviewer",
        text: "Een webviewer toont een webpagina in een FileMaker-venster. Zo kon ik de planning bouwen met HTML, CSS en JavaScript, zonder de beperkingen van FileMaker-lay-outs en grafieken. Planners openen ze nog altijd in Optimus.",
      },
      webSide: {
        title: "De webkant schrijven",
        text: "De webkant was niet al te moeilijk, maar kostte wel tijd. In het begin schreef ik de code met de hand. Coding agents waren nog nieuw en de AI-modellen waren lang niet zo goed als die van vandaag. Enkele maanden later begon ik AI te gebruiken.",
      },
      hardPart: {
        title: "Het moeilijkste was FileMaker",
        text: "Data ophalen en terugsturen, wijzigingen bewaren en alles snel houden vroeg veel werk. Een wijziging in de webviewer moest ook op dezelfde manier in het jobrecord terechtkomen als een wijziging in FileMaker. Door auto-enter-velden, veldtriggers en scripts was er soms een verschil. Zelfs rechtsklikken was een probleem, omdat het rechtsklikmenu van Optimus voorrang kreeg op dat van de webpagina.",
      },
      now: {
        title: "De nieuwe schermen",
        text: "Planners slepen een job naar een andere dag of technieker en filteren wat ze zien. Bezettingsbalken tonen hoe vol een dag zit. Ze kunnen ook meerdere jobs tegelijk wijzigen.",
      },
    },
    tryDemos: "Probeer de planningsdemo’s",
    emailTitle: "Van een e-mail naar een record in het ERP",
    emailText:
      "Inkomende e-mails worden eerst geclassificeerd. Daarna leest de OpenAI API facturen en orderbevestigingen en vult die een vast JSON-schema in, zodat FileMaker altijd dezelfde velden krijgt. Hieronder staat een verzonnen voorbeeld. Kies een veld om te zien waar het vandaan komt.",
    toolsTitle: "Tools voor ons eigen team",
    tools: {
      analyzer: {
        title: "FileMaker-analyzer",
        text: "Een webtool die FileMaker-applicaties vergelijkt, met een MCP-server zodat ook coding agents hem kunnen gebruiken. Gebouwd met Go, Next.js en PostgreSQL.",
      },
      onCall: {
        title: "Optimus On-Call",
        text: "Een Grok-bot die ik heb opgezet voor eerste- en tweedelijnssupport.",
      },
    },
  },

  email: {
    fields: "Uitgelezen velden",
    subject: "Orderbevestiging",
    greeting: "Beste klant,",
    thanks: "Bedankt voor uw bestelling bij",
    supplier: "Mertens Pompen",
    pump: "4 x Circulatiepomp CP-32",
    pumpPrice: "€ 212,50 per stuk",
    gasket: "10 x Dichtingsset 32 mm",
    gasketItem: "Dichting 32",
    gasketPrice: "€ 6,80 per stuk",
    deliveryBefore: "We leveren op",
    deliveryDate: "donderdag 1 april 2027",
    deliveryAfter: "in uw atelier.",
    total: "Totaal exclusief btw:",
    totalPrice: "€ 918,00",
  },

  mvEventsPage: {
    role: "Frontend developer",
    logoAlt: "Logo van M&V Events",
    title: "Een spaarkaart die je niet kan verliezen",
    lead: "M&V Events organiseert kampen, sportdagen, workshops en gezinsactiviteiten. Kinderen sparen er punten. De app vervangt de papieren kaart, dus de punten zitten altijd in de broekzak van een ouder.",
    stepsTitle: "Scannen, sparen, kiezen",
    steps: {
      scan: {
        title: "Scan een QR-code",
        text: "Op een activiteit krijgt de kaart van een kind punten met één scan.",
      },
      cards: {
        title: "Zie de kaart vollopen",
        text: "Elk kind heeft een kaart, allemaal in één gezinsprofiel.",
      },
      products: {
        title: "Kies een beloning",
        text: "Met punten koop je producten in de shop, en de bestelling kan je volgen in de app.",
      },
    },
    partTitle: "Mijn aandeel",
    part: {
      app: {
        title: "De app zelf",
        text: "Ik bouw de mobiele front-end in React Native en Expo met TypeScript: profielen, kaarten, scanner, shop en bestellingen. Ik maakte de app met twee vrienden. De ene ontwierp ze en hielp een beetje mee aan de front-end, de andere bouwde de backend.",
      },
      data: {
        title: "Data en aanmelden",
        text: "De schermen praten via Apollo Client met GraphQL- en REST-API’s, met JWT om aan te melden.",
      },
      stores: {
        title: "Beide appstores",
        text: "Ik heb de app gepubliceerd op Google Play en in de App Store, en ik onderhoud ze nog altijd.",
      },
      upkeep: {
        title: "De app gezond houden",
        text: "Nieuwe functies, beveiligingsupdates voor Node.js en geautomatiseerde tests die bij elke wijziging draaien.",
      },
    },
  },

  codiflyPage: {
    title: "Mijn eerste job, op elke laag van de stack",
    lead: "Codifly bouwt web- en mobiele software voor klanten. Ik begon er na mijn stage en werkte van oktober 2021 tot augustus 2022 aan hun projecten.",
    role: "Web- en mobiel ontwikkelaar",
    where: "Codifly, Aalst",
    when: "2021 tot 2022",
    projectsTitle: "Vier van de projecten",
    projects: {
      staffing: {
        title: "App voor personeelsplanning",
        text: "Tijdelijke medewerkers geven er hun beschikbaarheid in door en klokken ermee in. Ik werkte aan de React Native-app voor iOS en Android, ook aan de pushmeldingen.",
      },
      access: {
        title: "App voor slimme toegang",
        text: "Mensen openen deuren met hun gsm en delen de toegang met anderen. Ik werkte aan de React Native-app en de API erachter.",
      },
      roadside: {
        title: "Tool voor pechverhelping",
        text: "Dispatchers sturen takelwagens uit en zien elke update live. Ik werkte aan de webapp, de API en de pdf-documenten.",
      },
      vehicles: {
        title: "Voertuigreservaties voor een stad",
        text: "Stadsmedewerkers reserveren online een voertuig. Ik werkte aan de reservatieschermen en de API.",
      },
    },
    tasksTitle: "Wat ik er deed",
    tasks: {
      apps: {
        title: "Web- en mobiele apps",
        text: "Nieuwe functies in React en React Native, in codebases die anderen waren begonnen.",
      },
      apis: {
        title: "API’s",
        text: "De logica achter die schermen, in Node.js met Koa.js en GraphQL.",
      },
      shipping: {
        title: "Bugs oplossen en opleveren",
        text: "Bugs zoeken, ze oplossen en het resultaat deployen.",
      },
    },
    note: "De projecten zijn van klanten van Codifly, dus ik beschrijf ze zonder namen.",
    visit: "Bezoek codifly.be",
  },

  planningDemos: {
    week: "Week 13, 2027",
    legend: "Kleuren van de jobs",
    projects: {
      title: "Projectplanning",
      windowTitle: "Projectplanning",
      hint: "Sleep een gele job naar een andere dag, of tik erop en tik daarna op een dag.",
      text: "Eén rij per project, met de uren per kwalificatie: gebudgetteerd (B), gerealiseerd (R), open gepland (OGP) en nog te plannen (OTP). Verplaats een job naar een andere dag, of sleep een kwalificatie naar een dag om een nieuwe job te plannen, en de cijfers volgen.",
      filter: "Filter projecten",
      placeholder: "Probeer: kliniek",
    },
    jobs: {
      title: "Jobplanning",
      windowTitle: "Projectjobplanning",
      hint: "Sleep een niet-toegewezen job naar een technieker, of tik erop en tik daarna op een dag.",
      text: "Dezelfde week per technieker. De balk toont hoe vol een dag zit: groen onder 6 uur, geel tot en met 8, rood daarboven.",
      pill: "Tonen op elke job",
      start: "Start",
      hours: "Uren",
      skills: "Filter op kwalificatie",
      allSkills: "Alle",
      search: "Zoek jobs",
    },
  },

  planning: {
    decimalSeparator: ",",
    dayNames: {
      none: "Geen dag",
      mon: "ma",
      tue: "di",
      wed: "wo",
      thu: "do",
      fri: "vr",
      sat: "za",
      sun: "zo",
    },
    week: "Week 13",
    noDayYet: "week 13, nog geen dag",
    status: { open: "Open", done: "Gedaan", cancelled: "Geannuleerd" },
    jobLabel: { open: "Open job", done: "Job gedaan", cancelled: "Geannuleerde job" },
    locked: {
      done: "Die job is gedaan, dus die blijft staan.",
      cancelled: "Die job is geannuleerd, dus die blijft staan.",
    },
    selected: "Geselecteerd. Kies nu een dag in het rooster.",
    selectedWithKeys: "Geselecteerd. Verplaats de job met de pijltjestoetsen.",
    nothingSelected: "Niets geselecteerd.",

    projectsHeading: "Projecten",
    skillsHeading: "Kwalificaties",
    skillsHint: "Sleep naar een dag om te plannen",
    skill: "Kwal.",
    columns: {
      budgeted: { short: "B", long: "Gebudgetteerde uren" },
      realised: { short: "R", long: "Gerealiseerde uren" },
      percent: { short: "% R", long: "Gerealiseerd, procent van het budget" },
      planned: { short: "OGP", long: "Open geplande uren" },
      toPlan: { short: "OTP", long: "Nog te plannen uren" },
    },
    total: "Totaal",
    hoursPerDay: "Uren per dag",
    noProjects: "Geen projecten voor die filter.",
    planSkillBefore: "Plan ",
    planSkillAfter: " voor {project}. Uren: ",
    noSkillOnProject: "{project} heeft geen {skill}-werk, dus de job blijft staan.",
    moved: "{skill}-job verplaatst naar {project}, {day}.",
    otherProject: "Een kwalificatie kan je alleen op haar eigen project plannen.",
    added: "Nieuwe {skill}-job van {hours} uur voor {project}, {day}.",

    techniciansHeading: "Techniekers",
    hourUnit: "u",
    unassignedHeading: "Niet-toegewezen jobs",
    unassignedOne: "{count} job, {time} uur",
    unassignedMany: "{count} jobs, {time} uur",
    unassigned: "{job} is weer niet toegewezen.",
    assigned: "{job} is gepland voor {technician} op {day}{warning}.",
    absences: {
      holiday: { label: "Feestdag", warning: ", maar dat is een feestdag" },
      leave: { label: "Verlof", warning: ", maar die dag is er verlof" },
      training: { label: "Opleiding", warning: ", maar die dag is er opleiding" },
    },
    teams: { east: "Team Oost", air: "Team Lucht", water: "Team Water" },

    projectStatus: { inProgress: "In uitvoering", toPlan: "Te plannen", planned: "Gepland" },
    projects: {
      school: { name: "Havenschool", site: "Nieuwe oostvleugel" },
      clinic: { name: "Lindekliniek", site: "Ventilatie" },
      depot: { name: "Depot Noord", site: "Kantoren, gelijkvloers" },
      apartments: { name: "Residentie Molen", site: "Meterkasten" },
    },
    tasks: {
      mainBoard: "Hoofdbord",
      lighting: "Verlichting, verdieping 1",
      doorEntry: "Defecte parlofoon",
      chargingPoints: "Laadpalen",
      airUnit: "Luchtgroep",
      ductwork: "Luchtkanalen",
      yearlyService: "Jaarlijks onderhoud",
      boiler: "Nazicht boiler",
      pipes: "Leidingen sanitair",
      valve: "Lekkende kraan",
      filters: "Filters vervangen",
      meterCabinet: "Nieuwe meterkast",
      emergencyLight: "Noodverlichting",
    },
  },
};
