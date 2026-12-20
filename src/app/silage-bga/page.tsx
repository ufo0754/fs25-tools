import Link from "next/link";
import { Flame, Leaf, Truck } from "lucide-react";
import { GuideContext } from "@/components/GuideContext";
import { GuideFaq, type FaqItem } from "@/components/GuideFaq";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata = pageMetadata("/silage-bga", {
  title: "FS25 Silage & BGA Guide — Grass vs Corn Chaff, 250kW vs 500kW & Digestate",
  description:
    "Complete Farming Simulator 25 Silage and Biogas Plant (BGA) guide. Compare Grass bales, Corn Chaff, and Sugar Beet Cut, size your 250kW or 500kW plant, and maximize free Digestate.",
});

const BGA_FAQS: readonly FaqItem[] = [
  {
    question: "Is Grass Silage or Corn Chaff better for a BGA in FS25?",
    answer:
      "Grass Silage wins on low startup cost and zero replanting—mow and bale 3 times per year with standard tractors. Corn Chaff wins on single-pass tonnage per hectare once you can afford a forage harvester and bunker silos.",
  },
  {
    question: "Should I buy the 250kW or 500kW BGA first?",
    answer:
      "Start with the 250kW BGA (~$435k) unless you already produce over 800,000+ liters of Silage per year. The 500kW plant (~$1.5M+) processes double the volume and pays out faster at scale, but sitting idle destroys its ROI.",
  },
  {
    question: "How valuable is free Digestate from a Biogas Plant?",
    answer:
      "Digestate acts as a full-strength fertilizer stage (applied with a slurry spreader). On medium-to-large arable farms, free Digestate easily replaces $10,000–$25,000+ per year in liquid or solid fertilizer purchases.",
  },
];

const FEEDSTOCKS = [
  {
    name: "Grass Silage (Wrapped Bales)",
    setupCost: "Low–Medium (Mower + Baler/Wrapper)",
    yieldProfile: "3 cuts/yr (~130k L/ha total at +100% bonus)",
    pros: "Perennial (no reseeding), easy bale storage, zero bunker compaction needed.",
    cons: "Bale handling takes time without autoload trailers.",
  },
  {
    name: "Corn Chaff (Bunker Silo)",
    setupCost: "High (Forage Harvester + Bunker Silo + Wheel Loader)",
    yieldProfile: "1 massive autumn harvest (~110k–130k+ L/ha)",
    pros: "Single harvest window per year; huge volume per hectare.",
    cons: "Requires reseeding every April–May plus bunker leveling, compaction, and fermentation wait.",
  },
  {
    name: "Sugar Beet Cut",
    setupCost: "Very High (Beet Harvester + Beet Bucket/Cutter)",
    yieldProfile: "High BGA electric charge efficiency per liter",
    pros: "Strong supplementary BGA recipe alongside Silage and Slurry/Manure.",
    cons: "Slow narrow harvest and heavy bulk logistics.",
  },
];

