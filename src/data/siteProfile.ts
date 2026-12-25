export const siteProfile = {
  name: "Duncan De Vlaminck",
  jobTitle: "Software Engineer",
  url: "https://duncandevlaminck.be/",
  email: "duncandv123@gmail.com",
  linkedIn: "https://www.linkedin.com/in/duncandv",
  /** Every language has its own sharing image, listed in `src/i18n/`. */
  image: {
    width: 1200,
    height: 630,
  },
  knowsAbout: [
    "ERP systems",
    "FileMaker",
    "Web interfaces",
    "React Native",
    "APIs and data",
    "AI automation",
    "Agentic coding",
  ],
} as const;

export const emailHref = `mailto:${siteProfile.email}`;
