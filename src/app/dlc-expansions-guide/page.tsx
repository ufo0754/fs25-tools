import Link from "next/link";
import { Compass, ExternalLink, Layers, PackageCheck, Sparkles, Tractor } from "lucide-react";
import { GuideContext } from "@/components/GuideContext";
import { GuideFaq, type FaqItem } from "@/components/GuideFaq";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata = pageMetadata("/dlc-expansions-guide", {
  title: "FS25 DLC, Expansions & 2026 Free Updates Guide — Buying & Feature Breakdown",
  description:
    "Verified 2026 Farming Simulator 25 updates and expansions guide: Swiss Future Farm (free map), Content Update #8 & Patch 1.26, Beans & Alpacas, Highlands Fishing (Kinlaig), Precision Farming, and Mercedes-Benz Pack vs Nexat trade-offs.",
});

const RELEASES_TABLE = [
  {
    name: "Swiss Future Farm",
    type: "Free Map (ModHub / Official)",
    date: "Dec 9, 2026",
    highlights: "Real-world Swiss smart-farming map with research-style field layouts and compact European roads.",
    caveat: "Tighter farmyards favor medium European gear over oversized 15m+ North American implements.",
    sourceUrl: "https://store.steampowered.com/news/app/2300320/view/714546370169536609",
    sourceLabel: "Steam News",
  },
  {
    name: "Free Content Update #8 + Patch 1.26",
    type: "Free Patch & Machines",
    date: "Dec 8, 2026",
    highlights: "New free machinery additions paired with Patch 1.26 gameplay, stability, and AI pathing fixes.",
    caveat: "Always back up heavily modded saves and check ModHub script updates after major patches.",
    sourceUrl: "https://store.steampowered.com/news/app/2300320/view/693153638369988140",
    sourceLabel: "Steam News",
  },
  {
    name: "Beans & Alpacas Expansion",
    type: "Paid Expansion",
    date: "Oct 27, 2026",
    highlights: "Adds Alpacas livestock, specialty crops/orchards, and dedicated harvesting & handling equipment.",
    caveat: "Community note: AI helpers frequently struggle with tight orchard row turns—manual driving or wider headlands are recommended.",
    sourceUrl: "https://store.steampowered.com/news/app/2300320/view/714541927145413389",
    sourceLabel: "Steam News",
  },
  {
    name: "Highlands Fishing Expansion",
    type: "Paid Expansion",
    date: "Expansion",
    highlights: "Introduces the Kinlaig Scottish Highlands map, Onions crop, fish farming chains, and a versatile multi-crop seeder.",
    caveat: "Fish farming and Onions add rewarding variety, but require dedicated logistics alongside standard arable work.",
    sourceUrl: "https://store.steampowered.com/app/2300320/",
    sourceLabel: "Steam Store",
  },
  {
    name: "Precision Farming",
    type: "Free Official DLC",
    date: "Free DLC",
    highlights: "Soil sampling & soil types, variable-rate nitrogen fixing, pH liming, environmental score, and economic input savings.",
    caveat: "Community note: Nexat smart-spraying modules can show spot-spraying quirks on irregular headlands—verify coverage overlays.",
    sourceUrl: "https://www.farming-simulator.com/",
    sourceLabel: "Official Site",
  },
  {
    name: "Mercedes-Benz Pack",
    type: "Paid Pack",
    date: "Equipment Pack",
    highlights: "Unimog multi-role utility trucks and Mercedes-Benz haulers built for fast road transport and flexible attachments.",
    caveat: "Unimog versatility shines on cramped European/Highland maps, whereas Nexat mega-equipment is cumbersome outside wide 4x or large flat fields.",
    sourceUrl: "https://store.steampowered.com/app/2300320/",
    sourceLabel: "Steam Store",
  },
] as const;

