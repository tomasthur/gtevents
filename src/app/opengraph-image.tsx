import { ImageResponse } from "next/og";

import { site } from "@/config/site";

export const alt = `${site.name} — ${site.signature}. Ozvučenie, osvetlenie, moderovanie a produkcia podujatí.`;
export const size = {
  width: 1200,
  height: 630,
};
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
          justifyContent: "space-between",
          background: "#0c0c0c",
          color: "#f2f2f2",
          padding: "64px 72px",
          fontFamily: "system-ui, sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            fontSize: 28,
            letterSpacing: "0.2em",
            textTransform: "uppercase",
            color: "#c45c4a",
          }}
        >
          {site.signature}
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <div
            style={{
              display: "flex",
              fontSize: 96,
              lineHeight: 0.9,
              letterSpacing: "0.02em",
              textTransform: "uppercase",
              fontWeight: 700,
            }}
          >
            {site.name}
          </div>
          <div
            style={{
              display: "flex",
              maxWidth: 860,
              fontSize: 28,
              lineHeight: 1.4,
              color: "#8a8a8a",
              fontFamily: "Georgia, serif",
            }}
          >
            Ozvučenie, scénické osvetlenie, moderovanie a produkcia podujatí.
          </div>
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 18,
            color: "#6e6e6e",
            letterSpacing: "0.18em",
            textTransform: "uppercase",
          }}
        >
          Slovensko · kontakt
        </div>
      </div>
    ),
    { ...size },
  );
}
