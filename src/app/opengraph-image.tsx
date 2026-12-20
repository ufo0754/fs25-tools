import { ImageResponse } from "next/og";
import { SITE_CONFIG } from "@/lib/site";

export const alt = "FS25 Tools — Crop Profit Calculator, Best Sell Month Calendar & BGA Guide";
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
        padding: 76,
        color: "#f3f7f4",
        backgroundColor: "#08140d",
        justifyContent: "space-between",
        borderLeft: "22px solid #22c55e",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          color: "#f59e0b",
          fontSize: 28,
          fontWeight: 600,
          letterSpacing: 3,
        }}
      >
        FARMING SIMULATOR 25 COMPANION · STEAM APP {SITE_CONFIG.steamAppId}
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        <div style={{ fontSize: 96, fontWeight: 700, letterSpacing: -3 }}>{SITE_CONFIG.name}</div>
        <div style={{ color: "#cbd5e1", fontSize: 38 }}>
          Crop Profit Calculator · 12-Month Calendar · Greenhouse &amp; BGA ROI
        </div>
      </div>
      <div style={{ display: "flex", alignItems: "center", fontSize: 28, color: "#86efac" }}>
        fs25tools.com
        <div style={{ display: "flex", marginLeft: 32, flexGrow: 1, height: 3, backgroundColor: "#15803d" }} />
        {[0, 1, 2, 3, 4].map((i) => (
          <div
            key={i}
            style={{
              width: 14,
              height: 34,
              marginLeft: 10,
              backgroundColor: i % 2 === 0 ? "#22c55e" : "#f59e0b",
              transform: "skewX(-18deg)",
            }}
          />
        ))}
      </div>
    </div>,
    size
  );
}