const DLC_FAQS: readonly FaqItem[] = [
  {
    question: "Which 2026 FS25 updates are completely free?",
    answer:
      "Swiss Future Farm (released Dec 9, 2026), Free Content Update #8 + Patch 1.26 (Dec 8, 2026), and the Precision Farming DLC are all free additions. You do not need a Season Pass to download Swiss Future Farm or Precision Farming.",
  },
  {
    question: "Is the Beans & Alpacas Expansion worth buying for solo players?",
    answer:
      "Yes if you enjoy specialty farming and passive wool-like livestock loops with Alpacas. Just note that tight orchard rows can trip up stock AI helpers, so solo players should leave generous headlands or handle orchard passes manually.",
  },
  {
    question: "Should I pick Highlands Fishing or Beans & Alpacas first?",
    answer:
      "Pick Highlands Fishing if you want a full new scenic map (Kinlaig) plus Onions, fish farming, and a versatile seeder. Pick Beans & Alpacas if you primarily want new specialty crops, orchards, and Alpaca livestock to expand your existing farm.",
  },
  {
    question: "Mercedes-Benz Unimog vs Nexat mega-equipment: which fits smaller maps better?",
    answer:
      "The Mercedes-Benz Unimog is far more practical on standard 2km maps like Zielonka, Swiss Future Farm, or Kinlaig because of its compact turning radius and road speed. Nexat wide-span systems excel mainly on large, flat North American or 4x PC fields.",
  },
];

