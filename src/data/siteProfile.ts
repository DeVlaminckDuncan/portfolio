export const siteProfile = {
  name: "Duncan De Vlaminck",
  jobTitle: "Software Engineer",
  url: "https://duncandevlaminck.be/",
  email: "duncandv123@gmail.com",
  linkedIn: "https://www.linkedin.com/in/duncandv",
  image: {
    src: "/og/portfolio-preview.png",
    alt: "I’m Duncan, a software engineer who ships with AI. Portrait of Duncan De Vlaminck on an orange background.",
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
