import Link from "next/link";
import { Award, Sprout, Wrench } from "lucide-react";
import { GuideContext } from "@/components/GuideContext";
import { GuideFaq, type FaqItem } from "@/components/GuideFaq";
import { FS25_CROPS, formatMonths } from "@/lib/fs25-data";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata = pageMetadata("/best-crops", {
  title: "Best Crops in FS25 — Ranked by Profit per Hectare, Labor & Gear Cost",
  description:
    "All 14 major Farming Simulator 25 crops ranked by Normal-difficulty profit per hectare, labor intensity, and startup equipment cost—from Soybeans to Poplar and Paddy Rice.",
});

const BEST_CROPS_FAQS: readonly FaqItem[] = [
  {
    question: "What is the best starter crop in Farming Simulator 25?",
    answer:
      "Soybeans and Canola are the best starter crops. Both use standard seeders and regular grain combine headers, produce compact high-value harvests (fewer trailer trips), and require minimal upkeep.",
  },
  {
    question: "Is Paddy Rice worth the specialized equipment in FS25?",
    answer:
      "Paddy Rice has a fast 4-month growth cycle and high price per 1,000L (~$3,000–$3,500 Normal), but requires building flooded paddies plus buying or leasing a rice planter and specialized rice harvester. Long Grain Rice is a cheaper mid-game stepping stone since it harvests with a standard grain header.",
  },
  {
    question: "Why do Grass Silage and Poplar beat standard grain crops per hectare?",
    answer:
      "Grass Silage harvests 3 times per year without reseeding, while Poplar generates massive wood-chip tonnage on a perennial stump. Both trade higher hauling and baling labor for much higher annual revenue per hectare.",
  },
];