export default function DlcExpansionsGuidePage() {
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
          Verified Dec 2026 · Official Steam &amp; GIANTS Release Breakdown
        </div>
        <h1 className="text-2xl font-bold tracking-tight sm:text-4xl">
          FS25 DLC, Expansions &amp; 2026 Free Updates Guide
        </h1>
        <p className="max-w-3xl text-sm leading-relaxed" style={{ color: "var(--ap-muted)" }}>
          Every major 2026 Farming Simulator 25 release compared—from free additions like Swiss Future Farm, Content Update #8 (Patch 1.26), and Precision Farming to paid expansions including Beans &amp; Alpacas, Highlands Fishing, and the Mercedes-Benz Pack. Plan your crop ROI in the{" "}
          <Link href="/" className="underline underline-offset-2" style={{ color: "var(--ap-accent)" }}>
            Crop Profit Calculator
          </Link>
          , compare field layouts on{" "}
          <Link href="/best-maps" className="underline underline-offset-2" style={{ color: "var(--ap-accent)" }}>
            Best FS25 Maps
          </Link>
          , check animal margins in our{" "}
          <Link href="/livestock-profit" className="underline underline-offset-2" style={{ color: "var(--ap-accent)" }}>
            Livestock Profit Guide
          </Link>
          , or run the{" "}
          <Link href="/lease-vs-buy" className="underline underline-offset-2" style={{ color: "var(--ap-accent)" }}>
            Lease vs Buy Calculator
          </Link>{" "}
          before purchasing expensive DLC machinery.
        </p>
      </header>

      {/* SSR Comparison Table */}
      <section className="space-y-3" aria-labelledby="dlc-comparison-heading">
        <h2 id="dlc-comparison-heading" className="text-lg font-semibold flex items-center gap-2">
          <PackageCheck className="h-5 w-5" style={{ color: "var(--ap-accent)" }} />
          2026 FS25 Updates &amp; Expansions Comparison Table
        </h2>
        <div
          className="overflow-x-auto rounded-2xl border"
          style={{ backgroundColor: "var(--ap-surface)", borderColor: "var(--ap-border)" }}
        >
          <table className="w-full min-w-[780px] border-collapse text-left text-xs">
            <thead>
              <tr style={{ borderBottom: "1px solid var(--ap-border)", color: "var(--ap-muted)" }}>
                <th className="px-4 py-3 font-semibold">Release / DLC</th>
                <th className="px-4 py-3 font-semibold">Type</th>
                <th className="px-4 py-3 font-semibold">Release</th>
                <th className="px-4 py-3 font-semibold">Key Additions</th>
                <th className="px-4 py-3 font-semibold">Practical / Community Note</th>
                <th className="px-4 py-3 font-semibold">Official Source</th>
              </tr>
            </thead>
            <tbody>
              {RELEASES_TABLE.map((item) => (
                <tr key={item.name} style={{ borderBottom: "1px solid var(--ap-border)" }}>
                  <td className="px-4 py-3 font-semibold">{item.name}</td>
                  <td className="px-4 py-3" style={{ color: "var(--ap-gold)" }}>
                    {item.type}
                  </td>
                  <td className="px-4 py-3 whitespace-nowrap">{item.date}</td>
                  <td className="px-4 py-3 leading-relaxed">{item.highlights}</td>
                  <td className="px-4 py-3 leading-relaxed" style={{ color: "var(--ap-muted)" }}>
                    {item.caveat}
                  </td>
                  <td className="px-4 py-3 whitespace-nowrap">
                    <a
                      href={item.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 underline underline-offset-2 hover:opacity-80"
                      style={{ color: "var(--ap-accent)" }}
                    >
                      {item.sourceLabel}
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Deep-Dive Cards */}
      <section className="grid gap-4 md:grid-cols-2" aria-label="2026 FS25 release deep dives">
        <article
          className="rounded-2xl border p-5 space-y-2.5"
          style={{ backgroundColor: "var(--ap-surface)", borderColor: "var(--ap-border)" }}
        >
          <h2 className="text-base font-semibold flex items-center gap-2">
            <Sparkles className="h-4 w-4" style={{ color: "var(--ap-accent)" }} />
            December 2026 Free Releases: Swiss Future Farm &amp; Update #8
          </h2>
          <p className="text-xs leading-relaxed" style={{ color: "var(--ap-muted)" }}>
            On{" "}
            <a
              href="https://store.steampowered.com/news/app/2300320/view/693153638369988140"
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-2"
              style={{ color: "var(--ap-accent)" }}
            >
              December 8, 2026, Free Content Update #8 and Patch 1.26
            </a>{" "}
            added two free machines to the dealership—<strong>Summers Manufacturing Samurai</strong> (cultivator) and <strong>J&amp;M Manufacturing LC390</strong> (seed tender)—plus <strong>cross-platform saves between Xbox Series X|S and Windows PC (Microsoft Store / Xbox App)</strong> via Microsoft PlayFab (followed by Hotfix 1.26.1.0), Steering Assist lock fixes, pasture fence corner fixes, and <strong>Beans &amp; Alpacas Expansion v1.2.0.0</strong>. One day later on{" "}
            <a
              href="https://store.steampowered.com/news/app/2300320/view/714546370169536609"
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-2"
              style={{ color: "var(--ap-accent)" }}
            >
              December 9, 2026, Swiss Future Farm
            </a>{" "}
            launched as a free official map modeled after Tänikon, Switzerland (33 purchasable fields, ~3.04 ha average, 2 forest plots)—making it a natural playground for Precision Farming soil management and medium-scale European fleets.
          </p>
        </article>

        <article
          className="rounded-2xl border p-5 space-y-2.5"
          style={{ backgroundColor: "var(--ap-surface)", borderColor: "var(--ap-border)" }}
        >
          <h2 className="text-base font-semibold flex items-center gap-2">
            <Compass className="h-4 w-4" style={{ color: "var(--ap-gold)" }} />
            Beans &amp; Alpacas Expansion (Oct 27, 2026)
          </h2>
          <p className="text-xs leading-relaxed" style={{ color: "var(--ap-muted)" }}>
            The{" "}
            <a
              href="https://store.steampowered.com/news/app/2300320/view/714541927145413389"
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-2"
              style={{ color: "var(--ap-accent)" }}
            >
              Beans &amp; Alpacas Expansion
            </a>{" "}
            introduces specialty crops/orchards and Alpaca livestock. Alpacas fit neatly alongside Sheep for low-stress fiber production—see our{" "}
            <Link href="/livestock-profit" className="underline underline-offset-2" style={{ color: "var(--ap-accent)" }}>
              Livestock Profit Guide
            </Link>{" "}
            for pen planning. Honest community caveat: standard AI workers still struggle with tight orchard row spacing and narrow headlands, so plan extra turnaround room or drive orchard harvests manually.
          </p>
        </article>

        <article
          className="rounded-2xl border p-5 space-y-2.5"
          style={{ backgroundColor: "var(--ap-surface)", borderColor: "var(--ap-border)" }}
        >
          <h2 className="text-base font-semibold flex items-center gap-2">
            <Layers className="h-4 w-4" style={{ color: "var(--ap-accent)" }} />
            Highlands Fishing Expansion (Kinlaig Map)
          </h2>
          <p className="text-xs leading-relaxed" style={{ color: "var(--ap-muted)" }}>
            Highlands Fishing brings the atmospheric <strong>Kinlaig</strong> map, a new <strong>Onions</strong> crop, dedicated <strong>fish farming</strong> aquaculture mechanics, and a versatile seeder that saves early-game tractor switching. Compare Kinlaig against base-game and free maps on{" "}
            <Link href="/best-maps" className="underline underline-offset-2" style={{ color: "var(--ap-accent)" }}>
              Best FS25 Maps
            </Link>{" "}
            and benchmark crop margins in{" "}
            <Link href="/best-crops" className="underline underline-offset-2" style={{ color: "var(--ap-accent)" }}>
              Best Crops Ranked
            </Link>
            .
          </p>
        </article>

        <article
          className="rounded-2xl border p-5 space-y-2.5"
          style={{ backgroundColor: "var(--ap-surface)", borderColor: "var(--ap-border)" }}
        >
          <h2 className="text-base font-semibold flex items-center gap-2">
            <Tractor className="h-4 w-4" style={{ color: "var(--ap-gold)" }} />
            Precision Farming &amp; Mercedes-Benz vs Nexat Trade-Offs
          </h2>
          <p className="text-xs leading-relaxed" style={{ color: "var(--ap-muted)" }}>
            <strong>Precision Farming (Free)</strong> rewards soil-type mapping, legume nitrogen fixing, and variable-rate applications with real economic savings and an environmental score bonus—though players report occasional smart-spraying quirks when pairing it with Nexat sprayer modules on angled headlands. For fleet sizing, the <strong>Mercedes-Benz Pack</strong> (especially the versatile Unimog) excels on compact European and Highland maps, whereas <strong>Nexat</strong> mega-equipment shines only on wide, obstacle-free fields.
          </p>
        </article>
      </section>

      {/* Precision Farming 6-Step Workflow */}
      <section className="space-y-3" aria-labelledby="pf-workflow-heading">
        <div className="space-y-1">
          <h2 id="pf-workflow-heading" className="text-lg font-semibold flex items-center gap-2">
            <Layers className="h-5 w-5" style={{ color: "var(--ap-accent)" }} />
            Precision Farming 6-Step Max Environmental Score Workflow
          </h2>
          <p className="text-xs leading-relaxed" style={{ color: "var(--ap-muted)" }}>
            Follow this sequence to maximize your Environmental Score (ES) bonus and avoid over-fertilization penalties. Considering buying specialized sensors or spot sprayers? Run the numbers in our{" "}
            <Link href="/lease-vs-buy" className="underline underline-offset-2" style={{ color: "var(--ap-accent)" }}>
              Lease vs Buy Calculator
            </Link>{" "}
            first.
          </p>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {[
            {
              step: "Step 1",
              title: "Soil Sampling",
              desc: "Buy the soil map from the field screen or drive a soil sampler to unlock exact soil-type nitrogen and pH overlays.",
            },
            {
              step: "Step 2",
              title: "Variable-Rate Liming",
              desc: "Apply lime in variable-rate mode so spreader output targets only low-pH zones that actually need correction.",
            },
            {
              step: "Step 3",
              title: "Direct Drill Seeding",
              desc: "Use a direct drill and avoid mixing fertilizer inside your seeder or planter to prevent over-fertilization ES penalties.",
            },
            {
              step: "Step 4",
              title: "Base Nitrogen (Slurry / Digestate)",
              desc: "Lay down your base nitrogen layer using organic Slurry or BGA Digestate for lower input costs and cleaner scoring.",
            },
            {
              step: "Step 5",
              title: "Crop Sensor / PWM Variable Fertilizer",
              desc: "At Growth Stage 1, top up nitrogen using the Isaria Pro Active crop sensor or PWM variable-rate mineral fertilizer.",
            },
            {
              step: "Step 6",
              title: "Physical Weeder or Spot Spray",
              desc: "Control weeds with a mechanical weeder or spot-spraying (Weed Seeker) system to protect your weed-control ES score.",
            },
          ].map((item) => (
            <div
              key={item.step}
              className="rounded-2xl border p-4 space-y-1.5"
              style={{ backgroundColor: "var(--ap-surface)", borderColor: "var(--ap-border)" }}
            >
              <div className="text-[11px] font-bold uppercase tracking-wider" style={{ color: "var(--ap-gold)" }}>
                {item.step}
              </div>
              <h3 className="text-sm font-semibold">{item.title}</h3>
              <p className="text-xs leading-relaxed" style={{ color: "var(--ap-muted)" }}>
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      <GuideContext path="/dlc-expansions-guide" />
      <GuideFaq items={DLC_FAQS} />
    </div>
  );
}
