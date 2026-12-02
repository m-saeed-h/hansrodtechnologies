import type { Metadata } from "next";
import SouthAfricaExperience from "./SouthAfricaExperience";

const TITLE = "Website & Software Development in South Africa";
const DESCRIPTION =
  "Hansrod Technologies delivers professional websites, e-commerce solutions, custom software and AI automation for businesses across South Africa.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  // Relative URLs resolve against metadataBase (https://www.hansrodtechnologies.com).
  alternates: { canonical: "/south-africa" },
  openGraph: {
    title: `${TITLE} | Hansrod Technologies`,
    description: DESCRIPTION,
    url: "/south-africa",
    siteName: "Hansrod Technologies",
    locale: "en_ZA",
    type: "website",
  },
};

export default function SouthAfricaPage() {
  return <SouthAfricaExperience />;
}
