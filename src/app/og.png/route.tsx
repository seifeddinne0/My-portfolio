import { ImageResponse } from "next/og";
import { content } from "../../data/portfolio";

export function GET() {
  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          width: "100%",
          height: "100%",
          flexDirection: "column",
          justifyContent: "center",
          padding: "72px",
          background:
            "radial-gradient(circle at 82% 18%, rgba(240,68,58,.28), transparent 34%), #09090c",
          color: "#f4f4f6",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ color: "#ff7a6e", fontSize: 24 }}>{content.hero.role}</div>
        <div style={{ marginTop: 18, fontSize: 68, fontWeight: 700, letterSpacing: -2 }}>
          {content.hero.name}
        </div>
        <div style={{ marginTop: 18, color: "#9d9da8", fontSize: 27 }}>{content.brand}</div>
        <div
          style={{
            width: 56,
            height: 4,
            marginTop: 32,
            borderRadius: 4,
            background: "#f0443a",
          }}
        />
      </div>
    ),
    { width: 1200, height: 630 },
  );
}
