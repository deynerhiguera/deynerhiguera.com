export const site = {
  name: "Deyner Higuera",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://deynerhiguera.com",
} as const;

/** Home page sections, in reading order. */
export const sectionIds = ["services", "career", "work", "about", "skills", "contact"] as const;

export type SectionId = (typeof sectionIds)[number];