export default function SilageBgaPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 space-y-10">
      <header className="space-y-2">
        <h1 className="text-2xl font-bold tracking-tight sm:text-4xl">
          FS25 Silage &amp; Biogas Plant (BGA) Production Guide
        </h1>
        <p className="max-w-3xl text-sm leading-relaxed" style={{ color: "var(--ap-muted)" }}>
          Biogas Plants convert Silage, Slurry, Manure, and Sugar Beet Cut into steady hourly electricity payouts—plus free Digestate fertilizer. Compare feedstocks below, or run the numbers in our{" "}
          <Link href="/greenhouse-kimchi" className="underline underline-offset-2" style={{ color: "var(--ap-accent)" }}>
            Greenhouse vs Kimchi vs BGA ROI Comparator
          </Link>{" "}
          and{" "}
          <Link href="/" className="underline underline-offset-2" style={{ color: "var(--ap-accent)" }}>
            Crop Profit Calculator
          </Link>.
        </p>
      </header>

      {/* 250kW vs 500kW Cards */}
      <section className="grid gap-4 md:grid-cols-2" aria-label="BGA plant sizing comparison">
        <div
          className="rounded-2xl border p-5 space-y-3"
          style={{ backgroundColor: "var(--ap-surface)", borderColor: "var(--ap-accent)" }}
        >
          <div className="flex items-center gap-2 text-sm font-bold" style={{ color: "var(--ap-accent)" }}>
            <Flame className="h-4 w-4" /> 250kW Biogas Plant (~$435k Upfront)
          </div>
          <ul className="list-disc pl-5 space-y-1.5 text-xs leading-relaxed" style={{ color: "var(--ap-muted)" }}>
            <li><strong>Target Farms:</strong> Mid-game solo players running 3–8 hectares of Grass Silage or a starter Dairy Cow barn.</li>
            <li><strong>Est. Annual Payout (Normal):</strong> ~$150,000–$190,000/yr when kept consistently fed.</li>
            <li><strong>Why Pick It:</strong> Much lower debt load than the 500kW plant, easier to keep running at 100% capacity year-round.</li>
          </ul>
        </div>

        <div
          className="rounded-2xl border p-5 space-y-3"
          style={{ backgroundColor: "var(--ap-surface)", borderColor: "var(--ap-gold)" }}
        >
          <div className="flex items-center gap-2 text-sm font-bold" style={{ color: "var(--ap-gold)" }}>
            <Truck className="h-4 w-4" /> 500kW Biogas Plant (~$1.5M+ Total Setup)
          </div>
          <ul className="list-disc pl-5 space-y-1.5 text-xs leading-relaxed" style={{ color: "var(--ap-muted)" }}>
            <li><strong>Target Farms:</strong> Late-game or multiplayer farms running Corn Chaff forage harvesters, large bunker silos, and big cattle herds.</li>
            <li><strong>Est. Annual Payout (Normal):</strong> ~$250,000–$300,000+/yr depending on Silage + Slurry + Sugar Beet Cut throughput.</li>
            <li><strong>Why Pick It:</strong> Absorbs massive harvest surpluses without bottlenecking your bunker silos and generates huge free Digestate reserves.</li>
          </ul>
        </div>
      </section>

      {/* Feedstock Comparison Table */}
      <section className="space-y-3" aria-labelledby="feedstock-heading">
        <h2 id="feedstock-heading" className="text-lg font-semibold">
          BGA Feedstock Comparison: Grass vs Corn Chaff vs Sugar Beet Cut
        </h2>
        <div
          className="overflow-x-auto rounded-2xl border"
          style={{ backgroundColor: "var(--ap-surface)", borderColor: "var(--ap-border)" }}
        >
          <table className="w-full min-w-[680px] border-collapse text-left text-xs">
            <thead>
              <tr style={{ borderBottom: "1px solid var(--ap-border)", color: "var(--ap-muted)" }}>
                <th className="px-4 py-3 font-semibold">Feedstock</th>
                <th className="px-4 py-3 font-semibold">Equipment Barrier</th>
                <th className="px-4 py-3 font-semibold">Yield Profile</th>
                <th className="px-4 py-3 font-semibold">Strengths</th>
                <th className="px-4 py-3 font-semibold">Trade-Offs</th>
              </tr>
            </thead>
            <tbody>
              {FEEDSTOCKS.map((f) => (
                <tr key={f.name} style={{ borderBottom: "1px solid var(--ap-border)" }}>
                  <td className="px-4 py-3 font-semibold">{f.name}</td>
                  <td className="px-4 py-3">{f.setupCost}</td>
                  <td className="px-4 py-3">{f.yieldProfile}</td>
                  <td className="px-4 py-3" style={{ color: "var(--ap-accent)" }}>{f.pros}</td>
                  <td className="px-4 py-3" style={{ color: "var(--ap-muted)" }}>{f.cons}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Digestate Value Callout */}
      <section
        className="rounded-2xl border p-5 space-y-2"
        style={{ backgroundColor: "var(--ap-surface)", borderColor: "var(--ap-border)" }}
      >
        <h2 className="text-base font-semibold flex items-center gap-2">
          <Leaf className="h-4 w-4" style={{ color: "var(--ap-accent)" }} />
          Why Free Digestate Changes BGA Math
        </h2>
        <p className="text-xs leading-relaxed" style={{ color: "var(--ap-muted)" }}>
          Selling wrapped Silage bales directly in December–February (~$550–$680/1kL Normal) often matches raw BGA cash payouts in the short term. The real advantage of owning a BGA is that it processes Silage continuously without waiting for winter peak prices AND returns ~30% of input volume as free Digestate. Spread Digestate on your grass and arable fields to cover your fertilizer stage at $0 chemical cost—check our{" "}
          <Link href="/crop-calendar" className="underline underline-offset-2" style={{ color: "var(--ap-accent)" }}>
            12-Month Crop Calendar
          </Link>{" "}
          to time your mowing and spreading cycles.
        </p>
      </section>

      <GuideContext path="/silage-bga" />
      <GuideFaq items={BGA_FAQS} />
    </div>
  );
}
