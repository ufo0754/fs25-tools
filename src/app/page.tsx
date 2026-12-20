import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CropProfitCalculator } from "@/components/CropProfitCalculator";
import { GuideContext } from "@/components/GuideContext";
import { GuideFaq, type FaqItem } from "@/components/GuideFaq";
import { FS25_CROPS, formatMonths } from "@/lib/fs25-data";
import { pageMetadata } from "@/lib/page-metadata";
import { SITE_CONFIG } from "@/lib/site";

export const metadata = pageMetadata("/", {
  title: SITE_CONFIG.fullName,
  description: SITE_CONFIG.description,
});

const HOME_FAQS: readonly FaqItem[] = [
  {
    question: "What is the most profitable crop per hectare in Farming Simulator 25?",
    answer:
      "For raw revenue per hectare with maximum field bonuses, Poplar (Wood Chips) and Grass Silage (3 cuts per year) top the charts on Normal difficulty, followed by Sugar Beet and Cotton. For low labor and starter combine gear, Soybeans remain the easiest high-margin cash crop.",
  },
  {
    question: "How do Easy, Normal, and Hard economy multipliers work in FS25?",
    answer:
      "Compared to the standard Normal (1.0x) Farm Manager economy, Easy (New Farmer) sells crops at roughly 1.6x higher prices, while Hard (Start From Scratch) pays roughly 0.6x of Normal baseline prices.",
  },
  {
    question: "When should I sell Soybeans, Canola, and Silage in FS25?",
    answer:
      "On the default Northern Hemisphere calendar, Soybeans peak in May–June, Canola peaks in March–April, and Grass Silage, Poplar Wood Chips, Rice, and Long Grain Rice peak in December–February.",
  },
  {
    question: "Are the yield and price numbers in this calculator official patch specs?",
    answer:
      "No—economy figures are community-verified Normal-difficulty baseline ranges for Farming Simulator 25. Exact sell prices vary slightly by map, seasonal fluctuation, and active mods or updates.",
  },
];

export default function HomePage() {
  const toolSchema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "@id": `${SITE_CONFIG.url}/#tool`,
    name: "FS25 Crop Profit & Yield Calculator",
    applicationCategory: "GameApplication",
    operatingSystem: "Web",
    url: `${SITE_CONFIG.url}/`,
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 space-y-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(toolSchema).replace(/</g, "\\u003c"),
        }}
      />

      {/* Hero Header */}
      <header className="space-y-3">
        <div
          className="inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-semibold"
          style={{
            backgroundColor: "var(--ap-surface)",
            borderColor: "var(--ap-border)",
            color: "var(--ap-accent)",
          }}
        >
          Farming Simulator 25 · Community-Verified Normal Baseline (Easy 1.6x / Hard 0.6x)
        </div>
        <h1 className="text-2xl font-bold tracking-tight sm:text-4xl">
          FS25 Crop Profit Calculator &amp; Best Sell Month Guide
        </h1>
        <p className="max-w-3xl text-sm leading-relaxed sm:text-base" style={{ color: "var(--ap-muted)" }}>
          Enter your field size in hectares or acres, toggle field preparation bonuses, and compare annual net profit across 14 major Farming Simulator 25 crops—including Soybeans, Grass Silage, Poplar, Cotton, Paddy Rice, and Long Grain Rice.
        </p>
      </header>

      {/* Interactive Calculator + Quick 12-Month Strip */}
      <CropProfitCalculator />

      {/* SSR Plain-HTML Reference Summary Table */}
      <section className="space-y-3" aria-labelledby="ssr-crop-table">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 id="ssr-crop-table" className="text-lg font-semibold">
            FS25 Crop Baseline Reference Table (Normal Difficulty, Northern Hemisphere)
          </h2>
          <Link
            href="/best-crops"
            className="inline-flex items-center gap-1 text-xs font-semibold underline underline-offset-2"
            style={{ color: "var(--ap-accent)" }}
          >
            Full crop rankings <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
        <div
          className="overflow-x-auto rounded-2xl border"
          style={{ backgroundColor: "var(--ap-surface)", borderColor: "var(--ap-border)" }}
        >
          <table className="w-full min-w-[680px] border-collapse text-left text-xs">
            <thead>
              <tr style={{ borderBottom: "1px solid var(--ap-border)", color: "var(--ap-muted)" }}>
                <th className="px-4 py-3 font-semibold">Crop</th>
                <th className="px-4 py-3 font-semibold">Plant</th>
                <th className="px-4 py-3 font-semibold">Harvest</th>
                <th className="px-4 py-3 font-semibold">Growth</th>
                <th className="px-4 py-3 font-semibold">Best Sell</th>
                <th className="px-4 py-3 font-semibold">Normal Peak / 1kL</th>
                <th className="px-4 py-3 font-semibold">Labor</th>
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
                  <td className="px-4 py-2.5">{crop.normalPriceRange}</td>
                  <td className="px-4 py-2.5">{crop.labor}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Sibling Tool Cards */}
      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4" aria-label="Explore more FS25 tools">
        {[
          {
            href: "/crop-calendar",
            title: "12-Month Crop Calendar",
            desc: "Filter any month to see exact Northern Hemisphere planting, harvest, and peak sell windows.",
          },
          {
            href: "/greenhouse-kimchi",
            title: "Greenhouse vs Kimchi vs BGA",
            desc: "Compare Large Greenhouse Lettuce ROI against Preserved Food Kimchi chains and Silage BGAs.",
          },
          {
            href: "/silage-bga",
            title: "Silage & BGA Production Guide",
            desc: "Grass bales vs Corn Chaff vs Sugar Beet Cut, 250kW vs 500kW sizing, and Digestate savings.",
          },
          {
            href: "/dlc-expansions-guide",
            title: "DLC & 2026 Updates Guide",
            desc: "Swiss Future Farm, Patch 1.26, Beans & Alpacas, Highlands Fishing (Kinlaig), and Precision Farming.",
          },
        ].map((card) => (
          <Link
            key={card.href}
            href={card.href}
            className="group rounded-2xl border p-4 transition hover:opacity-90 space-y-1.5"
            style={{ backgroundColor: "var(--ap-surface)", borderColor: "var(--ap-border)" }}
          >
            <div className="flex items-center justify-between text-sm font-bold">
              <span>{card.title}</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" style={{ color: "var(--ap-accent)" }} />
            </div>
            <p className="text-xs leading-relaxed" style={{ color: "var(--ap-muted)" }}>
              {card.desc}
            </p>
          </Link>
        ))}
      </section>

      <GuideContext path="/" />
      <GuideFaq items={HOME_FAQS} />
    </div>
  );
}
