import Link from "next/link";
import { GuideContext } from "@/components/GuideContext";
import { GuideFaq, type FaqItem } from "@/components/GuideFaq";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata = pageMetadata("/livestock-profit", {
  title: "FS25 Livestock Profit Guide — Chickens, Sheep, Cows, Water Buffalo & Pigs",
  description:
    "Farming Simulator 25 animal ROI guide. Compare Chickens, Sheep (Wool), Dairy Cows, Water Buffalo (Mozzarella), and Pigs by startup cost, feed complexity, and profit.",
});

const LIVESTOCK_ROWS = [
  {
    animal: "Chickens (Eggs)",
    startup: "Very Low (~$80k large coop)",
    feed: "Wheat, Barley, or Sorghum only",
    output: "Egg pallets (peak sell Nov–Dec)",
    labor: "Low",
    verdict: "Best starter animal—tiny feed footprint, rapid payback, zero water haulage required in standard coops.",
  },
  {
    animal: "Sheep (Wool -> Fabric -> Clothes)",
    startup: "Low–Medium (~$100k–$150k)",
    feed: "Grass or Hay only",
    output: "Wool pallets (scales massively via Spinnery + Tailor Shop)",
    labor: "Low",
    verdict: "Easiest mid-game passive livestock; feeds off free mowed grass and prints money once paired with a Tailor Shop.",
  },
  {
    animal: "Water Buffalo (Buffalo Milk -> Mozzarella)",
    startup: "Medium–High (~$250k+ barn + herd)",
    feed: "Hay, Grass, or TMR",
    output: "Buffalo Milk -> Buffalo Mozzarella at Dairy",
    labor: "Medium",
    verdict: "Signature FS25 livestock addition: Buffalo Mozzarella commands premium Dairy payouts with simpler forage needs than full-TMR cows.",
  },
  {
    animal: "Dairy Cows (Milk + Slurry/Manure)",
    startup: "High (~$500k+ barn + TMR mixer + herd)",
    feed: "TMR (Hay + Silage + Straw + Mineral Feed)",
    output: "Milk, Slurry, Manure, Calves",
    labor: "High",
    verdict: "Late-game powerhouse—pairs directly with a Dairy (Cheese/Butter) and feeds Slurry/Manure into your Silage BGA.",
  },
  {
    animal: "Pigs (Reproduction & Sale)",
    startup: "Medium–High (~$250k+ barn + multi-crop feed)",
    feed: "Base (Corn/Sorghum) + Grain + Protein + Root Crops",
    output: "High-rate piglet reproduction + Slurry/Manure",
    labor: "High",
    verdict: "Only worth running if you already grow Corn, Soybeans, and Root Crops—or want massive Slurry volume for BGA/fertilizer.",
  },
];

const LIVESTOCK_FAQS: readonly FaqItem[] = [
  {
    question: "Which animal makes the fastest money for beginners in FS25?",
    answer:
      "Chickens and Sheep offer the fastest, lowest-stress ROI. Chickens only need Wheat or Barley and produce high-value Egg pallets, while Sheep run purely on Grass or Hay and feed directly into the Spinnery and Tailor Shop clothing chain.",
  },
  {
    question: "Are Water Buffalo better than Dairy Cows in FS25?",
    answer:
      "Water Buffalo are easier to start and produce Buffalo Milk, which turns into high-margin Buffalo Mozzarella at a Dairy. Traditional Dairy Cows produce higher raw milk volume plus stronger Slurry/Manure output for large BGA setups, making both viable depending on your farm scale.",
  },
  {
    question: "Do Pigs make good money in Farming Simulator 25?",
    answer:
      "Pigs generate profit through rapid reproduction rather than pallets, but their 4-category diet (Corn, Grain, Protein, Root Crops) requires diverse fields or expensive bought Pig Food. Most players save Pigs for late-game farms.",
  },
];

