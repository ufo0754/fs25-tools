"use client";

import { useState } from "react";
import { AlertTriangle, Factory, Flame, Sprout } from "lucide-react";
import { DIFFICULTY_MULTIPLIER, type EconomyDifficulty } from "@/lib/fs25-data";

export function GreenhouseComparator() {
  const [greenhouseCount, setGreenhouseCount] = useState<number>(2);
  const [difficulty, setDifficulty] = useState<EconomyDifficulty>("normal");
  const [sellMode, setSellMode] = useState<"manual" | "auto">("manual");
  const [bgaTier, setBgaTier] = useState<"250kw" | "500kw">("250kw");

  const diffMult = DIFFICULTY_MULTIPLIER[difficulty].mult;
  const sellFactor = sellMode === "manual" ? 1.0 : 0.6; // ~40% auto-sell fee

  // 1. Large Greenhouse (Lettuce only): $36k each, ~$142.5k/yr Normal midpoint gross (manual)
  const ghUpfront = greenhouseCount * 36000;
  const ghAnnual = Math.round(greenhouseCount * 142500 * diffMult * sellFactor);
  const ghBreakEvenMonths = ghAnnual > 0 ? Math.max(1, Math.round((ghUpfront / ghAnnual) * 12)) : 0;

  // 2. Preserved Food Factory (Kimchi = Napa Cabbage + Garlic + Spring Onion + Chili Pepper)
  // Upfront ~$250k-$440k (midpoint $345k), ~$220k/yr Normal midpoint gross
  const kimchiUpfront = 345000;
  const kimchiAnnual = Math.round(220000 * diffMult * sellFactor);
  const kimchiBreakEvenMonths = kimchiAnnual > 0 ? Math.round((kimchiUpfront / kimchiAnnual) * 12) : 0;

  // 3. Silage BGA (250kW vs 500kW): $435k -> ~$175k/yr; $1.5M -> ~$300k/yr (direct power payout, no pallet auto-sell fee)
  const bgaUpfront = bgaTier === "250kw" ? 435000 : 1500000;
  const bgaBaseAnnual = bgaTier === "250kw" ? 175000 : 300000;
  const bgaAnnual = Math.round(bgaBaseAnnual * diffMult);
  const bgaBreakEvenMonths = bgaAnnual > 0 ? Math.round((bgaUpfront / bgaAnnual) * 12) : 0;
  const digestateBonus = bgaTier === "250kw" ? "$12,000+" : "$25,000+";

  return (
    <div className="space-y-6">
      {/* Controls */}
      <div
        className="rounded-2xl border p-4 sm:p-6 space-y-5"
        style={{ backgroundColor: "var(--ap-surface)", borderColor: "var(--ap-border)" }}
      >
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {/* Greenhouse Count */}
          <div className="space-y-1.5">
            <label htmlFor="gh-count" className="block text-xs font-medium" style={{ color: "var(--ap-muted)" }}>
              Large Greenhouses: <strong style={{ color: "var(--ap-text)" }}>{greenhouseCount}</strong>
            </label>
            <input
              id="gh-count"
              type="range"
              min={1}
              max={10}
              value={greenhouseCount}
              onChange={(e) => setGreenhouseCount(Number(e.target.value))}
              className="w-full accent-[#22c55e]"
            />
            <div className="flex justify-between text-[10px]" style={{ color: "var(--ap-muted)" }}>
              <span>1 ($36k)</span>
              <span>5 ($180k)</span>
              <span>10 ($360k)</span>
            </div>
          </div>

          {/* Economy Difficulty */}
          <div className="space-y-1.5">
            <span className="block text-xs font-medium" style={{ color: "var(--ap-muted)" }}>
              Economy Difficulty
            </span>
            <div className="flex flex-wrap gap-1.5">
              {(["easy", "normal", "hard"] as const).map((d) => (
                <button
                  key={d}
                  type="button"
                  onClick={() => setDifficulty(d)}
                  className="rounded-lg border px-2.5 py-1.5 text-xs font-medium transition"
                  style={{
                    backgroundColor:
                      difficulty === d ? "var(--ap-accent-strong)" : "var(--ap-recessed)",
                    borderColor: difficulty === d ? "var(--ap-accent)" : "var(--ap-border)",
                    color: difficulty === d ? "#ffffff" : "var(--ap-text)",
                  }}
                >
                  {d.charAt(0).toUpperCase() + d.slice(1)}
                </button>
              ))}
            </div>
          </div>

          {/* Selling Mode */}
          <div className="space-y-1.5">
            <span className="block text-xs font-medium" style={{ color: "var(--ap-muted)" }}>
              Pallet Delivery Mode
            </span>
            <div className="flex flex-wrap gap-1.5">
              <button
                type="button"
                onClick={() => setSellMode("manual")}
                className="rounded-lg border px-2.5 py-1.5 text-xs font-medium transition"
                style={{
                  backgroundColor:
                    sellMode === "manual" ? "var(--ap-gold-strong)" : "var(--ap-recessed)",
                  borderColor: sellMode === "manual" ? "var(--ap-gold)" : "var(--ap-border)",
                  color: sellMode === "manual" ? "#ffffff" : "var(--ap-text)",
                }}
              >
                Manual Sell (100%)
              </button>
              <button
                type="button"
                onClick={() => setSellMode("auto")}
                className="rounded-lg border px-2.5 py-1.5 text-xs font-medium transition"
                style={{
                  backgroundColor:
                    sellMode === "auto" ? "var(--ap-gold-strong)" : "var(--ap-recessed)",
                  borderColor: sellMode === "auto" ? "var(--ap-gold)" : "var(--ap-border)",
                  color: sellMode === "auto" ? "#ffffff" : "var(--ap-text)",
                }}
              >
                Auto-Sell (-40% fee)
              </button>
            </div>
          </div>

          {/* BGA Tier */}
          <div className="space-y-1.5">
            <span className="block text-xs font-medium" style={{ color: "var(--ap-muted)" }}>
              BGA Plant Tier
            </span>
            <div className="flex flex-wrap gap-1.5">
              {(["250kw", "500kw"] as const).map((tier) => (
                <button
                  key={tier}
                  type="button"
                  onClick={() => setBgaTier(tier)}
                  className="rounded-lg border px-2.5 py-1.5 text-xs font-medium transition"
                  style={{
                    backgroundColor:
                      bgaTier === tier ? "var(--ap-accent-strong)" : "var(--ap-recessed)",
                    borderColor: bgaTier === tier ? "var(--ap-accent)" : "var(--ap-border)",
                    color: bgaTier === tier ? "#ffffff" : "var(--ap-text)",
                  }}
                >
                  {tier.toUpperCase()}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Divided-Production Penalty Warning */}
        <div
          className="flex items-start gap-2.5 rounded-xl border p-3 text-xs"
          style={{
            backgroundColor: "rgba(245, 158, 11, 0.08)",
            borderColor: "var(--ap-gold)",
            color: "var(--ap-text)",
          }}
        >
          <AlertTriangle className="h-4 w-4 shrink-0 mt-0.5" style={{ color: "var(--ap-gold)" }} />
          <p>
            <strong>Divided-Production Trap:</strong> Never activate multiple crops inside the same greenhouse. FS25 splits production speed across all active recipes—always dedicate each Large Greenhouse to a single crop (e.g., 100% Lettuce, or 1 dedicated greenhouse per Kimchi ingredient).
          </p>
        </div>
      </div>

      {/* 3-Card Comparison */}
      <div className="grid gap-4 lg:grid-cols-3">
        {/* Card 1: Large Greenhouses */}
        <div
          className="rounded-2xl border p-5 space-y-3"
          style={{ backgroundColor: "var(--ap-surface)", borderColor: "var(--ap-accent)" }}
        >
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide" style={{ color: "var(--ap-accent)" }}>
              <Sprout className="h-4 w-4" /> Best Early ROI
            </span>
            <span className="text-xs font-medium" style={{ color: "var(--ap-muted)" }}>
              Very Low Labor
            </span>
          </div>
          <h3 className="text-base font-bold">
            {greenhouseCount}x Large Greenhouse (Lettuce)
          </h3>
          <dl className="space-y-2 text-xs">
            <div className="flex justify-between">
              <dt style={{ color: "var(--ap-muted)" }}>Upfront Capital</dt>
              <dd className="font-semibold">${ghUpfront.toLocaleString()}</dd>
            </div>
            <div className="flex justify-between">
              <dt style={{ color: "var(--ap-muted)" }}>Est. Annual Gross</dt>
              <dd className="font-bold text-sm" style={{ color: "var(--ap-accent)" }}>
                ${ghAnnual.toLocaleString()} / yr
              </dd>
            </div>
            <div className="flex justify-between">
              <dt style={{ color: "var(--ap-muted)" }}>Est. Break-Even</dt>
              <dd className="font-semibold" style={{ color: "var(--ap-gold)" }}>
                ~{ghBreakEvenMonths} months
              </dd>
            </div>
          </dl>
          <p className="text-xs leading-relaxed pt-1" style={{ color: "var(--ap-muted)" }}>
            Requires only free water (lake/river or water tank). Even with the ~40% auto-sell fee enabled, Lettuce greenhouses pay for themselves faster than any other passive building in FS25.
          </p>
        </div>

        {/* Card 2: Kimchi Factory */}
        <div
          className="rounded-2xl border p-5 space-y-3"
          style={{ backgroundColor: "var(--ap-surface)", borderColor: "var(--ap-border)" }}
        >
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide" style={{ color: "var(--ap-gold)" }}>
              <Factory className="h-4 w-4" /> Production Chain
            </span>
            <span className="text-xs font-medium" style={{ color: "var(--ap-muted)" }}>
              High Labor
            </span>
          </div>
          <h3 className="text-base font-bold">
            Preserved Food Factory (Kimchi)
          </h3>
          <dl className="space-y-2 text-xs">
            <div className="flex justify-between">
              <dt style={{ color: "var(--ap-muted)" }}>Est. Chain Upfront</dt>
              <dd className="font-semibold">${kimchiUpfront.toLocaleString()} ($250k–$440k)</dd>
            </div>
            <div className="flex justify-between">
              <dt style={{ color: "var(--ap-muted)" }}>Est. Annual Gross</dt>
              <dd className="font-bold text-sm" style={{ color: "var(--ap-gold)" }}>
                ${kimchiAnnual.toLocaleString()} / yr
              </dd>
            </div>
            <div className="flex justify-between">
              <dt style={{ color: "var(--ap-muted)" }}>Est. Break-Even</dt>
              <dd className="font-semibold">~{kimchiBreakEvenMonths} months</dd>
            </div>
          </dl>
          <p className="text-xs leading-relaxed pt-1" style={{ color: "var(--ap-muted)" }}>
            Combines Napa Cabbage + Garlic + Spring Onion + Chili Pepper. Fun roleplay chain, but demands multi-greenhouse ratio balancing and heavy forklift/autoload pallet work.
          </p>
        </div>

        {/* Card 3: Silage BGA */}
        <div
          className="rounded-2xl border p-5 space-y-3"
          style={{ backgroundColor: "var(--ap-surface)", borderColor: "var(--ap-border)" }}
        >
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide" style={{ color: "#38bdf8" }}>
              <Flame className="h-4 w-4" /> Late-Game Scale
            </span>
            <span className="text-xs font-medium" style={{ color: "var(--ap-muted)" }}>
              Medium Labor
            </span>
          </div>
          <h3 className="text-base font-bold">
            Silage BGA ({bgaTier.toUpperCase()})
          </h3>
          <dl className="space-y-2 text-xs">
            <div className="flex justify-between">
              <dt style={{ color: "var(--ap-muted)" }}>Plant Upfront</dt>
              <dd className="font-semibold">${bgaUpfront.toLocaleString()}</dd>
            </div>
            <div className="flex justify-between">
              <dt style={{ color: "var(--ap-muted)" }}>Est. Annual Payout</dt>
              <dd className="font-bold text-sm" style={{ color: "#38bdf8" }}>
                ${bgaAnnual.toLocaleString()} / yr
              </dd>
            </div>
            <div className="flex justify-between">
              <dt style={{ color: "var(--ap-muted)" }}>Est. Break-Even</dt>
              <dd className="font-semibold">~{bgaBreakEvenMonths} months</dd>
            </div>
            <div className="flex justify-between">
              <dt style={{ color: "var(--ap-muted)" }}>Free Digestate Value</dt>
              <dd className="font-semibold" style={{ color: "var(--ap-accent)" }}>
                ~{digestateBonus}/yr saved
              </dd>
            </div>
          </dl>
          <p className="text-xs leading-relaxed pt-1" style={{ color: "var(--ap-muted)" }}>
            BGA electricity payouts incur zero pallet auto-sell fee and scale with your Silage volume, while free Digestate eliminates most fertilizer purchases on large farms.
          </p>
        </div>
      </div>
    </div>
  );
}
