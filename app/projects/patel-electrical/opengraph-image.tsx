import { ImageResponse } from "next/og";
import { join } from "node:path";
import { readFile } from "node:fs/promises";

// Patel Electrical's own link-preview image (navy and gold, matching the page), not the Hansrod one.

// Read once at build time.
const logoSrc = `data:image/png;base64,${await readFile(
  join(process.cwd(), "public/patel-electrical/logo-dark-bg.png"),
  "base64",
)}`;

export const alt = "Patel Electrical: electrical services and lighting in Durban, South Africa.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          background: "#07111F",
          color: "white",
          fontFamily: "sans-serif",
          padding: "0 90px",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={logoSrc} width={320} height={120} alt="" />
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            marginTop: 44,
            fontSize: 84,
            fontWeight: 700,
            letterSpacing: -3,
            lineHeight: 1.08,
          }}
        >
          <span>Powering Homes.</span>
          <span style={{ color: "#D6AD55" }}>Supporting Businesses.</span>
        </div>
        <div style={{ marginTop: 48, fontSize: 26, letterSpacing: 6, color: "rgba(255,255,255,0.6)" }}>
          ELECTRICAL SERVICES · DURBAN, SOUTH AFRICA
        </div>
      </div>
    ),
    size,
  );
}
