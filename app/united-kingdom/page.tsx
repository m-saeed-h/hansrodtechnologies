import type { Metadata } from "next";
import UnitedKingdomExperience from "./UnitedKingdomExperience";

const TITLE = "Website & Software Development in the United Kingdom";
const DESCRIPTION =
  "Hansrod Technologies provides professional website development, e-commerce solutions, custom software and AI automation for businesses across the United Kingdom.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  // Relative URLs resolve against metadataBase (https://www.hansrodtechnologies.com).
  alternates: { canonical: "/united-kingdom" },
  // The preview image comes from ./opengraph-image.tsx.
  openGraph: {
    title: `${TITLE} | Hansrod Technologies`,
    description: DESCRIPTION,
    url: "/united-kingdom",
    siteName: "Hansrod Technologies",
    locale: "en_GB",
    type: "website",
  },
};

export default function UnitedKingdomPage() {
  return <UnitedKingdomExperience />;
}
