"use client";

import { useMemo, useState } from "react";
import { Calculator, Calendar, Check, Leaf, TrendingUp } from "lucide-react";
import {
  DIFFICULTY_MULTIPLIER,
  FS25_CROPS,
  MONTHS,
  formatMonths,
  type EconomyDifficulty,
  type MonthIndex,
} from "@/lib/fs25-data";

const HA_PER_ACRE = 0.404686;

const CATEGORIES = [
  "All",
  "Oilseed & Legume",
  "Cereal Grain",
  "Cash & Fiber",
  "Rice",
  "Forage & Forestry",
  "Root Crop",
] as const;

type SortMode = "net" | "perHa" | "price" | "labor";

const LABOR_RANK = { Low: 1, Medium: 2, High: 3, "Very High": 4 } as const;

export function CropProfitCalculator() {
  const [areaInput, setAreaInput] = useState<string>("5");
  const [unit, setUnit] = useState<"ha" | "ac">("ha");
  const [difficulty, setDifficulty] = useState<EconomyDifficulty>("normal");
  const [fertilizer, setFertilizer] = useState(true); // +45%
  const [lime, setLime] = useState(true); // +15%
  const [weedPlow, setWeedPlow] = useState(true); // +35%
  const [mulchRoll, setMulchRoll] = useState(true); // +5%
  const [category, setCategory] = useState<(typeof CATEGORIES)[number]>("All");
  const [sortBy, setSortBy] = useState<SortMode>("net");
  const [activeMonth, setActiveMonth] = useState<MonthIndex>(0);

  const areaNum = Math.max(0.1, Number.parseFloat(areaInput) || 1);
  const hectares = unit === "ha" ? areaNum : areaNum * HA_PER_ACRE;

  const bonusPct =
    (fertilizer ? 45 : 0) +
    (lime ? 15 : 0) +
    (weedPlow ? 35 : 0) +
    (mulchRoll ? 5 : 0);
  const yieldMultiplier = 1 + bonusPct / 100;
  const diffMult = DIFFICULTY_MULTIPLIER[difficulty].mult;

  const rows = useMemo(() => {
    const filtered =
      category === "All"
        ? FS25_CROPS
        : FS25_CROPS.filter((c) => c.category === category);

    const computed = filtered.map((crop) => {
      const yieldPerHaPerYear = crop.baseYieldLPerHa * yieldMultiplier * crop.harvestsPerYear;
      const totalLiters = yieldPerHaPerYear * hectares;
      const peakPricePer1kL = Math.round(crop.normalPeakPricePer1kL * diffMult);
      const grossPerHa = (yieldPerHaPerYear / 1000) * peakPricePer1kL;
      const netPerHa = Math.max(0, grossPerHa - crop.seedCostPerHa);
      const totalNet = netPerHa * hectares;

      return {
        crop,
        totalLiters: Math.round(totalLiters),
        peakPricePer1kL,
        grossPerHa: Math.round(grossPerHa),
        netPerHa: Math.round(netPerHa),
        totalNet: Math.round(totalNet),
      };
    });

    return computed.sort((a, b) => {
      if (sortBy === "perHa") return b.netPerHa - a.netPerHa;
      if (sortBy === "price") return b.peakPricePer1kL - a.peakPricePer1kL;
      if (sortBy === "labor") {
        const diff = LABOR_RANK[a.crop.labor] - LABOR_RANK[b.crop.labor];
        return diff !== 0 ? diff : b.netPerHa - a.netPerHa;
      }
      return b.totalNet - a.totalNet;
    });
  }, [category, diffMult, hectares, sortBy, yieldMultiplier]);

  const topCrop = rows[0];
  const monthSellCrops = useMemo(
    () => FS25_CROPS.filter((c) => c.bestSellMonths.includes(activeMonth)),
    [activeMonth]
  );

  return (
    <div className="space-y-6">
      {/* Control Panel */}
      <div
        className="rounded-2xl border p-4 sm:p-6 space-y-5"
        style={{ backgroundColor: "var(--ap-surface)", borderColor: "var(--ap-border)" }}
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Calculator className="h-5 w-5" style={{ color: "var(--ap-accent)" }} />
            <h2 className="text-base font-semibold sm:text-lg">
              Crop Profit &amp; Yield Calculator
            </h2>
          </div>
          <span
            className="rounded-full border px-2.5 py-0.5 text-xs font-medium"
            style={{
              backgroundColor: "var(--ap-recessed)",
              borderColor: "var(--ap-border)",
              color: "var(--ap-gold)",
            }}
          >
            Yield Bonus: +{bonusPct}% ({yieldMultiplier.toFixed(2)}x)
          </span>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {/* Field Size */}
          <div className="space-y-1.5">
            <label htmlFor="field-size" className="block text-xs font-medium" style={{ color: "var(--ap-muted)" }}>
              Field Size ({hectares.toFixed(2)} ha)
            </label>
            <div className="flex flex-wrap items-center gap-2">
              <input
                id="field-size"
                type="number"
                min="0.1"
                step="0.5"
                value={areaInput}
                onChange={(e) => setAreaInput(e.target.value)}
                className="w-24 rounded-lg border px-3 py-2 text-sm font-semibold focus:outline-none"
                style={{
                  backgroundColor: "var(--ap-recessed)",
                  borderColor: "var(--ap-border)",
                  color: "var(--ap-text)",
                }}
              />
              <div
                className="inline-flex rounded-lg p-1"
                style={{ backgroundColor: "var(--ap-seg-bg)" }}
              >
                {(["ha", "ac"] as const).map((u) => (
                  <button
                    key={u}
                    type="button"
                    onClick={() => setUnit(u)}
                    className="rounded-md px-2.5 py-1 text-xs font-medium transition"
                    style={{
                      backgroundColor: unit === u ? "var(--ap-seg-active)" : "transparent",
                      color: unit === u ? "var(--ap-seg-active-text)" : "var(--ap-muted)",
                    }}
                  >
                    {u === "ha" ? "Hectares" : "Acres"}
                  </button>
                ))}
              </div>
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
                    borderColor:
                      difficulty === d ? "var(--ap-accent)" : "var(--ap-border)",
                    color: difficulty === d ? "#ffffff" : "var(--ap-text)",
                  }}
                >
                  {DIFFICULTY_MULTIPLIER[d].label}
                </button>
              ))}
            </div>
          </div>

          {/* Sort Mode */}
          <div className="space-y-1.5">
            <label htmlFor="sort-mode" className="block text-xs font-medium" style={{ color: "var(--ap-muted)" }}>
              Rank By
            </label>
            <select
              id="sort-mode"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortMode)}
              className="w-full rounded-lg border px-3 py-2 text-xs font-medium focus:outline-none"
              style={{
                backgroundColor: "var(--ap-recessed)",
                borderColor: "var(--ap-border)",
                color: "var(--ap-text)",
              }}
            >
              <option value="net">Highest Annual Field Profit</option>
              <option value="perHa">Profit per Hectare</option>
              <option value="labor">Lowest Labor First</option>
              <option value="price">Highest Peak Price / 1,000L</option>
            </select>
          </div>
        </div>

        {/* Yield Bonus Checkboxes */}
        <div className="space-y-2">
          <span className="block text-xs font-medium" style={{ color: "var(--ap-muted)" }}>
            Field Preparation Yield Bonuses
          </span>
          <div className="flex flex-wrap gap-2">
            {[
              { label: "2-Stage Fertilizer (+45%)", active: fertilizer, toggle: () => setFertilizer((v) => !v) },
              { label: "Lime (+15%)", active: lime, toggle: () => setLime((v) => !v) },
              { label: "Plowed & Weed-Free (+35%)", active: weedPlow, toggle: () => setWeedPlow((v) => !v) },
              { label: "Mulched & Rolled (+5%)", active: mulchRoll, toggle: () => setMulchRoll((v) => !v) },
            ].map((b) => (
              <button
                key={b.label}
                type="button"
                onClick={b.toggle}
                aria-pressed={b.active}
                className="inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition"
                style={{
                  backgroundColor: b.active ? "rgba(34, 197, 94, 0.14)" : "var(--ap-recessed)",
                  borderColor: b.active ? "var(--ap-accent)" : "var(--ap-border)",
                  color: b.active ? "var(--ap-text)" : "var(--ap-muted)",
                }}
              >
                <Check className="h-3.5 w-3.5" style={{ opacity: b.active ? 1 : 0.25, color: "var(--ap-accent)" }} />
                <span>{b.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap gap-1.5 pt-1">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className="rounded-full border px-3 py-1 text-xs font-medium transition"
              style={{
                backgroundColor: category === cat ? "var(--ap-gold-strong)" : "transparent",
                borderColor: category === cat ? "var(--ap-gold)" : "var(--ap-border)",
                color: category === cat ? "#ffffff" : "var(--ap-muted)",
              }}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Top Result Highlight */}
      {topCrop && (
        <div
          className="rounded-2xl border p-4 sm:p-5 flex flex-wrap items-center justify-between gap-4"
          style={{
            backgroundColor: "var(--ap-surface)",
            borderColor: "var(--ap-accent)",
          }}
        >
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide" style={{ color: "var(--ap-accent)" }}>
              <TrendingUp className="h-4 w-4" />
              <span>Top Match for {areaNum} {unit} ({DIFFICULTY_MULTIPLIER[difficulty].label})</span>
            </div>
            <p className="text-lg font-bold">
              {topCrop.crop.name} — Est. ${topCrop.totalNet.toLocaleString()} / yr net
            </p>
            <p className="text-xs" style={{ color: "var(--ap-muted)" }}>
              ~{topCrop.totalLiters.toLocaleString()} L total · Peak sell: {formatMonths(topCrop.crop.bestSellMonths)} · Labor: {topCrop.crop.labor}
            </p>
          </div>
          <div className="text-right">
            <div className="text-xs" style={{ color: "var(--ap-muted)" }}>Est. Net / Hectare</div>
            <div className="text-2xl font-bold" style={{ color: "var(--ap-gold)" }}>
              ${topCrop.netPerHa.toLocaleString()}
            </div>
          </div>
        </div>
      )}

      {/* Interactive Results Grid */}
      <div className="grid gap-3 sm:grid-cols-2">
        {rows.map(({ crop, totalLiters, peakPricePer1kL, netPerHa, totalNet }) => (
          <div
            key={crop.id}
            className="rounded-xl border p-4 space-y-2.5"
            style={{ backgroundColor: "var(--ap-surface)", borderColor: "var(--ap-border)" }}
          >
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div>
                <h3 className="text-sm font-bold flex items-center gap-1.5">
                  <Leaf className="h-3.5 w-3.5" style={{ color: "var(--ap-accent)" }} />
                  {crop.name}
                </h3>
                <p className="text-[11px]" style={{ color: "var(--ap-muted)" }}>
                  {crop.category} · {crop.growthLabel} · {crop.equipmentTier} gear
                </p>
              </div>
              <div className="text-right">
                <div className="text-base font-bold" style={{ color: "var(--ap-accent)" }}>
                  ${totalNet.toLocaleString()}
                </div>
                <div className="text-[11px]" style={{ color: "var(--ap-muted)" }}>
                  ${netPerHa.toLocaleString()}/ha
                </div>
              </div>
            </div>

            <div
              className="grid grid-cols-3 gap-2 rounded-lg p-2.5 text-xs"
              style={{ backgroundColor: "var(--ap-recessed)" }}
            >
              <div>
                <div className="text-[10px]" style={{ color: "var(--ap-muted)" }}>Total Yield</div>
                <div className="font-semibold">{totalLiters.toLocaleString()} L</div>
              </div>
              <div>
                <div className="text-[10px]" style={{ color: "var(--ap-muted)" }}>Peak / 1kL</div>
                <div className="font-semibold">${peakPricePer1kL.toLocaleString()}</div>
              </div>
              <div>
                <div className="text-[10px]" style={{ color: "var(--ap-muted)" }}>Best Sell</div>
                <div className="font-semibold" style={{ color: "var(--ap-gold)" }}>
                  {formatMonths(crop.bestSellMonths)}
                </div>
              </div>
            </div>

            <p className="text-xs leading-relaxed" style={{ color: "var(--ap-muted)" }}>
              {crop.notes}
            </p>
          </div>
        ))}
      </div>

      {/* Quick 12-Month Best Sell Strip */}
      <div
        className="rounded-2xl border p-4 sm:p-6 space-y-4"
        style={{ backgroundColor: "var(--ap-surface)", borderColor: "var(--ap-border)" }}
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Calendar className="h-5 w-5" style={{ color: "var(--ap-gold)" }} />
            <h2 className="text-base font-semibold">Quick 12-Month Best Sell Checker</h2>
          </div>
          <span className="text-xs" style={{ color: "var(--ap-muted)" }}>
            Northern Hemisphere default calendar
          </span>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {MONTHS.map((m, idx) => (
            <button
              key={m}
              type="button"
              onClick={() => setActiveMonth(idx as MonthIndex)}
              className="rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition"
              style={{
                backgroundColor:
                  activeMonth === idx ? "var(--ap-gold-strong)" : "var(--ap-recessed)",
                borderColor: activeMonth === idx ? "var(--ap-gold)" : "var(--ap-border)",
                color: activeMonth === idx ? "#ffffff" : "var(--ap-text)",
              }}
            >
              {m}
            </button>
          ))}
        </div>

        <div
          className="rounded-xl p-3.5 text-sm"
          style={{ backgroundColor: "var(--ap-recessed)" }}
        >
          <p className="font-semibold mb-2">
            Best Crops to Sell in {MONTHS[activeMonth]}:
          </p>
          {monthSellCrops.length > 0 ? (
            <div className="flex flex-wrap gap-2">
              {monthSellCrops.map((c) => (
                <span
                  key={c.id}
                  className="rounded-full border px-3 py-1 text-xs font-medium"
                  style={{
                    borderColor: "var(--ap-accent)",
                    color: "var(--ap-text)",
                    backgroundColor: "rgba(34, 197, 94, 0.12)",
                  }}
                >
                  {c.name} ({c.normalPriceRange}/1kL Normal)
                </span>
              ))}
            </div>
          ) : (
            <p className="text-xs" style={{ color: "var(--ap-muted)" }}>
              No major base crop hits its annual peak in {MONTHS[activeMonth]}—store grain in silos and wait for Winter (Dec–Feb) or Spring (Mar–Jun) highs.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
