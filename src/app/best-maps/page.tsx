import Link from "next/link";
import { Compass, Layers, MapPin } from "lucide-react";
import { GuideContext } from "@/components/GuideContext";
import { GuideFaq, type FaqItem } from "@/components/GuideFaq";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata = pageMetadata("/best-maps", {
  title: "Best FS25 Maps for PC, Console (PS5/Xbox) & 4x Large Farms",
  description:
    "Compare Farming Simulator 25 base-game maps (Riverbend Springs, Zielonka, Hutan Pantai) and top Official ModHub picks for PS5/Xbox console players and 4x PC farms.",
});

const BASE_MAPS = [
  {
    name: "Riverbend Springs (North America)",
    style: "Classic US river valley with winding roads, grain elevators, and barge ferry",
    bestFor: "Balanced US machinery, medium-to-large arable fields, and forestry pockets.",
    platform: "PC, PS5, Xbox Series X|S (Base Game)",
  },
  {
    name: "Hutan Pantai (East Asia)",
    style: "Coastal Asian valleys built around terraced rice paddies and mountain towns",
    bestFor: "Paddy Rice, Long Grain Rice, Water Buffalo, and Kimchi production chains.",
    platform: "PC, PS5, Xbox Series X|S (Base Game)",
  },
  {
    name: "Zielonka (Central Europe)",
    style: "Clean, fertile European farmland with rectangular fields and tight village roads",
    bestFor: "Small-to-medium European tractors, root crops, and neat helper AI runs.",
    platform: "PC, PS5, Xbox Series X|S (Base Game)",
  },
];

const MODHUB_CATEGORIES = [
  {
    title: "Best Console-Friendly ModHub Picks (PS5 & Xbox)",
    icon: MapPin,
    accent: "var(--ap-accent)",
    points: [
      "Look for ModHub Crossplay-tagged maps with low base slot usage (under ~1,200 slots) so you have plenty of headroom for large tractors and placeable productions.",
      "Compact European and UK-style ModHub maps (such as Calmsden-style or tight dairy valleys) shine on console because shorter haul distances keep frame rates smooth and helper paths predictable.",
      "Flat build-your-own-farm ModHub maps (No Man's Land-style frontier layouts) remain top console picks for players designing custom greenhouse and BGA compounds from scratch.",
    ],
  },
  {
    title: "Best 4x & Large-Scale Maps (PC Only)",
    icon: Layers,
    accent: "var(--ap-gold)",
    points: [
      "4x maps quadruple playable area compared to standard 2km x 2km base maps—ideal for 15m+ combines, Courseplay/AutoDrive convoys, and 500kW BGA silage operations.",
      "Because 4x maps exceed console memory limits, they are PC-exclusive on ModHub and community hubs; pair them with at least 16–32 GB RAM for smooth multiplayer sessions.",
      "Before committing to a 4x save, test AI worker headland turns on two sample fields and verify that sell points accept all FS25 crops including Paddy Rice and Spinach.",
    ],
  },
];

const MAPS_FAQS: readonly FaqItem[] = [
  {
    question: "Which FS25 base map is best for beginners?",
    answer:
      "Zielonka has the flattest, most rectangular fields for easy AI worker setup, while Riverbend Springs offers the classic North American starter experience with generous yard space for placing greenhouses and sheds.",
  },
  {
    question: "Can PS5 and Xbox Series X|S players run 4x maps in FS25?",
    answer:
      "No—due to console memory and slot limits, 4x maps are PC-only. Console players can download all Crossplay-verified standard-size maps directly from the in-game Official ModHub.",
  },
  {
    question: "Which base map is best for Paddy Rice and Water Buffalo?",
    answer:
      "Hutan Pantai is purpose-built for East Asian rice paddies and features scenic terraces plus convenient access to Asian production chains, though you can build custom rice paddies on Riverbend Springs and Zielonka as well.",
  },
];

