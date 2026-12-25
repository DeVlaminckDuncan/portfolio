export interface Project {
  /** Last part of the URL, /projects/<id>/ */
  id: string;
  title: string;
  seoTitle: string;
  seoDescription: string;
  techStack: string[];
  links: string[];
}

export const storeLinks = {
  mvEventsGooglePlay: "https://play.google.com/store/apps/details?id=be.mvsportevents.app.staging",
  mvEventsAppStore: "https://apps.apple.com/be/app/m-v-events/id1643515246",
  optimusGooglePlay: "https://play.google.com/store/apps/developer?id=Optimus+Go",
  goFieldGooglePlay: "https://play.google.com/store/apps/details?id=com.teamsolutions.field",
  goFieldAppStore: "https://apps.apple.com/nl/app/optimus-go-field/id6462193771",
  goTimeGooglePlay: "https://play.google.com/store/apps/details?id=com.teamsolutions.time",
  goConnectGooglePlay: "https://play.google.com/store/apps/details?id=com.teamsolutions.connect",
} as const;

export const optimus: Project = {
  id: "optimus-erp-platform",
  title: "Optimus ERP",
  seoTitle: "Optimus ERP | Duncan De Vlaminck",
  seoDescription:
    "My work on Optimus, the ERP platform by Team Solutions: planning screens, AI that reads invoices and order confirmations, FileMaker features and the move to Azure.",
  techStack: ["FileMaker", "JavaScript", "HTML", "CSS", "OpenAI API", "SQL", "Azure"],
  links: ["https://teamsolutions.be/"],
};

export const mvEvents: Project = {
  id: "m-v-events-mobile-app",
  title: "M&V Events app",
  seoTitle: "M&V Events app | Duncan De Vlaminck",
  seoDescription:
    "A React Native app for M&V Events. Families scan QR codes at activities, collect points and swap them for rewards. On Google Play and the App Store.",
  techStack: ["React Native", "Expo", "TypeScript", "GraphQL", "Apollo Client", "REST APIs", "JWT"],
  links: ["https://mv-events.be/", storeLinks.mvEventsGooglePlay, storeLinks.mvEventsAppStore],
};

export const codifly: Project = {
  id: "codifly-web-and-mobile-delivery",
  title: "Web and mobile at Codifly",
  seoTitle: "Web and mobile at Codifly | Duncan De Vlaminck",
  seoDescription:
    "Client projects at Codifly in 2021 and 2022: web and mobile apps in React and React Native, with APIs in Node.js, Koa.js and GraphQL.",
  techStack: ["React", "React Native", "Node.js", "Koa.js", "GraphQL", "Apollo"],
  links: ["https://codifly.be/en"],
};

export const projectPath = (project: Project) => `/projects/${project.id}/`;
