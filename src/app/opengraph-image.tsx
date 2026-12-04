import { ImageResponse } from "next/og";

export const alt = "Diego Torres - Full Stack Developer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        background: "#0b120e",
        color: "#ffffff",
        padding: 72,
      }}
    >
      <div style={{ display: "flex", fontSize: 32, color: "#4ade80" }}>
        diego-torres.dev
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        <div style={{ display: "flex", fontSize: 96, fontWeight: 700 }}>
          Diego Torres
        </div>
        <div style={{ display: "flex", fontSize: 56, color: "#d1d5db" }}>
          Full Stack Developer
        </div>
        <div style={{ display: "flex", fontSize: 36, color: "#9ca3af" }}>
          React · Next.js · TypeScript
        </div>
      </div>

      <div
        style={{
          display: "flex",
          alignSelf: "flex-start",
          background: "#4ade80",
          color: "#0b120e",
          fontSize: 34,
          fontWeight: 700,
          padding: "16px 36px",
          borderRadius: 999,
        }}
      >
        Open to remote roles · View my portfolio
      </div>
    </div>,
    { ...size },
  );
}
