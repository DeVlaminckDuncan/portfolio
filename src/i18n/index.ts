import { en } from "./en";
import { fr } from "./fr";
import { nl } from "./nl";

/** `en.ts` sets the shape. A missing translation in another language fails the type check. */
export type Copy = typeof en;
export type Locale = "en" | "nl" | "fr";

export const defaultLocale: Locale = "en";

/** In the order of the language switcher. */
export const locales: { code: Locale; name: string; copy: Copy }[] = [
  { code: "en", name: "English", copy: en },
  { code: "nl", name: "Nederlands", copy: nl },
  { code: "fr", name: "Français", copy: fr },
];

/** Address of a page in one language. `path` is the English address, such as `/about/`. */
export const localePath = (locale: Locale, path: string) =>
  locale === defaultLocale ? path : `/${locale}${path}`;

/** The English address of a page in any language. */
export const withoutLocale = (pathname: string) => {
  const [, first, ...rest] = pathname.split("/");
  return first !== defaultLocale && locales.some(({ code }) => code === first)
    ? `/${rest.join("/")}`
    : pathname;
};

/** Pass `Astro.currentLocale`. */
export const useLocale = (currentLocale: string | undefined) => {
  const { code, copy } = locales.find(({ code }) => code === currentLocale) ?? locales[0];
  return { locale: code, copy, href: (path: string) => localePath(code, path) };
};

/** `getStaticPaths` for pages in `src/pages/[...locale]/`. English has no prefix. */
export const getLocalePaths = () =>
  locales.map(({ code }) => ({ params: { locale: code === defaultLocale ? undefined : code } }));
