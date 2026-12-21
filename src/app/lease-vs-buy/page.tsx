import Link from "next/link";
import { ArrowRight, Scale } from "lucide-react";
import { GuideContext } from "@/components/GuideContext";
import { GuideFaq, type FaqItem } from "@/components/GuideFaq";
import { LeaseVsBuyCalculator } from "@/components/LeaseVsBuyCalculator";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata = pageMetadata("/lease-vs-buy", {
  title: "FS25 Lease vs Buy Calculator — Break-Even Hours & Machine Depreciation",
  description:
    "Compare leasing vs buying tractors, combine harvesters, beet lifters, and lime spreaders in Farming Simulator 25. Calculate estimated break-even hours using the community baseline formula (2% base + 1%/day + 2.1%/hour) and estimated resale value.",
});

const REFERENCE_SCENARIOS = [
  {
    machine: "Combine Harvester (Seasonal)",
    price: 350000,
    hours: 2,
    days: 1,
    resalePct: 80,
    useCase: "1–2×/year grain harvest",
  },
  {
    machine: "Beet / Potato Harvester",
    price: 480000,
    hours: 3,
    days: 2,
    resalePct: 80,
    useCase: "High-cost niche root crops",
  },
  {
    machine: "Lime Spreader",
    price: 45000,
    hours: 3,
    days: 1,
    resalePct: 80,
    useCase: "Applied once every 3 harvests",
  },
  {
    machine: "Medium Tractor (Workhorse)",
    price: 180000,
    hours: 25,
    days: 12,
    resalePct: 75,
    useCase: "All-season hauling & field prep",
  },
  {
    machine: "Heavy Tractor (Multi-Season)",
    price: 320000,
    hours: 20,
    days: 10,
    resalePct: 75,
    useCase: "High-HP tillage & large seeders",
  },
  {
    machine: "Direct-Drill Seeder",
    price: 95000,
    hours: 8,
    days: 3,
    resalePct: 80,
    useCase: "Used across multiple crop windows",
  },
] as const;

const LEASE_FAQS: readonly FaqItem[] = [
  {
    question: "How is leasing cost calculated in Farming Simulator 25?",
    answer:
      "The standard FS25 community baseline estimate charges roughly 2% of the machine's purchase price upfront, plus 1% per in-game day held, plus 2.1% per operating hour used. Exact fees can vary slightly with economy difficulty, mods, or patch updates.",
  },
  {
    question: "When should I lease instead of buy in FS25?",
    answer:
      "Lease high-price, low-hour seasonal gear—such as combine harvesters, sugar beet lifters, cotton pickers, and lime spreaders—that you only run 1–2 times per year for a few hours, then return them right after the job to avoid daily holding fees.",
  },
  {
    question: "When is buying cheaper than leasing in FS25?",
    answer:
      "Buying is usually better for daily workhorse tractors, trailers, and implements you keep across multiple seasons or run past roughly 15–20 hours (even sooner if you hold them for many in-game days). Assuming ~80% low-hour resale value, net depreciation quickly beats stacked lease fees.",
  },
  {
    question: "Should I take a bank loan or lease equipment on a new farm?",
    answer:
      "For early-game expansion, using a bank loan to purchase farmland or steady-income buildings is generally safer than paying ongoing lease fees on depreciating machinery. Lease only for brief seasonal peaks when you do not yet have capital to buy.",
  },
];

function fmtUsd(value: number): string {
  return `$${Math.round(value).toLocaleString("en-US")}`;
}

