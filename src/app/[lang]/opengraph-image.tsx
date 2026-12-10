import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { getDictionary, isLocale } from "@/i18n";

export const alt = "Diego Torres - Full Stack Developer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Imagen para redes con la identidad de trendly.studio (naranja → ámbar) */
export default async function Image({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  const t = getDictionary(isLocale(lang) ? lang : "en").meta;
  const foto = await readFile(join(process.cwd(), "public/og-photo.png"));
  const fotoSrc = `data:image/png;base64,${foto.toString("base64")}`;
  const brand = "linear-gradient(90deg, #fb923c, #eab308)";

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        backgroundColor: "#0a0807",
        backgroundImage: "radial-gradient(circle at 85% 10%, rgba(251,146,60,0.35), rgba(10,8,7,0) 55%)",
        color: "#ffffff",
        padding: 72,
      }}
    >
      <div style={{ display: "flex", flexDirection: "column", gap: 14, maxWidth: 700 }}>
        <div style={{ display: "flex", fontSize: 28, color: "#fcd34d", letterSpacing: 4 }}>
          DIEGO-TORRES.DEV
        </div>
        <div style={{ display: "flex", fontSize: 92, fontWeight: 700 }}>
          Diego&nbsp;
          <span style={{ backgroundImage: brand, backgroundClip: "text", color: "transparent" }}>Torres</span>
        </div>
        <div style={{ display: "flex", fontSize: 48, color: "#e5e5e5" }}>
          {lang === "es" ? "Desarrollador Full Stack" : "Full Stack Developer"}
        </div>
        <div style={{ display: "flex", fontSize: 28, color: "#a3a3a3" }}>
          React · Next.js · TypeScript · SaaS founder
        </div>
        <div
          style={{
            display: "flex",
            alignSelf: "flex-start",
            marginTop: 24,
            backgroundImage: brand,
            color: "#ffffff",
            fontSize: 30,
            fontWeight: 700,
            padding: "14px 32px",
            borderRadius: 999,
          }}
        >
          {t.ogBadge}
        </div>
      </div>

      <div
        style={{
          display: "flex",
          padding: 6,
          borderRadius: 999,
          backgroundImage: brand,
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={fotoSrc}
          width={300}
          height={300}
          style={{ borderRadius: 999, objectFit: "cover" }}
          alt=""
        />
      </div>
    </div>,
    { ...size },
  );
}