export default function BestCropsPage() {
  // Rank by Normal difficulty +100% yield bonus net/ha/year
  const ranked = [...FS25_CROPS]
    .map((crop) => {
      const fullYieldPerHa = crop.baseYieldLPerHa * 2 * crop.harvestsPerYear;
      const estNetPerHa = Math.round(
        (fullYieldPerHa / 1000) * crop.normalPeakPricePer1kL - crop.seedCostPerHa
      );
      return { crop, fullYieldPerHa, estNetPerHa };
    })
    .sort((a, b) => b.estNetPerHa - a.estNetPerHa);

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 space-y-10">
      <header className="space-y-2">
        <h1 className="text-2xl font-bold tracking-tight sm:text-4xl">
          Best Crops in FS25 Ranked by Profit, Labor &amp; Equipment
        </h1>
        <p className="max-w-3xl text-sm leading-relaxed" style={{ color: "var(--ap-muted)" }}>
          Community-verified Normal-difficulty rankings assuming full +100% field yield bonuses and selling during peak seasonal months. Want to test your exact field size or Easy/Hard multipliers? Use our{" "}
          <Link href="/" className="underline underline-offset-2" style={{ color: "var(--ap-accent)" }}>
            Crop Profit Calculator
          </Link>{" "}
          or verify sowing dates in the{" "}
          <Link href="/crop-calendar" className="underline underline-offset-2" style={{ color: "var(--ap-accent)" }}>
            12-Month Crop Calendar
          </Link>.
        </p>
      </header>

      {/* 3 Quick Tier Callouts */}
      <section className="grid gap-4 md:grid-cols-3" aria-label="Best crop picks by playstyle">
        <div
          className="rounded-2xl border p-4 space-y-1.5"
          style={{ backgroundColor: "var(--ap-surface)", borderColor: "var(--ap-accent)" }}
        >
          <div className="flex items-center gap-1.5 text-xs font-bold uppercase" style={{ color: "var(--ap-accent)" }}>
            <Sprout className="h-4 w-4" /> Best Starter / Low Effort
          </div>
          <h2 className="text-base font-bold">Soybeans &amp; Canola</h2>
          <p className="text-xs leading-relaxed" style={{ color: "var(--ap-muted)" }}>
            Standard combine gear, minimal trailer trips, and strong peak payouts (Soybeans May–Jun; Canola Mar–Apr).
          </p>
        </div>

        <div
          className="rounded-2xl border p-4 space-y-1.5"
          style={{ backgroundColor: "var(--ap-surface)", borderColor: "var(--ap-gold)" }}
        >
          <div className="flex items-center gap-1.5 text-xs font-bold uppercase" style={{ color: "var(--ap-gold)" }}>
            <Award className="h-4 w-4" /> Highest Annual / Hectare
          </div>
          <h2 className="text-base font-bold">Grass Silage &amp; Poplar</h2>
          <p className="text-xs leading-relaxed" style={{ color: "var(--ap-muted)" }}>
            Grass Silage cuts 3x/year and feeds your BGA; Poplar Wood Chips lead single-harvest tonnage when sold Dec–Feb.
          </p>
        </div>

        <div
          className="rounded-2xl border p-4 space-y-1.5"
          style={{ backgroundColor: "var(--ap-surface)", borderColor: "var(--ap-border)" }}
        >
          <div className="flex items-center gap-1.5 text-xs font-bold uppercase" style={{ color: "#38bdf8" }}>
            <Wrench className="h-4 w-4" /> Best Production Upside
          </div>
          <h2 className="text-base font-bold">Cotton, Wheat &amp; Barley</h2>
          <p className="text-xs leading-relaxed" style={{ color: "var(--ap-muted)" }}>
            Cotton scales dramatically via Spinnery + Tailor Shop; Wheat and Barley add straw swaths and feed Chickens or Flour Mills.
          </p>
        </div>
      </section>

      {/* Full Ranked Table */}
      <section className="space-y-3" aria-labelledby="ranked-crops-table">
        <h2 id="ranked-crops-table" className="text-lg font-semibold">
          All 14 FS25 Crops Ranked (Normal Difficulty, +100% Yield Bonus)
        </h2>
        <div
          className="overflow-x-auto rounded-2xl border"
          style={{ backgroundColor: "var(--ap-surface)", borderColor: "var(--ap-border)" }}
        >
          <table className="w-full min-w-[760px] border-collapse text-left text-xs">
            <thead>
              <tr style={{ borderBottom: "1px solid var(--ap-border)", color: "var(--ap-muted)" }}>
                <th className="px-4 py-3 font-semibold">#</th>
                <th className="px-4 py-3 font-semibold">Crop</th>
                <th className="px-4 py-3 font-semibold">Est. Net / Ha / Yr</th>
                <th className="px-4 py-3 font-semibold">Full Yield / Ha</th>
                <th className="px-4 py-3 font-semibold">Peak Sell</th>
                <th className="px-4 py-3 font-semibold">Labor</th>
                <th className="px-4 py-3 font-semibold">Gear Tier</th>
              </tr>
            </thead>
            <tbody>
              {ranked.map(({ crop, fullYieldPerHa, estNetPerHa }, idx) => (
                <tr key={crop.id} style={{ borderBottom: "1px solid var(--ap-border)" }}>
                  <td className="px-4 py-2.5 font-bold" style={{ color: "var(--ap-muted)" }}>
                    {idx + 1}
                  </td>
                  <td className="px-4 py-2.5">
                    <div className="font-semibold">{crop.name}</div>
                    <div className="text-[11px]" style={{ color: "var(--ap-muted)" }}>
                      {crop.growthLabel}
                      {crop.hasStraw ? " · +Straw" : ""}
                    </div>
                  </td>
                  <td className="px-4 py-2.5 font-bold" style={{ color: "var(--ap-accent)" }}>
                    ~${estNetPerHa.toLocaleString()}
                  </td>
                  <td className="px-4 py-2.5">{fullYieldPerHa.toLocaleString()} L</td>
                  <td className="px-4 py-2.5 font-semibold" style={{ color: "var(--ap-gold)" }}>
                    {formatMonths(crop.bestSellMonths)}
                  </td>
                  <td className="px-4 py-2.5">{crop.labor}</td>
                  <td className="px-4 py-2.5">{crop.equipmentTier}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <GuideContext path="/best-crops" />
      <GuideFaq items={BEST_CROPS_FAQS} />
    </div>
  );
}