export default function LivestockProfitPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 space-y-10">
      <header className="space-y-2">
        <h1 className="text-2xl font-bold tracking-tight sm:text-4xl">
          FS25 Livestock &amp; Animal Profit Guide
        </h1>
        <p className="max-w-3xl text-sm leading-relaxed" style={{ color: "var(--ap-muted)" }}>
          Compare Chickens, Sheep, Water Buffalo, Dairy Cows, and Pigs on Normal difficulty—including feed complexity, reproduction loops, and factory synergy. Pair your livestock plan with our{" "}
          <Link href="/silage-bga" className="underline underline-offset-2" style={{ color: "var(--ap-accent)" }}>
            Silage &amp; BGA Guide
          </Link>{" "}
          or compare passive returns in the{" "}
          <Link href="/greenhouse-kimchi" className="underline underline-offset-2" style={{ color: "var(--ap-accent)" }}>
            Greenhouse vs Kimchi vs BGA Comparator
          </Link>.
        </p>
      </header>

      <section className="space-y-3" aria-labelledby="livestock-table">
        <h2 id="livestock-table" className="text-lg font-semibold">
          FS25 Animal ROI &amp; Feed Complexity Breakdown
        </h2>
        <div
          className="overflow-x-auto rounded-2xl border"
          style={{ backgroundColor: "var(--ap-surface)", borderColor: "var(--ap-border)" }}
        >
          <table className="w-full min-w-[740px] border-collapse text-left text-xs">
            <thead>
              <tr style={{ borderBottom: "1px solid var(--ap-border)", color: "var(--ap-muted)" }}>
                <th className="px-4 py-3 font-semibold">Livestock</th>
                <th className="px-4 py-3 font-semibold">Startup Cost</th>
                <th className="px-4 py-3 font-semibold">Feed Requirement</th>
                <th className="px-4 py-3 font-semibold">Primary Output</th>
                <th className="px-4 py-3 font-semibold">Labor</th>
                <th className="px-4 py-3 font-semibold">Verdict</th>
              </tr>
            </thead>
            <tbody>
              {LIVESTOCK_ROWS.map((row) => (
                <tr key={row.animal} style={{ borderBottom: "1px solid var(--ap-border)" }}>
                  <td className="px-4 py-3 font-semibold">{row.animal}</td>
                  <td className="px-4 py-3">{row.startup}</td>
                  <td className="px-4 py-3">{row.feed}</td>
                  <td className="px-4 py-3" style={{ color: "var(--ap-gold)" }}>{row.output}</td>
                  <td className="px-4 py-3">{row.labor}</td>
                  <td className="px-4 py-3" style={{ color: "var(--ap-muted)" }}>{row.verdict}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-2">
        <div
          className="rounded-2xl border p-5 space-y-2"
          style={{ backgroundColor: "var(--ap-surface)", borderColor: "var(--ap-border)" }}
        >
          <h2 className="text-base font-semibold">Smart Tip: Buy Young vs Mature Animals</h2>
          <p className="text-xs leading-relaxed" style={{ color: "var(--ap-muted)" }}>
            Buying 0-month animals saves upfront cash, but they consume feed for months before producing Milk, Wool, or Eggs. If you have cash flow, buying mature Chickens or mid-age Sheep/Buffalo accelerates your first pallet payout immediately.
          </p>
        </div>
        <div
          className="rounded-2xl border p-5 space-y-2"
          style={{ backgroundColor: "var(--ap-surface)", borderColor: "var(--ap-border)" }}
        >
          <h2 className="text-base font-semibold">Best Crop Pairings for Livestock</h2>
          <p className="text-xs leading-relaxed" style={{ color: "var(--ap-muted)" }}>
            Grow Barley for Chickens (highest grain yield per hectare), Grass/Hay for Sheep and Water Buffalo, and Corn Silage + Wheat Straw for Dairy Cow TMR. Check sowing windows in our{" "}
            <Link href="/crop-calendar" className="underline underline-offset-2" style={{ color: "var(--ap-accent)" }}>
              12-Month Crop Calendar
            </Link>.
          </p>
        </div>
      </section>

      <section
        className="rounded-2xl border p-5 space-y-2"
        style={{ backgroundColor: "var(--ap-surface)", borderColor: "var(--ap-border)" }}
        aria-labelledby="alpacas-expansion-note"
      >
        <h2 id="alpacas-expansion-note" className="text-base font-semibold">
          2026 Expansion Livestock: Alpacas (Beans &amp; Alpacas Expansion)
        </h2>
        <p className="text-xs leading-relaxed" style={{ color: "var(--ap-muted)" }}>
          Released October 27, 2026, the <strong>Beans &amp; Alpacas Expansion</strong> adds <strong>Alpacas</strong> as a low-stress pasture livestock option alongside new specialty crops and orchards. Alpacas fit cleanly into the same relaxed, forage-friendly mid-game niche as Sheep—giving players another steady fiber-style revenue loop without heavy TMR mixing. For the full expansion breakdown (including orchard AI helper notes), read our{" "}
          <Link href="/dlc-expansions-guide" className="underline underline-offset-2" style={{ color: "var(--ap-accent)" }}>
            FS25 DLC &amp; 2026 Updates Guide
          </Link>
          .
        </p>
      </section>

      <GuideContext path="/livestock-profit" />
      <GuideFaq items={LIVESTOCK_FAQS} />
    </div>
  );
}
