import { ImageResponse } from "next/og";
import { join } from "node:path";
import { readFile } from "node:fs/promises";

// Bakestagram's own link-preview image (its logo on cream), not the Hansrod one.

// Read once at build time.
const logoSrc = `data:image/png;base64,${await readFile(
  join(process.cwd(), "public/bakestagram/logo.png"),
  "base64",
)}`;

export const alt = "Bakestagram: Sweet Things. Made Special.";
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
          alignItems: "center",
          justifyContent: "center",
          background: "#fffaf8",
          borderBottom: "18px solid #c20d2c",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={logoSrc} width={640} height={460} alt="" />
      </div>
    ),
    size,
  );
}
