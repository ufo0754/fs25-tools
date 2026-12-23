export const SITE_CONFIG = {
  name: "FS25 Tools",
  gameName: "Farming Simulator 25",
  fullName: "FS25 Tools — Crop Profit Calculator, Best Sell Month Calendar & BGA Guide",
  url: "https://www.fs25tools.com",
  description:
    "Interactive Farming Simulator 25 crop profit per hectare calculator, 12-month planting and best sell calendar, greenhouse vs Kimchi vs Silage BGA ROI comparator, and livestock guides.",
  email: "hello@fs25tools.com",
  clarityProjectId: process.env.NEXT_PUBLIC_CLARITY_ID || "zxmg03bev4",
  sameAs: (process.env.NEXT_PUBLIC_SAME_AS ?? "")
    .split(",")
    .map((u) => u.trim())
    .filter(Boolean) as readonly string[],
  steamAppId: "2300320",
  indexNowKey: "a4f9c2d17e8b43059c1d6a2f8e3b7014",
  themeKey: "fs25_theme",
} as const;
