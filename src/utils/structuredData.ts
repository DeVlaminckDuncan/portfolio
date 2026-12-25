import { type Project, projectPath } from "../data/projects";
import { siteProfile } from "../data/siteProfile";
import { type Locale, localePath, useLocale } from "../i18n";
import { en } from "../i18n/en";

export type JsonLdNode = Record<string, unknown>;
export type JsonLdInput = JsonLdNode | JsonLdNode[];

const schemaContext = "https://schema.org";

const toAbsoluteUrl = (value: string, siteUrl: string | URL) => new URL(value, siteUrl).toString();

const getPersonId = (siteUrl: string | URL) => `${toAbsoluteUrl("/", siteUrl)}#person`;

export const createJsonLdGraph = (nodes: JsonLdNode[]): JsonLdNode => ({
  "@context": schemaContext,
  "@graph": nodes,
});

/** The same person on every page, so this stays the same in every language. */
export const createPersonJsonLd = (siteUrl: string | URL): JsonLdNode => ({
  "@type": "Person",
  "@id": getPersonId(siteUrl),
  name: siteProfile.name,
  jobTitle: siteProfile.jobTitle,
  url: toAbsoluteUrl("/", siteUrl),
  image: toAbsoluteUrl(en.socialImage.src, siteUrl),
  sameAs: [siteProfile.linkedIn],
  knowsAbout: [...siteProfile.knowsAbout],
});

export const createProjectCreativeWorkJsonLd = (
  project: Project,
  locale: Locale,
  siteUrl: string | URL,
): JsonLdNode => {
  const { copy } = useLocale(locale);
  const projectUrl = toAbsoluteUrl(localePath(locale, projectPath(project)), siteUrl);

  return {
    "@type": "CreativeWork",
    "@id": `${projectUrl}#creative-work`,
    name: copy.projects[project.key].title,
    description: copy.projects[project.key].seoDescription,
    url: projectUrl,
    mainEntityOfPage: projectUrl,
    image: toAbsoluteUrl(copy.socialImage.src, siteUrl),
    author: {
      "@id": getPersonId(siteUrl),
      "@type": "Person",
      name: siteProfile.name,
    },
    keywords: project.techStack,
    ...(project.links.length > 0 ? { sameAs: project.links } : {}),
  };
};

export const serializeJsonLd = (structuredData: JsonLdInput) =>
  JSON.stringify(structuredData)
    .replace(/</g, "\\u003c")
    .replace(/>/g, "\\u003e")
    .replace(/&/g, "\\u0026")
    .replace(/\u2028/g, "\\u2028")
    .replace(/\u2029/g, "\\u2029");

export const createProjectGraph = (project: Project, locale: Locale, siteUrl: string | URL) =>
  createJsonLdGraph([
    createPersonJsonLd(siteUrl),
    createProjectCreativeWorkJsonLd(project, locale, siteUrl),
  ]);
