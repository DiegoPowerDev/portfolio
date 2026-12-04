import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const alt = "Diego Torres - Full Stack Developer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  const foto = await readFile(join(process.cwd(), "public/logo.png"));
  const fotoSrc = `data:image/png;base64,${foto.toString("base64")}`;

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        background: "#0b120e",
        color: "#ffffff",
        padding: 72,
      }}
    >
      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        <div style={{ display: "flex", fontSize: 32, color: "#4ade80" }}>
          diego-torres.dev
        </div>
        <div style={{ display: "flex", fontSize: 88, fontWeight: 700 }}>
          Diego Torres
        </div>
        <div style={{ display: "flex", fontSize: 52, color: "#d1d5db" }}>
          Full Stack Developer
        </div>
        <div style={{ display: "flex", fontSize: 34, color: "#9ca3af" }}>
          React · Next.js · TypeScript
        </div>
        <div
          style={{
            display: "flex",
            alignSelf: "flex-start",
            marginTop: 24,
            background: "#4ade80",
            color: "#0b120e",
            fontSize: 30,
            fontWeight: 700,
            padding: "14px 32px",
            borderRadius: 999,
          }}
        >
          Open to remote roles
        </div>
      </div>

      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={fotoSrc}
        width={380}
        height={380}
        style={{ borderRadius: 999, objectFit: "cover" }}
        alt=""
      />
    </div>,
    { ...size },
  );
}
