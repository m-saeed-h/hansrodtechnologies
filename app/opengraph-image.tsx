import { ImageResponse } from "next/og";
import { join } from "node:path";
import { readFile } from "node:fs/promises";

export const alt =
  "Hansrod Technologies: Beyond Ideas. Software, websites and intelligent solutions.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// The logo doesn't depend on the request, so read it once at build time.
const logoData = await readFile(join(process.cwd(), "public/logo-new.png"), "base64");
const logoSrc = `data:image/png;base64,${logoData}`;

export default async function OpenGraphImage() {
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
          background:
            "radial-gradient(circle at 50% 45%, #0B2A55 0%, #07111F 60%)",
          color: "white",
          fontFamily: "sans-serif",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={logoSrc} width={420} height={116} alt="" />
        <div
          style={{
            display: "flex",
            marginTop: 48,
            fontSize: 96,
            fontWeight: 800,
            letterSpacing: -3,
          }}
        >
          Beyond&nbsp;<span style={{ color: "#087BFF" }}>Ideas.</span>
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
          Software · Websites · Intelligent Solutions
        </div>
      </div>
    ),
    size,
  );
}
