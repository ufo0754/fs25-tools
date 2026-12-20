import Link from "next/link";
import { CropCalendarTool } from "@/components/CropCalendarTool";
import { GuideContext } from "@/components/GuideContext";
import { GuideFaq, type FaqItem } from "@/components/GuideFaq";
import { FS25_CROPS, formatMonths } from "@/lib/fs25-data";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata = pageMetadata("/crop-calendar", {
  title: "FS25 12-Month Crop Calendar — Planting, Harvest & Best Sell Months",
  description:
    "Interactive Farming Simulator 25 Northern Hemisphere crop calendar. Filter by month or crop to check planting, harvesting, and peak sell windows.",
});

const CALENDAR_FAQS: readonly FaqItem[] = [
  {
    question: "Which month has the most peak crop sell prices in FS25?",
    answer:
      "January is the single biggest sell month on the Northern Hemisphere calendar, hitting peak seasonal prices for Wheat, Barley, Oat, Corn, Cotton, Potatoes, Sugar Beet, Rice, Long Grain Rice, Poplar Wood Chips, and Grass Silage.",
  },
  {
    question: "When do I plant and harvest Paddy Rice vs Long Grain Rice?",
    answer:
      "Paddy Rice is planted in April–May and harvested in August–September (4-month growth). Long Grain Rice is planted in April and harvested in September (5-month growth). Both sell highest in December–February.",
  },
  {
    question: "How many times per year can I harvest Grass for Silage in FS25?",
    answer:
      "Grass grows on a 3-month cycle between March and November, allowing 3 full cuts per year on the same field without replanting—making it one of the most reliable cash loops in the game.",
  },
];

export default function CropCalendarPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 space-y-10">
      <header className="space-y-2">
        <h1 className="text-2xl font-bold tracking-tight sm:text-4xl">
          FS25 12-Month Planting, Harvest &amp; Best Sell Calendar
        </h1>
        <p className="max-w-3xl text-sm leading-relaxed" style={{ color: "var(--ap-muted)" }}>
          Click any month below to see which crops to sow, harvest, or haul to market on the default Northern Hemisphere seasonal calendar. Need exact dollar estimates for your acreage? Pair this with our{" "}
          <Link href="/" className="underline underline-offset-2" style={{ color: "var(--ap-accent)" }}>
            Crop Profit Calculator
          </Link>{" "}
          or check the{" "}
          <Link href="/best-crops" className="underline underline-offset-2" style={{ color: "var(--ap-accent)" }}>
            Best Crops Ranking
          </Link>.
        </p>
      </header>

      <CropCalendarTool />

      {/* SSR Plain-HTML Calendar Summary Table */}
      <section className="space-y-3" aria-labelledby="calendar-html-table">
        <h2 id="calendar-html-table" className="text-lg font-semibold">
          Complete Northern Hemisphere Schedule (Plain Reference)
        </h2>
        <div
          className="overflow-x-auto rounded-2xl border"
          style={{ backgroundColor: "var(--ap-surface)", borderColor: "var(--ap-border)" }}
        >
          <table className="w-full min-w-[640px] border-collapse text-left text-xs">
            <thead>
              <tr style={{ borderBottom: "1px solid var(--ap-border)", color: "var(--ap-muted)" }}>
                <th className="px-4 py-3 font-semibold">Crop</th>
                <th className="px-4 py-3 font-semibold">Planting Window</th>
                <th className="px-4 py-3 font-semibold">Harvest Window</th>
                <th className="px-4 py-3 font-semibold">Growth Cycle</th>
                <th className="px-4 py-3 font-semibold">Peak Sell Months</th>
              </tr>
            </thead>
            <tbody>
              {FS25_CROPS.map((crop) => (
                <tr key={crop.id} style={{ borderBottom: "1px solid var(--ap-border)" }}>
                  <td className="px-4 py-2.5 font-semibold">{crop.name}</td>
                  <td className="px-4 py-2.5">{formatMonths(crop.plantMonths)}</td>
                  <td className="px-4 py-2.5">{formatMonths(crop.harvestMonths)}</td>
                  <td className="px-4 py-2.5">{crop.growthLabel}</td>
                  <td className="px-4 py-2.5 font-semibold" style={{ color: "var(--ap-gold)" }}>
                    {formatMonths(crop.bestSellMonths)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <GuideContext path="/crop-calendar" />
      <GuideFaq items={CALENDAR_FAQS} />
    </div>
  );
}