export default function LeaseVsBuyPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 space-y-10">
      <header className="space-y-2">
        <div
          className="inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-semibold"
          style={{
            backgroundColor: "var(--ap-surface)",
            borderColor: "var(--ap-border)",
            color: "var(--ap-accent)",
          }}
        >
          Interactive Tool · Community Baseline Formula
        </div>
        <h1 className="text-2xl font-bold tracking-tight sm:text-4xl">
          FS25 Lease vs Buy Calculator &amp; Break-Even Guide
        </h1>
        <p className="max-w-3xl text-sm leading-relaxed" style={{ color: "var(--ap-muted)" }}>
          Decide whether to lease seasonal harvesters or buy multi-season tractors in Farming Simulator 25. Pair your equipment budget with the{" "}
          <Link href="/" className="underline underline-offset-2" style={{ color: "var(--ap-accent)" }}>
            Crop Profit Calculator
          </Link>
          , compare high-margin fields in{" "}
          <Link href="/best-crops" className="underline underline-offset-2" style={{ color: "var(--ap-accent)" }}>
            Best Crops Ranked
          </Link>
          , or review Precision Farming &amp; DLC fleet trade-offs in our{" "}
          <Link href="/dlc-expansions-guide" className="underline underline-offset-2" style={{ color: "var(--ap-accent)" }}>
            DLC &amp; 2026 Updates Guide
          </Link>
          .
        </p>
      </header>

      {/* Interactive Calculator */}
      <LeaseVsBuyCalculator />

      {/* SSR Plain-HTML Reference Table */}
      <section className="space-y-3" aria-labelledby="lvb-reference-heading">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 id="lvb-reference-heading" className="text-lg font-semibold flex items-center gap-2">
            <Scale className="h-5 w-5" style={{ color: "var(--ap-accent)" }} />
            FS25 Lease vs Buy Reference Scenarios (Baseline Estimate)
          </h2>
          <Link
            href="/best-crops"
            className="inline-flex items-center gap-1 text-xs font-semibold underline underline-offset-2"
            style={{ color: "var(--ap-accent)" }}
          >
            Check crop ROI <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
        <div
          className="overflow-x-auto rounded-2xl border"
          style={{ backgroundColor: "var(--ap-surface)", borderColor: "var(--ap-border)" }}
        >
          <table className="w-full min-w-[760px] border-collapse text-left text-xs">
            <thead>
              <tr style={{ borderBottom: "1px solid var(--ap-border)", color: "var(--ap-muted)" }}>
                <th className="px-4 py-3 font-semibold">Machine Scenario</th>
                <th className="px-4 py-3 font-semibold">Price</th>
                <th className="px-4 py-3 font-semibold">Hours / Days</th>
                <th className="px-4 py-3 font-semibold">Est. Lease Cost</th>
                <th className="px-4 py-3 font-semibold">Net Buy Cost</th>
                <th className="px-4 py-3 font-semibold">Break-Even</th>
                <th className="px-4 py-3 font-semibold">Verdict</th>
              </tr>
            </thead>
            <tbody>
              {REFERENCE_SCENARIOS.map((row) => {
                const leaseCost = row.price * (0.02 + 0.01 * row.days + 0.021 * row.hours);
                const netBuyCost = row.price * (1 - row.resalePct / 100);
                const breakEven = ((1 - row.resalePct / 100) - (0.02 + 0.01 * row.days)) / 0.021;
                const isLease = leaseCost < netBuyCost;
                return (
                  <tr key={row.machine} style={{ borderBottom: "1px solid var(--ap-border)" }}>
                    <td className="px-4 py-3">
                      <div className="font-semibold">{row.machine}</div>
                      <div className="text-[11px]" style={{ color: "var(--ap-muted)" }}>{row.useCase}</div>
                    </td>
                    <td className="px-4 py-3 tabular-nums">{fmtUsd(row.price)}</td>
                    <td className="px-4 py-3 whitespace-nowrap tabular-nums">
                      {row.hours}h / {row.days}d
                    </td>
                    <td className="px-4 py-3 tabular-nums font-medium" style={{ color: "var(--ap-gold)" }}>
                      {fmtUsd(leaseCost)}
                    </td>
                    <td className="px-4 py-3 tabular-nums font-medium" style={{ color: "var(--ap-accent)" }}>
                      {fmtUsd(netBuyCost)}
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap tabular-nums">
                      {breakEven <= 0 ? "0 hrs" : `${breakEven.toFixed(1).replace(/\.0$/, "")} hrs`}
                    </td>
                    <td className="px-4 py-3 font-bold" style={{ color: isLease ? "var(--ap-gold)" : "var(--ap-accent)" }}>
                      {isLease ? "Lease" : "Buy"}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      <GuideContext path="/lease-vs-buy" />
      <GuideFaq items={LEASE_FAQS} />
    </div>
  );
}
