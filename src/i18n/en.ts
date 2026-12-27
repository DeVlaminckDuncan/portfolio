/** English copy, and the shape that every other language follows. */
export const en = {
  htmlLang: "en",
  ogLocale: "en_GB",
  socialImage: {
    src: "/og/portfolio-preview.png",
    alt: "I’m Duncan, a software engineer who ships with AI. Portrait of Duncan De Vlaminck on an orange background.",
  },
  downloadCv: "Download CV",
  portraitAlt: "Portrait of Duncan De Vlaminck",

  header: {
    navigation: "Main",
    languages: "Language",
    skipLink: "Skip to content",
    work: "Work",
    about: "About",
    contact: "Contact",
  },
  footer: {
    title: "Let’s talk.",
    text: "Open to new opportunities. Based in Geraardsbergen, Belgium. I speak Dutch, English and French.",
  },

  projects: {
    optimus: {
      title: "Optimus ERP",
      seoTitle: "Optimus ERP | Duncan De Vlaminck",
      seoDescription:
        "My work on Optimus, the ERP platform by Team Solutions: planning screens, AI that reads invoices and order confirmations, FileMaker features and the move to Azure.",
    },
    mvEvents: {
      title: "M&V Events app",
      seoTitle: "M&V Events app | Duncan De Vlaminck",
      seoDescription:
        "A React Native app for M&V Events. Families scan QR codes at activities, collect points and swap them for rewards. On Google Play and the App Store.",
    },
    codifly: {
      title: "Web and mobile at Codifly",
      seoTitle: "Web and mobile at Codifly | Duncan De Vlaminck",
      seoDescription:
        "Client projects at Codifly in 2021 and 2022: web and mobile apps in React and React Native, with APIs in Node.js, Koa.js and GraphQL.",
    },
  },
  nextProject: "Next project",
  projectFacts: { role: "Role", where: "Where", when: "When", builtWith: "Built with" },

  mvScreens: {
    cards: "Savings card with points in the M&V Events app",
    products: "Rewards shop in the M&V Events app",
    scan: "QR scanner in the M&V Events app",
  },

  home: {
    seoTitle: "Duncan De Vlaminck | Software Engineer",
    seoDescription:
      "Software engineer in Belgium who builds ERP, web and mobile software, and ships with AI. Try the planning demos and see the work.",
    title: "I’m Duncan, a software engineer who ships with AI.",
    lead: "About five years of building ERP, web and mobile software. Right now I build planning tools and AI automation for Optimus, the ERP platform by Team Solutions, which has around 1,000 users.",
    seeWork: "See my work",
    optimus: {
      title: "Optimus, the ERP I work on",
      text: "Service and project companies run their whole business in it, from the first quotation to the last invoice. Around 20 customers use it, with about 1,000 users between them. Many of those are technicians on the mobile apps. At Team Solutions I build new features and rebuild old FileMaker screens with JavaScript. I’m also helping move our customers’ applications from our own Belgian infrastructure to Azure.",
      link: "Read more about my work on Optimus",
    },
    planning: {
      title: "New planning screens for Optimus",
      text: "I designed and built these to replace the old FileMaker screens. Both demos below are small versions made for this site, with made-up projects and people. Drag things around, or tap a job and then tap where it should go. On a phone, hold a job for a moment before you drag it, and swipe to scroll the tables.",
    },
    tools: {
      title: "AI and internal tools at Team Solutions",
      items: {
        documents: {
          title: "Documents to ERP data",
          text: "Incoming emails are classified. Invoices and order confirmations become structured ERP data, using the OpenAI API and JSON schemas.",
        },
        analyzer: {
          title: "FileMaker analyzer",
          text: "An internal web tool that compares FileMaker applications, with an MCP server. Built with Go, Next.js and PostgreSQL.",
        },
        onCall: {
          title: "Optimus On-Call",
          text: "An internal Grok bot I set up for first- and second-line support.",
        },
      },
    },
    mvEvents: {
      title: "M&V Events, in both app stores",
      text: "Families collect points by scanning QR codes at activities, then swap them for rewards. I build the front end in React Native and TypeScript, and keep the app running on Google Play and the App Store.",
      link: "Read more about the app",
    },
    agents: {
      title: "I plan and review. Agents type.",
      text: "Every change starts with a written plan and clear rules in AGENTS.md. Skill-based agents build it, mostly in Claude Code. I read the result, test it, and send it back until it’s right.",
      link: "What AI agents taught me",
      exampleLink: "See how I rebuilt this site with Claude",
    },
  },

  timeline: {
    label: "Career timeline",
    thatsWhy: "Internship, 2021",
    codifly: "Web and mobile, 2021 to 2022",
    mvEvents: "React Native app, 2022 to now",
    teamSolutions: "Optimus ERP, 2023 to now",
    before:
      "Before that: a professional bachelor in Multimedia & Creative Technologies at Howest, 2018 to 2021.",
  },

  optimusHome: {
    alt: "Optimus home screen with sales, operations, supply chain, HR, office and finance menus",
    theme: "Optimus theme",
    black: "Black theme",
    blue: "Blue theme",
    viewLarger: "View larger",
    openLabel: "View the Optimus home screen larger",
    dialogLabel: "Optimus home screen, larger",
    close: "Close",
  },

  optimusGo: {
    intro: {
      before:
        "Three phone apps that go with Optimus. I worked on their development for a few months in 2023, and got several customers’ Optimus applications ready for them. All three are on ",
      link: "Google Play",
      after: ", and Go Field is in the App Store too.",
    },
    field: {
      text: "For technicians on site: their jobs, helpdesks, maintenance and sites.",
      alt: "Go Field home screen with jobs, helpdesks, maintenance and sites",
    },
    time: {
      text: "For clocking in and out, and checking the hours worked.",
      alt: "Go Time app with a calendar and clocked hours",
    },
    connect: {
      text: "For customers: messages and helpdesk requests about their sites.",
      alt: "Go Connect home screen with messages and helpdesks",
    },
  },

  about: {
    seoTitle: "About | Duncan De Vlaminck",
    seoDescription:
      "How Duncan De Vlaminck went from web shops to ERP software, with the full work history, tools and working principles.",
    title: "From web shops to ERP",
    lead: "I started out in web and mobile development. Since 2023 I’ve worked on business software, where one screen can decide how a whole team spends its week. These days I build a lot of it with AI, both in the product and in how I write code.",
    historyTitle: "How I got here",
    history: {
      teamSolutions: {
        when: "2023 to now",
        title: "Software engineer, Team Solutions",
        text: "Planning tools, AI automation and FileMaker development for Optimus.",
        link: "My work on Optimus",
      },
      mvEvents: {
        when: "2022 to now",
        title: "M&V Events app",
        text: "A React Native app for savings cards and rewards, which I still maintain.",
        link: "The M&V Events app",
      },
      codifly: {
        when: "2021 to 2022",
        title: "Web and mobile developer, Codifly",
        text: "Client projects in React, React Native and Node.js.",
        link: "My work at Codifly",
      },
      thatsWhy: {
        when: "2021",
        title: "Intern, That’s Why",
        text: "Compared Flutter and React Native by building a web shop app in both.",
      },
      howest: {
        when: "2018 to 2021",
        title: "Multimedia & Creative Technologies, Howest",
        text: "Professional bachelor.",
      },
      school: {
        when: "2016 to 2018",
        title: "Industrial ICT, KA Geraardsbergen",
        text: "Secondary school.",
      },
    },
    toolsTitle: "What I work with",
    tools: {
      languages: { title: "Languages", text: "JavaScript, TypeScript, Go, SQL" },
      web: {
        title: "Web and mobile",
        text: "React, React Native, Next.js, Node.js, Flutter, REST and GraphQL APIs",
      },
      erp: { title: "ERP", text: "FileMaker, and web interfaces that run inside it" },
      data: { title: "Data and hosting", text: "PostgreSQL, Docker, Azure" },
      ai: {
        title: "AI",
        text: "OpenAI API, JSON schemas, Claude Code, Claude Design, Cursor, Codex, OpenCode",
      },
    },
    aiTitle: "What AI agents taught me",
    ai: {
      checking:
        "The first models I coded with could be wrong and sound completely sure. Careful prompts helped a little. I learned to check what they told me before I used it.",
      planning:
        "Later I often had three or more agents running at once, each on its own GitHub issue. That showed me how much the result depends on the plan, the review and the tests.",
      focus:
        "Now I mostly work on one issue at a time, or two or three when they’re small. I plan it, let an agent build it, then review and test the result. The planning and the checking matter most.",
    },
    exampleTitle: "How I rebuilt this site",
    exampleLead:
      "In December 2026 I redesigned this portfolio with Claude. The code is public on GitHub.",
    example: {
      plan: {
        title: "I made the plan",
        text: "Claude first had to study the old site and ask me questions. Then came a prototype, and only after that the code. I kept the tech stack and ruled out a contact form that needs a backend.",
      },
      prototype: {
        title: "I chose from a prototype",
        text: "Claude made four designs. I combined parts of three and reviewed two more versions. The first planning demo didn’t work like the real tools, so I pointed Claude to their code and had it made again.",
      },
      build: {
        title: "Claude built the site",
        text: "Claude Code turned the prototype into the pages and demos you see here. The automatic tests ran in the engines of Chrome, Firefox and Safari. I went through the preview before it went live.",
        link: "Pull request 48",
      },
      test: {
        title: "I tested it on my phone",
        text: "After the launch I held a job in a planning demo to drag it, and my phone selected the text instead. Claude fixed that and added a test. I tried it again on my phone before the fix went live.",
        link: "The fix for phones",
      },
    },
    valuesTitle: "What I care about",
    values: {
      people: "I want to know how people do their work before I change the screen they do it on.",
      code: "I like code that the next person can read, whether that’s a colleague or an agent.",
      ai: "AI can take over the repetitive part. A person should still make the decision.",
    },
  },

  contact: {
    seoTitle: "Contact | Duncan De Vlaminck",
    seoDescription:
      "Email Duncan De Vlaminck or connect on LinkedIn. Open to new opportunities, in Dutch, English or French.",
    title: "Let’s talk.",
    lead: "I’m open to new opportunities. Email is the quickest way to reach me, in Dutch, English or French.",
    email: "Email",
    cv: "CV, PDF in English",
    downloadCv: "Download my CV",
    place: "Geraardsbergen, Belgium",
  },

  notFound: {
    seoTitle: "Page not found | Duncan De Vlaminck",
    title: "This page doesn’t exist.",
    lead: "The link may be out of date, or the address may have a typo. These pages do work.",
    home: { label: "Who I am and what I build", text: "Home" },
    work: { label: "Optimus, M&V Events and Codifly", text: "Work" },
    planning: { label: "Two small versions of tools I built", text: "Planning demos" },
    contact: { label: "Email, LinkedIn and CV", text: "Contact" },
  },

  work: {
    seoTitle: "Work | Duncan De Vlaminck",
    seoDescription:
      "Projects by Duncan De Vlaminck: the Optimus ERP at Team Solutions, the M&V Events app, client work at Codifly and an internship at That’s Why.",
    title: "ERP by day, apps in both stores.",
    optimus: {
      when: "Team Solutions, Ternat. 2023 to now",
      text: "New planning screens, AI that reads invoices and order confirmations, new FileMaker features, setups for new customers and the move to Azure.",
      link: "See my work on Optimus",
    },
    mvEvents: {
      when: "Mobile app. 2022 to now",
      text: "A savings card for families. They scan QR codes at activities, collect points and swap them for rewards. Built with React Native.",
      link: "See the M&V Events app",
    },
    codifly: {
      when: "Codifly, Aalst. 2021 to 2022",
      text: "Client work in React and React Native, with APIs in Node.js, Koa.js and GraphQL behind it.",
      link: "See my work at Codifly",
    },
    thatsWhy: {
      title: "Flutter or React Native?",
      when: "Internship at That’s Why, Wevelgem. 2021",
      text: "I built the same web shop app in both frameworks and compared them. I also did technical analysis and joined code reviews.",
      link: "More about how I got here",
    },
  },

  optimusPage: {
    logoAlt: "Optimus business automation software",
    title: "Keeping an ERP easy to work with",
    lead: "Optimus is the ERP platform by Team Solutions. Service and project companies use it for sales, planning, stock, HR and invoicing. It runs on FileMaker, and I’ve worked on it since January 2023.",
    role: "Software engineer",
    when: "2023 to now",
    builtWith: "FileMaker, JavaScript, HTML and CSS, OpenAI API, SQL, Azure",
    tasksTitle: "What I do on it",
    tasksText:
      "Optimus is the work of a whole team. I’ve worked in nearly every part of it and know almost all of its modules well. I know Operations best: projects, helpdesk, maintenance, jobs, time registration and the planning around them.",
    tasks: {
      planning: {
        title: "Planning screens",
        text: "I designed and built new planning for sites, projects and jobs. They run as web pages inside FileMaker.",
      },
      features: {
        title: "Features and fixes",
        text: "I keep the FileMaker side moving too: new features, improvements and bug fixes across the platform.",
      },
      customer: {
        title: "Setting up new customers",
        text: "I’ve worked on the Optimus setup of several customers. I mostly do the initial setup of the server, the application and what goes with them. When asked, I also import data or customise the application. I’ve set up Peppol e-invoicing for many of our customers.",
      },
      azure: {
        title: "The move to Azure",
        text: "We’re moving customer applications from our own Belgian infrastructure to Azure. I work on data migration, FileMaker Server, API links, monitoring, backups, SSL certificates and upgrades.",
      },
    },
    planningTitle: "Why I rebuilt the planning screens",
    planningText:
      "Planners use these screens to decide who does which job, and when. The old ones had reached the limits of the tools they were built with.",
    planningStory: {
      before: {
        title: "The old screens",
        text: "They were built with only FileMaker and xmCHART, a FileMaker plugin that draws charts. The interface was dated and you couldn’t drag a job to another day.",
      },
      choice: {
        title: "Why a web viewer",
        text: "A web viewer shows a web page inside a FileMaker window. That let me build the planning with HTML, CSS and JavaScript, without the limits of FileMaker layouts and charts. Planners still open it in Optimus.",
      },
      webSide: {
        title: "Writing the web side",
        text: "The web side wasn’t too difficult, but it took time. I wrote the code by hand at first. Coding agents were still new, and the AI models were nowhere near as good as today’s. I started using AI a few months later.",
      },
      hardPart: {
        title: "The hard part was FileMaker",
        text: "Getting data in and out, saving changes and keeping it fast all took work. A change in the web viewer also had to end up in the job record the same way as a change in FileMaker. Auto-enter fields, field triggers and scripts sometimes made the two differ. Even right-clicking was a problem, because the Optimus right-click menu took priority over the one in the web page.",
      },
      now: {
        title: "The new screens",
        text: "Planners drag a job to another day or technician, and filter what they see. Load indicators show how full a day is. They can also change several jobs at once.",
      },
    },
    tryDemos: "Try the planning demos",
    emailTitle: "From an email to a record in the ERP",
    emailText:
      "Incoming emails are classified first. Then the OpenAI API reads invoices and order confirmations and fills in a fixed JSON schema, so FileMaker always gets the same fields. Below is a made-up example. Pick a field to see where it came from.",
    toolsTitle: "Tools for our own team",
    tools: {
      analyzer: {
        title: "FileMaker analyzer",
        text: "A web tool that compares FileMaker applications, with an MCP server so coding agents can use it too. Built with Go, Next.js and PostgreSQL.",
      },
      onCall: {
        title: "Optimus On-Call",
        text: "A Grok bot I set up for first- and second-line support.",
      },
    },
  },

  /** A made-up order confirmation. The names in `values` come back in the extracted fields. */
  email: {
    fields: "Extracted fields",
    subject: "Order confirmation",
    greeting: "Dear customer,",
    thanks: "Thank you for your order with",
    supplier: "Mertens Pumps",
    pump: "4 x Circulation pump CP-32",
    pumpPrice: "€ 212.50 each",
    gasket: "10 x Gasket set 32 mm",
    gasketItem: "Gasket 32",
    gasketPrice: "€ 6.80 each",
    deliveryBefore: "We deliver on",
    deliveryDate: "Thursday 1 April 2027",
    deliveryAfter: "to your workshop.",
    total: "Total excluding VAT:",
    totalPrice: "€ 918.00",
  },

  mvEventsPage: {
    role: "Frontend developer",
    logoAlt: "M&V Events logo",
    title: "A savings card that can’t get lost",
    lead: "M&V Events runs camps, sport days, workshops and family activities. Kids collect points there. The app replaces the paper card, so the points are always in a parent’s pocket.",
    stepsTitle: "Scan, save, choose",
    steps: {
      scan: {
        title: "Scan a QR code",
        text: "At an activity, a child’s card gets points with one scan.",
      },
      cards: {
        title: "Watch the card fill up",
        text: "Every child has a card, all in one family profile.",
      },
      products: {
        title: "Pick a reward",
        text: "Points buy products in the shop, and the order can be followed in the app.",
      },
    },
    partTitle: "My part",
    part: {
      app: {
        title: "The app itself",
        text: "I build the mobile front end in React Native and Expo with TypeScript: profiles, cards, scanner, shop and orders. I made the app with two friends. One designed it and helped a little on the front end, and the other built the back end.",
      },
      data: {
        title: "Data and sign-in",
        text: "Screens talk to GraphQL and REST APIs through Apollo Client, with JWT for signing in.",
      },
      stores: {
        title: "Both app stores",
        text: "I published it to Google Play and the App Store, and I still maintain it.",
      },
      upkeep: {
        title: "Keeping it healthy",
        text: "New features, Node.js security updates, and automated tests that run on every change.",
      },
    },
  },

  codiflyPage: {
    title: "My first job, on every layer of the stack",
    lead: "Codifly builds web and mobile software for clients. I joined after my internship and worked on their projects from October 2021 to August 2022.",
    role: "Web and mobile developer",
    where: "Codifly, Aalst",
    when: "2021 to 2022",
    projectsTitle: "Four of the projects",
    projects: {
      staffing: {
        title: "Staff planning app",
        text: "Temporary workers use it to give their availability and clock in. I worked on the React Native app for iOS and Android, including its push notifications.",
      },
      access: {
        title: "Smart access app",
        text: "People open doors with their phone and share access with others. I worked on the React Native app and the API behind it.",
      },
      roadside: {
        title: "Roadside assistance tool",
        text: "Dispatchers send out tow trucks and see every update live. I worked on the web app, the API and the PDF documents.",
      },
      vehicles: {
        title: "Vehicle reservations for a city",
        text: "City staff book a vehicle online. I worked on the reservation screens and the API.",
      },
    },
    tasksTitle: "What I did there",
    tasks: {
      apps: {
        title: "Web and mobile apps",
        text: "New features in React and React Native, in codebases that other people had started.",
      },
      apis: {
        title: "APIs",
        text: "The logic behind those screens, in Node.js with Koa.js and GraphQL.",
      },
      shipping: {
        title: "Fixing and shipping",
        text: "Finding bugs, fixing them, and deploying the result.",
      },
    },
    note: "The projects belong to Codifly’s clients, so I describe them without names.",
    visit: "Visit codifly.be",
  },

  /** Text around the planning demos. */
  planningDemos: {
    week: "Week 13, 2027",
    legend: "Job colours",
    projects: {
      title: "Project planning",
      windowTitle: "Project planning",
      hint: "Drag a yellow job to another day, or tap it and then tap a day.",
      text: "One row per project, with the hours for each skill: budgeted (B), realised (R), planned (OP) and still to plan (OTP). Move a job to another day, or drag a skill onto a day to plan a new one, and the numbers follow.",
      filter: "Filter projects",
      placeholder: "Try: clinic",
    },
    jobs: {
      title: "Job planning",
      windowTitle: "Project job planning",
      hint: "Drag an unassigned job to a technician, or tap it and then tap a day.",
      text: "The same week for each technician. The bar shows how full a day is: green below 6 hours, yellow up to 8, red above that.",
      pill: "Show on each job",
      start: "Start",
      hours: "Hours",
      skills: "Filter by skill",
      allSkills: "All",
      search: "Search jobs",
    },
  },

  /**
   * Text inside the planning grids. The page passes it to the browser as JSON, so it can only hold
   * strings. Words in braces are filled in by the demo.
   */
  planning: {
    decimalSeparator: ".",
    dayNames: {
      none: "No day",
      mon: "Mon",
      tue: "Tue",
      wed: "Wed",
      thu: "Thu",
      fri: "Fri",
      sat: "Sat",
      sun: "Sun",
    },
    week: "Week 13",
    noDayYet: "week 13, no day yet",
    status: { open: "Open", done: "Done", cancelled: "Cancelled" },
    jobLabel: { open: "Open job", done: "Done job", cancelled: "Cancelled job" },
    locked: {
      done: "That job is done, so it stays where it is.",
      cancelled: "That job is cancelled, so it stays where it is.",
    },
    selected: "Selected. Now pick a day in the grid.",
    selectedWithKeys: "Selected. Move the job with the arrow keys.",
    nothingSelected: "Nothing selected.",

    projectsHeading: "Projects",
    skillsHeading: "Skills",
    skillsHint: "Drag one to a day to plan it",
    skill: "Skill",
    columns: {
      budgeted: { short: "B", long: "Budgeted hours" },
      realised: { short: "R", long: "Realised hours" },
      percent: { short: "% R", long: "Realised, percent of budget" },
      planned: { short: "OP", long: "Planned hours" },
      toPlan: { short: "OTP", long: "Hours still to plan" },
    },
    total: "Total",
    hoursPerDay: "Hours per day",
    noProjects: "No projects match that filter.",
    planSkillBefore: "Plan ",
    planSkillAfter: " for {project}. Hours: ",
    noSkillOnProject: "{project} has no {skill} work, so the job stays where it was.",
    moved: "{skill} job moved to {project}, {day}.",
    otherProject: "A skill can only be planned on its own project.",
    added: "New {hours} hour {skill} job for {project} on {day}.",

    techniciansHeading: "Technicians",
    hourUnit: "h",
    unassignedHeading: "Unassigned jobs",
    unassignedOne: "{count} job, {time} hours",
    unassignedMany: "{count} jobs, {time} hours",
    unassigned: "{job} is unassigned again.",
    assigned: "{job} is planned for {technician} on {day}{warning}.",
    absences: {
      holiday: { label: "Holiday", warning: ", but that day is holiday" },
      leave: { label: "Leave", warning: ", but that day is leave" },
      training: { label: "Training", warning: ", but that day is training" },
    },
    teams: { east: "Team East", air: "Team Air", water: "Team Water" },

    projectStatus: { inProgress: "In progress", toPlan: "To plan", planned: "Planned" },
    projects: {
      school: { name: "Harbour School", site: "New east wing" },
      clinic: { name: "Linden Clinic", site: "Ventilation" },
      depot: { name: "North Depot", site: "Offices, ground floor" },
      apartments: { name: "Mill Apartments", site: "Meter cabinets" },
    },
    tasks: {
      mainBoard: "Main board",
      lighting: "Lighting, floor 1",
      doorEntry: "Door entry fault",
      chargingPoints: "Charging points",
      airUnit: "Air handling unit",
      ductwork: "Ductwork",
      yearlyService: "Yearly service",
      boiler: "Boiler check",
      pipes: "Washroom pipes",
      valve: "Leaking valve",
      filters: "Filter change",
      meterCabinet: "New meter cabinet",
      emergencyLight: "Emergency light",
    },
  },
};
