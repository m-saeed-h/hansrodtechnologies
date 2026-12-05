import type { Metadata } from "next";
import PatelElectricalExperience from "./PatelElectricalExperience";

const TITLE = "Patel Electrical | Electricians in Durban";
const DESCRIPTION =
  "Residential and commercial electrical services in Durban and surrounding areas. Contact Patel Electrical for a quote.";

export const metadata: Metadata = {
  // absolute: skip the root layout's "| Hansrod Technologies" title template.
  title: { absolute: TITLE },
  description: DESCRIPTION,
  // Without these, the page inherits the Hansrod homepage's canonical URL and share card.
  alternates: { canonical: "/projects/patel-electrical" },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "/projects/patel-electrical",
    siteName: "Patel Electrical",
    locale: "en_ZA",
    type: "website",
  },
};

export default function PatelElectricalPage() {
  return <PatelElectricalExperience />;
}
