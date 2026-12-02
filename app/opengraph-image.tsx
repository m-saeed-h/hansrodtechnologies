import { OG_SIZE, renderOgImage } from "./_components/og";

export const alt =
  "Hansrod Technologies: Beyond Ideas. Software, websites and intelligent solutions.";
export const size = OG_SIZE;
export const contentType = "image/png";

export default function OpenGraphImage() {
  return renderOgImage({
    lead: "Beyond",
    highlight: "Ideas.",
    tagline: "Software · Websites · Intelligent Solutions",
  });
}