export default function BestMapsPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 space-y-10">
      <header className="space-y-2">
        <h1 className="text-2xl font-bold tracking-tight sm:text-4xl">
          Best FS25 Maps for PC, Console (PS5/Xbox) &amp; 4x Farms
        </h1>
        <p className="max-w-3xl text-sm leading-relaxed" style={{ color: "var(--ap-muted)" }}>
          Whether you prefer North American mega-fields, European dairy villages, or East Asian rice terraces, choosing the right map shapes your equipment and crop rotation. Pair your map pick with our{" "}
          <Link href="/mods-fixes" className="underline underline-offset-2" style={{ color: "var(--ap-accent)" }}>
            Essential ModHub Mods &amp; Fixes
          </Link>{" "}
          and{" "}
          <Link href="/best-crops" className="underline underline-offset-2" style={{ color: "var(--ap-accent)" }}>
            Best Crops Ranking
          </Link>.
        </p>
      </header>

      {/* Base Game Maps */}
      <section className="space-y-3" aria-labelledby="base-maps-heading">
        <h2 id="base-maps-heading" className="text-lg font-semibold flex items-center gap-2">
          <Compass className="h-5 w-5" style={{ color: "var(--ap-accent)" }} />
          Base-Game FS25 Maps Compared
        </h2>
        <div className="grid gap-4 md:grid-cols-3">
          {BASE_MAPS.map((m) => (
            <div
              key={m.name}
              className="rounded-2xl border p-5 space-y-2"
              style={{ backgroundColor: "var(--ap-surface)", borderColor: "var(--ap-border)" }}
            >
              <h3 className="text-sm font-bold">{m.name}</h3>
              <p className="text-xs leading-relaxed" style={{ color: "var(--ap-muted)" }}>
                {m.style}
              </p>
              <p className="text-xs leading-relaxed">
                <strong style={{ color: "var(--ap-accent)" }}>Best for:</strong> {m.bestFor}
              </p>
              <p className="text-[11px]" style={{ color: "var(--ap-gold)" }}>
                {m.platform}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 2026 Official & Expansion Maps */}
      <section className="space-y-3" aria-labelledby="expansion-maps-heading">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 id="expansion-maps-heading" className="text-lg font-semibold flex items-center gap-2">
            <MapPin className="h-5 w-5" style={{ color: "var(--ap-gold)" }} />
            Notable Free Update &amp; Expansion Maps (2026)
          </h2>
          <Link
            href="/dlc-expansions-guide"
            className="text-xs font-semibold underline underline-offset-2"
            style={{ color: "var(--ap-accent)" }}
          >
            Full 2026 DLC &amp; Updates Guide
          </Link>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          <div
            className="rounded-2xl border p-5 space-y-2"
            style={{ backgroundColor: "var(--ap-surface)", borderColor: "var(--ap-border)" }}
          >
            <h3 className="text-sm font-bold">Swiss Future Farm (Free Official Map — Dec 9, 2026)</h3>
            <p className="text-xs leading-relaxed" style={{ color: "var(--ap-muted)" }}>
              Reworked from FS22 and modeled after the real-world farm in Tänikon, Switzerland: features <strong>33 purchasable fields (~3.04 ha average)</strong>, 2 forest plots, revamped village architecture, full FS25 crop &amp; contract support, and improved AI pathing—ideal for Precision Farming soil management.
            </p>
            <p className="text-xs leading-relaxed">
              <strong style={{ color: "var(--ap-accent)" }}>Best for:</strong> Medium European tractors, Mercedes-Benz Unimog logistics, and Precision Farming rotations.
            </p>
            <p className="text-[11px]" style={{ color: "var(--ap-gold)" }}>
              Free Official ModHub Release ·{" "}
              <a
                href="https://store.steampowered.com/news/app/2300320/view/714546370169536609"
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-2"
              >
                Steam Announcement
              </a>
            </p>
          </div>
          <div
            className="rounded-2xl border p-5 space-y-2"
            style={{ backgroundColor: "var(--ap-surface)", borderColor: "var(--ap-border)" }}
          >
            <h3 className="text-sm font-bold">Kinlaig (Highlands Fishing Expansion)</h3>
            <p className="text-xs leading-relaxed" style={{ color: "var(--ap-muted)" }}>
              Scenic Scottish Highlands terrain built around coastal waters, rolling fields, Onions production, and dedicated fish farming chains.
            </p>
            <p className="text-xs leading-relaxed">
              <strong style={{ color: "var(--ap-accent)" }}>Best for:</strong> Mixed arable-and-aquaculture farms, Onions, Sheep/livestock, and versatile mid-size seeders.
            </p>
            <p className="text-[11px]" style={{ color: "var(--ap-gold)" }}>
              Highlands Fishing Expansion · See{" "}
              <Link href="/dlc-expansions-guide" className="underline underline-offset-2">
                DLC &amp; 2026 Updates Guide
              </Link>
            </p>
          </div>
        </div>
      </section>

      {/* Console vs 4x PC */}
      <section className="grid gap-4 md:grid-cols-2" aria-label="ModHub map guidance">
        {MODHUB_CATEGORIES.map((cat) => {
          const Icon = cat.icon;
          return (
            <div
              key={cat.title}
              className="rounded-2xl border p-5 space-y-3"
              style={{ backgroundColor: "var(--ap-surface)", borderColor: "var(--ap-border)" }}
            >
              <h2 className="text-base font-semibold flex items-center gap-2">
                <Icon className="h-4 w-4" style={{ color: cat.accent }} />
                {cat.title}
              </h2>
              <ul className="list-disc pl-5 space-y-2 text-xs leading-relaxed" style={{ color: "var(--ap-muted)" }}>
                {cat.points.map((pt) => (
                  <li key={pt}>{pt}</li>
                ))}
              </ul>
            </div>
          );
        })}
      </section>

      {/* Console Favorites Comparison Table (Community Reports) */}
      <section className="space-y-3" aria-labelledby="console-picks-heading">
        <h2 id="console-picks-heading" className="text-lg font-semibold flex items-center gap-2">
          <MapPin className="h-5 w-5" style={{ color: "var(--ap-accent)" }} />
          Top Community Console Maps Compared (PS5 &amp; Xbox Series X|S)
        </h2>
        <p className="text-xs leading-relaxed" style={{ color: "var(--ap-muted)" }}>
          Popular long-term career maps frequently recommended by r/farmingsimulator console players on Official ModHub. Availability and slot usage can vary with ModHub updates.
        </p>
        <div
          className="overflow-x-auto rounded-2xl border"
          style={{ backgroundColor: "var(--ap-surface)", borderColor: "var(--ap-border)" }}
        >
          <table className="w-full min-w-[540px] border-collapse text-left text-xs">
            <thead>
              <tr style={{ borderBottom: "1px solid var(--ap-border)", color: "var(--ap-muted)" }}>
                <th className="px-4 py-2.5 font-semibold">Map Name</th>
                <th className="px-4 py-2.5 font-semibold">Style / Region</th>
                <th className="px-4 py-2.5 font-semibold">Best Playstyle &amp; Highlight</th>
              </tr>
            </thead>
            <tbody>
              {[
                { name: "Alma, Missouri", style: "American · Open Fields", note: "Long-time console favorite for large-scale grain, cattle, and dairy builds with generous yard room." },
                { name: "Iowa Plains View", style: "American · Large Scale", note: "Clean open American fields suited to big combines, wide planters, and smooth helper runs." },
                { name: "Judith Plains Montana", style: "American · Rolling 4x-Feel", note: "Praised for smooth performance and undulating Montana terrain (check current console listing on ModHub)." },
                { name: "Pallegney (MA7Studio)", style: "European · High Detail", note: "Immersive French countryside with varied hills, realistic farmyards, and medium dairy operations." },
                { name: "Pichonniere Valley (Blacksheep)", style: "European · Scenic Valley", note: "Detailed rolling European layout for mid-sized tractors and cozy dairy/mixed farms." },
                { name: "Golden Opportunities", style: "Frontier · Survival", note: "Build-from-scratch progression challenge featuring bridge-building milestones and mining economy." },
              ].map((row) => (
                <tr key={row.name} style={{ borderBottom: "1px solid var(--ap-border)" }}>
                  <td className="px-4 py-2.5 font-semibold">{row.name}</td>
                  <td className="px-4 py-2.5" style={{ color: "var(--ap-gold)" }}>{row.style}</td>
                  <td className="px-4 py-2.5" style={{ color: "var(--ap-muted)" }}>{row.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <GuideContext path="/best-maps" />
      <GuideFaq items={MAPS_FAQS} />
    </div>
  );
}
