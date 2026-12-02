import { ImageResponse } from "next/og";
import { join } from "node:path";
import { readFile } from "node:fs/promises";

// Shared link-preview (Open Graph) image. Each page's opengraph-image.tsx calls this with its own text.

export const OG_SIZE = { width: 1200, height: 630 };

// The logo doesn't depend on the request, so read it once at build time.
const logoData = await readFile(join(process.cwd(), "public/logo-new.png"), "base64");
const logoSrc = `data:image/png;base64,${logoData}`;

export function renderOgImage({
  lead,
  highlight,
  tagline,
}: {
  /** White part of the headline. */
  lead: string;
  /** Blue part of the headline. */
  highlight: string;
  tagline: string;
}) {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "radial-gradient(circle at 50% 45%, #0B2A55 0%, #07111F 60%)",
          color: "white",
          fontFamily: "sans-serif",
          padding: "0 60px",
          textAlign: "center",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={logoSrc} width={420} height={116} alt="" />
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            marginTop: 48,
            fontSize: lead.length + highlight.length > 20 ? 72 : 96,
            fontWeight: 800,
            letterSpacing: -3,
          }}
        >
          {lead}&nbsp;<span style={{ color: "#087BFF" }}>{highlight}</span>
        </div>
        <div
          style={{
            marginTop: 24,
            fontSize: 26,
            letterSpacing: 8,
            color: "#60A5FA",
            textTransform: "uppercase",
          }}
        >
          {tagline}
        </div>
      </div>
    ),
    OG_SIZE,
  );
}
