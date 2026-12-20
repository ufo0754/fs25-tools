import Link from "next/link";
import { GreenhouseComparator } from "@/components/GreenhouseComparator";
import { GuideContext } from "@/components/GuideContext";
import { GuideFaq, type FaqItem } from "@/components/GuideFaq";
import { PASSIVE_INCOME_BASELINE } from "@/lib/fs25-data";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata = pageMetadata("/greenhouse-kimchi", {
  title: "FS25 Greenhouse Lettuce vs Kimchi Factory vs Silage BGA ROI",
  description:
    "Interactive Farming Simulator 25 passive income comparator. Compare Large Greenhouse Lettuce, Preserved Food Factory (Kimchi), and Silage BGA break-even timelines.",
});

const GREENHOUSE_FAQS: readonly FaqItem[] = [
  {
    question: "Why is Lettuce the best single crop for FS25 Large Greenhouses?",
    answer:
      "Lettuce yields the highest dollar value per liter of water and per pallet space among standard greenhouse crops—generating roughly $140k–$145k/yr gross per Large Greenhouse on Normal difficulty when sold manually, with minimal pallet count compared to tomatoes or strawberries.",
  },
  {
    question: "What is the greenhouse divided-production penalty in FS25?",
    answer:
      "When you activate multiple recipes in one greenhouse at the same time (for example, Garlic + Spring Onion + Napa Cabbage), the greenhouse divides its production cycles across every active crop rather than multiplying output. Always run one dedicated crop per greenhouse.",
  },
  {
    question: "Is the Preserved Food Factory Kimchi chain better than spamming Lettuce greenhouses?",
    answer:
      "Purely by return on capital and labor, no: a Kimchi chain requires $250k–$440k upfront across the factory plus dedicated greenhouses for Napa Cabbage, Garlic, Spring Onion, and Chili Pepper, yielding ~$200k–$240k/yr gross with high pallet handling. For the same $250k, 6–7 Lettuce greenhouses earn far more with almost zero labor.",
  },
];

export default function GreenhouseKimchiPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 space-y-10">
      <header className="space-y-2">
        <h1 className="text-2xl font-bold tracking-tight sm:text-4xl">
          Greenhouse Lettuce vs Kimchi Factory vs Silage BGA ROI
        </h1>
        <p className="max-w-3xl text-sm leading-relaxed" style={{ color: "var(--ap-muted)" }}>
          Compare Farming Simulator 25&apos;s three most popular passive and semi-passive income setups. Adjust greenhouse count, economy difficulty, and auto-sell fees below, or dive deeper into our{" "}
          <Link href="/silage-bga" className="underline underline-offset-2" style={{ color: "var(--ap-accent)" }}>
            Silage &amp; BGA Production Guide
          </Link>{" "}
          and{" "}
          <Link href="/livestock-profit" className="underline underline-offset-2" style={{ color: "var(--ap-accent)" }}>
            Livestock ROI Guide
          </Link>.
        </p>
      </header>

      <GreenhouseComparator />

      {/* SSR Baseline Comparison Table */}
      <section className="space-y-3" aria-labelledby="passive-baseline-table">
        <h2 id="passive-baseline-table" className="text-lg font-semibold">
          Normal-Difficulty Passive Income Baseline Comparison
        </h2>
        <div
          className="overflow-x-auto rounded-2xl border"
          style={{ backgroundColor: "var(--ap-surface)", borderColor: "var(--ap-border)" }}
        >
          <table className="w-full min-w-[680px] border-collapse text-left text-xs">
            <thead>
              <tr style={{ borderBottom: "1px solid var(--ap-border)", color: "var(--ap-muted)" }}>
                <th className="px-4 py-3 font-semibold">Setup</th>
                <th className="px-4 py-3 font-semibold">Upfront Cost</th>
                <th className="px-4 py-3 font-semibold">Annual Gross (Normal)</th>
                <th className="px-4 py-3 font-semibold">Labor</th>
                <th className="px-4 py-3 font-semibold">Key Operational Note</th>
              </tr>
            </thead>
            <tbody>
              {PASSIVE_INCOME_BASELINE.map((opt) => (
                <tr key={opt.id} style={{ borderBottom: "1px solid var(--ap-border)" }}>
                  <td className="px-4 py-3 font-semibold">{opt.name}</td>
                  <td className="px-4 py-3">
                    {opt.upfrontMin === opt.upfrontMax
                      ? `~$${opt.upfrontMin.toLocaleString()}`
                      : `~$${opt.upfrontMin.toLocaleString()}–$${opt.upfrontMax.toLocaleString()}`}
                  </td>
                  <td className="px-4 py-3 font-semibold" style={{ color: "var(--ap-accent)" }}>
                    ~${opt.annualGrossMin.toLocaleString()}–${opt.annualGrossMax.toLocaleString()}/yr
                  </td>
                  <td className="px-4 py-3">{opt.labor}</td>
                  <td className="px-4 py-3" style={{ color: "var(--ap-muted)" }}>
                    {opt.keyCaveat}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <GuideContext path="/greenhouse-kimchi" />
      <GuideFaq items={GREENHOUSE_FAQS} />
    </div>
  );
}
