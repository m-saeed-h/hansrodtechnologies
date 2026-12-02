// Shared constants for every page. The "_components" folder is private: Next.js never turns it into a route.

/** The live site redirects to www, so every absolute URL uses it. */
export const SITE_URL = "https://www.hansrodtechnologies.com";
export const CONTACT_EMAIL = "info@hansrodtechnologies.com";

export const FOCUS_RING =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:ring-offset-page";

/** Section side padding used across the site. */
export const SECTION_X = "px-6 md:px-12 lg:px-20";

/** Shared fade-up used by every section heading. */
export const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.8 },
} as const;

/** [label, href] pairs for the nav and footer. */
export type NavLink = readonly [label: string, href: string];

/** Homepage links, as seen from the homepage itself. */
export const HOME_LINKS: NavLink[] = [
  ["Home", "#home"],
  ["Services", "#services"],
  ["About", "#about"],
  ["Portfolio", "#portfolio"],
  ["Contact", "#contact"],
];

/** The same links, as seen from any other page. */
export const SUBPAGE_LINKS: NavLink[] = [
  ["Home", "/"],
  ["Services", "/#services"],
  ["About", "/#about"],
  ["Portfolio", "/#portfolio"],
  ["Contact", "/#contact"],
];
