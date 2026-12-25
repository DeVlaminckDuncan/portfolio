import type { Copy } from "../i18n";

/** What a project has in every language. Its title and description are in `src/i18n/`. */
export interface Project {
  key: keyof Copy["projects"];
  /** Last part of the English URL, /projects/<id>/ */
  id: string;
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
  key: "optimus",
  id: "optimus-erp-platform",
  techStack: ["FileMaker", "JavaScript", "HTML", "CSS", "OpenAI API", "SQL", "Azure"],
  links: ["https://teamsolutions.be/"],
};

export const mvEvents: Project = {
  key: "mvEvents",
  id: "m-v-events-mobile-app",
  techStack: ["React Native", "Expo", "TypeScript", "GraphQL", "Apollo Client", "REST APIs", "JWT"],
  links: ["https://mv-events.be/", storeLinks.mvEventsGooglePlay, storeLinks.mvEventsAppStore],
};

export const codifly: Project = {
  key: "codifly",
  id: "codifly-web-and-mobile-delivery",
  techStack: ["React", "React Native", "Node.js", "Koa.js", "GraphQL", "Apollo"],
  links: ["https://codifly.be/en"],
};

/** English address. Translate it with `href` from `useLocale`. */
export const projectPath = (project: Project) => `/projects/${project.id}/`;
