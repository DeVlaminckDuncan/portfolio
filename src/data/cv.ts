import type { Locale } from "../i18n";

const fileNames: Record<Locale, string> = {
  en: "CV-Duncan-De-Vlaminck-EN.pdf",
  nl: "CV-Duncan-De-Vlaminck-NL.pdf",
  fr: "CV-Duncan-De-Vlaminck-FR.pdf",
};

export const getCv = (locale: Locale) => ({
  href: `/cv/${fileNames[locale]}`,
  fileName: fileNames[locale],
});
