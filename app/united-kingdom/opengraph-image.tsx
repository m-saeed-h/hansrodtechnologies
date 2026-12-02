import { OG_SIZE, renderOgImage } from "../_components/og";

export const alt =
  "Hansrod Technologies: digital solutions for UK businesses.";
export const size = OG_SIZE;
export const contentType = "image/png";

export default function OpenGraphImage() {
  return renderOgImage({
    lead: "Digital Solutions for",
    highlight: "the UK.",
    tagline: "Websites · E-commerce · Software · AI",
  });
}
