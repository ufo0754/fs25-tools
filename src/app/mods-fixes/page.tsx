import Link from "next/link";
import { Cpu, ShieldCheck, Wrench } from "lucide-react";
import { GuideContext } from "@/components/GuideContext";
import { GuideFaq, type FaqItem } from "@/components/GuideFaq";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata = pageMetadata("/mods-fixes", {
  title: "Essential FS25 ModHub Mods, Precision Farming & PC/Console Fixes",
  description:
    "Best Official ModHub quality-of-life mods for Farming Simulator 25, Precision Farming soil tips, and PC/Console stutter, shader cache, and multiplayer troubleshooting.",
});

const MOD_PICKS = [
  {
    category: "Pallet & Bale Autoload",
    platforms: "PC & Console (Crossplay bale/pallet trailers on ModHub)",
    why: "Cuts Greenhouse Lettuce, Egg, and Wool pallet-handling time by 80%—especially valuable if you run multiple greenhouses or Kimchi chains.",
  },
  {
    category: "GPS / Steering Assist & Headland Helpers",
    platforms: "Built-in FS25 GPS + PC Courseplay / AutoDrive",
    why: "FS25 includes native GPS steering assist out of the box; PC players running 4x maps can layer Courseplay and AutoDrive for multi-tractor grain carting.",
  },
  {
    category: "High-Capacity Silos, Fermenters & Multi-Fruit Trailers",
    platforms: "PC & Console (Official ModHub)",
    why: "Prevents harvest bottlenecks on high-volume crops like Grass Silage, Sugar Beet, and Potatoes without cluttering your yard.",
  },
  {
    category: "Precision Farming Workflow",
    platforms: "PC & Console (Official ModHub Free DLC)",
    why: "Replaces flat fertilizer passes with soil-type sampling, pH liming, and nitrogen sensors—lowering chemical costs while rewarding accurate fieldwork with environmental score bonuses.",
  },
];

const FIXES = [
  {
    issue: "Stuttering on First Launch or After GPU Driver Update (PC)",
    fix: "FS25 compiles shaders on the fly during your first 5–10 minutes on a new map. Drive around the map once or let the camera pan; if severe stutters persist after a driver update, clear the Documents/My Games/FarmingSimulator2025/shader_cache folder so it rebuilds cleanly.",
  },
  {
    issue: "Mod Conflict or Infinite Loading Screen (95% / 99% Stuck)",
    fix: "Inspect Documents/My Games/FarmingSimulator2025/log.txt on PC and search for 'Error:' or 'Lua call stack'. Disable the newest script mod first—especially older unpatched production or autoload scripts.",
  },
  {
    issue: "Console Slot Limit Reached (PS5 / Xbox Series X|S)",
    fix: "Sell duplicate tractors of different models and standardize on 1–2 tractor families (identical models reuse shared geometry slots at a fraction of the cost).",
  },
];

const MODS_FAQS: readonly FaqItem[] = [
  {
    question: "Where should I download safe Farming Simulator 25 mods?",
    answer:
      "Always prioritize the in-game Official ModHub (farming-simulator.com/mods.php). Every Official ModHub release is tested by GIANTS Software for script stability and Crossplay compatibility.",
  },
  {
    question: "Does Precision Farming increase profit per hectare?",
    answer:
      "Yes—while Precision Farming adds soil-sampling upfront cost, variable-rate nitrogen and spot-spraying slash fertilizer and herbicide bills, and a high Environmental Score adds a bonus to crop sell prices.",
  },
  {
    question: "Why does FS25 stutter for a few minutes on a brand-new map?",
    answer:
      "DirectX shader compilation happens the first time new textures, foliage, and lighting enter view. Once cached in your shader_cache folder, frame times stabilize automatically.",
  },
];

export default function ModsFixesPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 space-y-10">
      <header className="space-y-2">
        <h1 className="text-2xl font-bold tracking-tight sm:text-4xl">
          Essential FS25 ModHub Mods, Precision Farming &amp; Fixes
        </h1>
        <p className="max-w-3xl text-sm leading-relaxed" style={{ color: "var(--ap-muted)" }}>
          Curated Official ModHub categories that save real hours on every savegame, plus clean PC and console fixes. Looking for a new map to pair with these mods? Check our{" "}
          <Link href="/best-maps" className="underline underline-offset-2" style={{ color: "var(--ap-accent)" }}>
            Best FS25 Maps Guide
          </Link>{" "}
          or test your greenhouse payout in the{" "}
          <Link href="/greenhouse-kimchi" className="underline underline-offset-2" style={{ color: "var(--ap-accent)" }}>
            Greenhouse vs Kimchi ROI Tool
          </Link>.
        </p>
      </header>

      {/* Mod Categories */}
      <section className="space-y-3" aria-labelledby="mod-picks-heading">
        <h2 id="mod-picks-heading" className="text-lg font-semibold flex items-center gap-2">
          <ShieldCheck className="h-5 w-5" style={{ color: "var(--ap-accent)" }} />
          Top Quality-of-Life ModHub Categories
        </h2>
        <div className="grid gap-4 md:grid-cols-2">
          {MOD_PICKS.map((m) => (
            <div
              key={m.category}
              className="rounded-2xl border p-5 space-y-2"
              style={{ backgroundColor: "var(--ap-surface)", borderColor: "var(--ap-border)" }}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-sm font-bold flex items-center gap-1.5">
                  <Wrench className="h-3.5 w-3.5" style={{ color: "var(--ap-gold)" }} />
                  {m.category}
                </h3>
                <span className="text-[11px] font-medium" style={{ color: "var(--ap-accent)" }}>
                  {m.platforms}
                </span>
              </div>
              <p className="text-xs leading-relaxed" style={{ color: "var(--ap-muted)" }}>
                {m.why}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Troubleshooting */}
      <section className="space-y-3" aria-labelledby="fixes-heading">
        <h2 id="fixes-heading" className="text-lg font-semibold flex items-center gap-2">
          <Cpu className="h-5 w-5" style={{ color: "var(--ap-gold)" }} />
          PC &amp; Console Troubleshooting Checklist
        </h2>
        <div className="space-y-3">
          {FIXES.map((item) => (
            <div
              key={item.issue}
              className="rounded-2xl border p-4 space-y-1.5"
              style={{ backgroundColor: "var(--ap-surface)", borderColor: "var(--ap-border)" }}
            >
              <h3 className="text-sm font-bold">{item.issue}</h3>
              <p className="text-xs leading-relaxed" style={{ color: "var(--ap-muted)" }}>
                {item.fix}
              </p>
            </div>
          ))}
        </div>
      </section>

      <GuideContext path="/mods-fixes" />
      <GuideFaq items={MODS_FAQS} />
    </div>
  );
}
