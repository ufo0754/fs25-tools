"use client";

import { useState } from "react";
import { AlertCircle, Calculator, CheckCircle2, Landmark, RotateCcw, Tractor } from "lucide-react";

interface MachinePreset {
  id: string;
  label: string;
  note: string;
  price: number;
  hours: number;
  days: number;
  resalePct: number;
}

const MACHINE_PRESETS: readonly MachinePreset[] = [
  {
    id: "combine",
    label: "Combine Harvester (2h/yr)",
    note: "Seasonal grain harvest",
    price: 350000,
    hours: 2,
    days: 1,
    resalePct: 80,
  },
  {
    id: "tractor",
    label: "Tractor (25h/yr)",
    note: "Daily multi-season workhorse",
    price: 180000,
    hours: 25,
    days: 12,
    resalePct: 75,
  },
  {
    id: "lime",
    label: "Lime Spreader (3h/yr)",
    note: "Occasional field maintenance",
    price: 45000,
    hours: 3,
    days: 1,
    resalePct: 80,
  },
  {
    id: "beet",
    label: "Beet Lifter (3h/yr)",
    note: "High-price niche harvester",
    price: 480000,
    hours: 3,
    days: 2,
    resalePct: 80,
  },
];

function fmtUsd(value: number): string {
  return `$${Math.round(value).toLocaleString("en-US")}`;
}

function fmtHours(value: number): string {
  return value.toFixed(1).replace(/\.0$/, "");
}

export function LeaseVsBuyCalculator() {
  const [purchasePrice, setPurchasePrice] = useState<number>(350000);
  const [workHours, setWorkHours] = useState<number>(2);
  const [daysHeld, setDaysHeld] = useState<number>(1);
  const [resalePct, setResalePct] = useState<number>(80);
  const [activePreset, setActivePreset] = useState<string | null>("combine");

  // Raw unrounded float calculations (round only for display)
  const safePrice = Number.isFinite(purchasePrice) && purchasePrice > 0 ? purchasePrice : 0;
  const safeHours = Number.isFinite(workHours) && workHours >= 0 ? workHours : 0;
  const safeDays = Number.isFinite(daysHeld) && daysHeld >= 0 ? daysHeld : 0;
  const safeResale = Number.isFinite(resalePct) ? Math.min(100, Math.max(0, resalePct)) : 80;

  const baseLeaseCost = safePrice * 0.02;
  const dailyLeaseCost = safePrice * 0.01 * safeDays;
  const hourlyLeaseCost = safePrice * 0.021 * safeHours;
  const totalLeaseCost = baseLeaseCost + dailyLeaseCost + hourlyLeaseCost;

  const netBuyCost = safePrice * (1 - safeResale / 100);
  const immediateDepreciationCost = safePrice * 0.12;

  const netBuyRate = 1 - safeResale / 100;
  const fixedLeaseRate = 0.02 + 0.01 * safeDays;
  const rawBreakEvenHours = (netBuyRate - fixedLeaseRate) / 0.021;
  const clampedBreakEvenHours = Math.max(0, rawBreakEvenHours);

  const recommendLease = totalLeaseCost < netBuyCost;
  const isTie = Math.abs(totalLeaseCost - netBuyCost) < 1;
  const costDelta = Math.abs(totalLeaseCost - netBuyCost);

  const maxBar = Math.max(totalLeaseCost, netBuyCost, 1);
  const leaseBarPct = (totalLeaseCost / maxBar) * 100;
  const buyBarPct = (netBuyCost / maxBar) * 100;

  function applyPreset(preset: MachinePreset) {
    setActivePreset(preset.id);
    setPurchasePrice(preset.price);
    setWorkHours(preset.hours);
    setDaysHeld(preset.days);
    setResalePct(preset.resalePct);
  }

  function resetDefaults() {
    applyPreset(MACHINE_PRESETS[0]);
  }

  return (
    <div className="space-y-6">
      {/* Disclaimer Banner */}
      <div
        className="flex flex-wrap items-start gap-2.5 rounded-xl border px-4 py-3 text-xs leading-relaxed"
        style={{
          backgroundColor: "var(--ap-recessed)",
          borderColor: "var(--ap-border)",
          color: "var(--ap-muted)",
        }}
      >
        <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" style={{ color: "var(--ap-gold)" }} />
        <p>
          <strong style={{ color: "var(--ap-text)" }}>Community baseline estimate:</strong>{" "}
          Leasing uses the standard FS25 community formula{" "}
          <span className="font-mono text-[11px]">2% base + 1%/day + 2.1%/hour</span> of purchase price.
          Actual in-game lease fees and resale depreciation vary by difficulty, machine age, repair state, and active mods.
        </p>
      </div>

      {/* Quick Presets */}
      <div className="space-y-2">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-semibold" style={{ color: "var(--ap-muted)" }}>
            Quick Equipment Presets
          </span>
          <button
            type="button"
            onClick={resetDefaults}
            className="inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-[11px] font-medium transition hover:opacity-80"
            style={{
              backgroundColor: "var(--ap-surface)",
              borderColor: "var(--ap-border)",
              color: "var(--ap-muted)",
            }}
          >
            <RotateCcw className="h-3 w-3" />
            Reset
          </button>
        </div>
        <div className="flex flex-wrap gap-2">
          {MACHINE_PRESETS.map((preset) => {
            const isActive = activePreset === preset.id;
            return (
              <button
                key={preset.id}
                type="button"
                onClick={() => applyPreset(preset)}
                className="rounded-xl border px-3 py-2 text-left transition hover:opacity-90"
                style={{
                  backgroundColor: isActive ? "var(--ap-accent-strong)" : "var(--ap-surface)",
                  borderColor: isActive ? "var(--ap-accent)" : "var(--ap-border)",
                  color: isActive ? "#ffffff" : "var(--ap-text)",
                }}
              >
                <div className="text-xs font-semibold">{preset.label}</div>
                <div
                  className="text-[10px]"
                  style={{ color: isActive ? "rgba(255,255,255,0.85)" : "var(--ap-muted)" }}
                >
                  {fmtUsd(preset.price)} · {preset.note}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Calculator Panel */}
      <div
        className="rounded-2xl border p-4 sm:p-6 space-y-6"
        style={{ backgroundColor: "var(--ap-surface)", borderColor: "var(--ap-border)" }}
      >
        {/* Inputs Grid */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {/* Purchase Price */}
          <div className="space-y-2">
            <label htmlFor="lvb-price" className="block text-xs font-semibold" style={{ color: "var(--ap-text)" }}>
              Machine Purchase Price ($)
            </label>
            <input
              id="lvb-price"
              type="number"
              min={1000}
              max={2000000}
              step={1000}
              value={purchasePrice}
              onChange={(e) => {
                setActivePreset(null);
                setPurchasePrice(Number(e.target.value));
              }}
              className="w-full rounded-lg border px-3 py-2 text-sm font-semibold tabular-nums outline-none focus:ring-2 focus:ring-emerald-500/40"
              style={{
                backgroundColor: "var(--ap-recessed)",
                borderColor: "var(--ap-border)",
                color: "var(--ap-text)",
              }}
            />
            <input
              aria-label="Machine purchase price slider"
              type="range"
              min={5000}
              max={750000}
              step={5000}
              value={Math.min(750000, Math.max(5000, safePrice))}
              onChange={(e) => {
                setActivePreset(null);
                setPurchasePrice(Number(e.target.value));
              }}
              className="w-full accent-[#22c55e]"
            />
            <div className="flex justify-between text-[10px]" style={{ color: "var(--ap-muted)" }}>
              <span>$5k</span>
              <span>$350k</span>
              <span>$750k</span>
            </div>
          </div>

          {/* Planned Work Hours */}
          <div className="space-y-2">
            <label htmlFor="lvb-hours" className="block text-xs font-semibold" style={{ color: "var(--ap-text)" }}>
              Planned Work Hours
            </label>
            <input
              id="lvb-hours"
              type="number"
              min={0}
              max={200}
              step={0.5}
              value={workHours}
              onChange={(e) => {
                setActivePreset(null);
                setWorkHours(Number(e.target.value));
              }}
              className="w-full rounded-lg border px-3 py-2 text-sm font-semibold tabular-nums outline-none focus:ring-2 focus:ring-emerald-500/40"
              style={{
                backgroundColor: "var(--ap-recessed)",
                borderColor: "var(--ap-border)",
                color: "var(--ap-text)",
              }}
            />
            <input
              aria-label="Planned work hours slider"
              type="range"
              min={0.5}
              max={50}
              step={0.5}
              value={Math.min(50, Math.max(0.5, safeHours))}
              onChange={(e) => {
                setActivePreset(null);
                setWorkHours(Number(e.target.value));
              }}
              className="w-full accent-[#22c55e]"
            />
            <div className="flex justify-between text-[10px]" style={{ color: "var(--ap-muted)" }}>
              <span>0.5h</span>
              <span>15h</span>
              <span>50h</span>
            </div>
          </div>

          {/* Days Held */}
          <div className="space-y-2">
            <label htmlFor="lvb-days" className="block text-xs font-semibold" style={{ color: "var(--ap-text)" }}>
              Days Held (In-Game)
            </label>
            <input
              id="lvb-days"
              type="number"
              min={0}
              max={60}
              step={1}
              value={daysHeld}
              onChange={(e) => {
                setActivePreset(null);
                setDaysHeld(Number(e.target.value));
              }}
              className="w-full rounded-lg border px-3 py-2 text-sm font-semibold tabular-nums outline-none focus:ring-2 focus:ring-emerald-500/40"
              style={{
                backgroundColor: "var(--ap-recessed)",
                borderColor: "var(--ap-border)",
                color: "var(--ap-text)",
              }}
            />
            <input
              aria-label="Days held slider"
              type="range"
              min={0}
              max={30}
              step={1}
              value={Math.min(30, Math.max(0, safeDays))}
              onChange={(e) => {
                setActivePreset(null);
                setDaysHeld(Number(e.target.value));
              }}
              className="w-full accent-[#22c55e]"
            />
            <div className="flex justify-between text-[10px]" style={{ color: "var(--ap-muted)" }}>
              <span>0d</span>
              <span>12d</span>
              <span>30d</span>
            </div>
          </div>

          {/* Estimated Resale % */}
          <div className="space-y-2">
            <label htmlFor="lvb-resale" className="block text-xs font-semibold" style={{ color: "var(--ap-text)" }}>
              Estimated Resale Value (%)
            </label>
            <input
              id="lvb-resale"
              type="number"
              min={10}
              max={95}
              step={1}
              value={resalePct}
              onChange={(e) => {
                setActivePreset(null);
                setResalePct(Number(e.target.value));
              }}
              className="w-full rounded-lg border px-3 py-2 text-sm font-semibold tabular-nums outline-none focus:ring-2 focus:ring-emerald-500/40"
              style={{
                backgroundColor: "var(--ap-recessed)",
                borderColor: "var(--ap-border)",
                color: "var(--ap-text)",
              }}
            />
            <input
              aria-label="Estimated resale percentage slider"
              type="range"
              min={30}
              max={90}
              step={1}
              value={Math.min(90, Math.max(30, safeResale))}
              onChange={(e) => {
                setActivePreset(null);
                setResalePct(Number(e.target.value));
              }}
              className="w-full accent-[#22c55e]"
            />
            <div className="flex justify-between text-[10px]" style={{ color: "var(--ap-muted)" }}>
              <span>30%</span>
              <span>80% (low-hr)</span>
              <span>90%</span>
            </div>
          </div>
        </div>

        {/* Immediate Depreciation Note */}
        <p className="text-[11px] leading-relaxed" style={{ color: "var(--ap-muted)" }}>
          In FS25, new machinery typically loses roughly <strong style={{ color: "var(--ap-text)" }}>~12%</strong> in immediate purchase depreciation ({fmtUsd(immediateDepreciationCost)} on a {fmtUsd(safePrice)} machine), leaving ~80% resale value for well-maintained low-hour gear.
        </p>

        {/* Recommendation Banner */}
        <div
          className="rounded-xl border p-4 sm:p-5 flex flex-wrap items-center justify-between gap-4"
          style={{
            backgroundColor: "var(--ap-recessed)",
            borderColor: recommendLease && !isTie ? "var(--ap-gold)" : "var(--ap-accent)",
          }}
        >
          <div className="space-y-1 min-w-0">
            <div className="flex items-center gap-2">
              <CheckCircle2
                className="h-5 w-5 shrink-0"
                style={{ color: recommendLease && !isTie ? "var(--ap-gold)" : "var(--ap-accent)" }}
              />
              <span className="text-base font-bold sm:text-lg">
                Recommendation:{" "}
                {isTie ? "Break-Even (Either Works)" : recommendLease ? "Lease" : "Buy"}
              </span>
            </div>
            <p className="text-xs leading-relaxed" style={{ color: "var(--ap-muted)" }}>
              {isTie
                ? "Leasing and owning cost essentially the same for this schedule."
                : recommendLease
                  ? `Leasing saves ${fmtUsd(costDelta)} compared to net ownership loss. Best for seasonal 1–2×/year harvesters, beet lifters, and lime spreaders.`
                  : `Buying saves ${fmtUsd(costDelta)} compared to leasing fees. Best for daily tractors and multi-season equipment used beyond ~15–20 hours.`}
            </p>
          </div>
          <div className="shrink-0 rounded-xl border px-4 py-2.5 text-center" style={{ backgroundColor: "var(--ap-surface)", borderColor: "var(--ap-border)" }}>
            <div className="text-[10px] font-semibold uppercase tracking-wider" style={{ color: "var(--ap-muted)" }}>
              Break-Even Hours
            </div>
            <div className="text-xl font-bold tabular-nums" style={{ color: "var(--ap-text)" }}>
              {rawBreakEvenHours <= 0 ? "0 hrs" : `${fmtHours(clampedBreakEvenHours)} hrs`}
            </div>
            <div className="text-[10px]" style={{ color: "var(--ap-muted)" }}>
              {rawBreakEvenHours <= 0 ? "Buying wins immediately" : `at ${safeDays} day${safeDays === 1 ? "" : "s"} held`}
            </div>
          </div>
        </div>

        {/* Side-by-Side Comparison Cards */}
        <div className="grid gap-4 md:grid-cols-2">
          {/* Lease Card */}
          <div
            className="rounded-xl border p-4 space-y-3"
            style={{
              backgroundColor: "var(--ap-recessed)",
              borderColor: recommendLease && !isTie ? "var(--ap-gold)" : "var(--ap-border)",
            }}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-sm font-bold">
                <Calculator className="h-4 w-4" style={{ color: "var(--ap-gold)" }} />
                Total Lease Cost
              </div>
              <span className="text-lg font-bold tabular-nums" style={{ color: "var(--ap-gold)" }}>
                {fmtUsd(totalLeaseCost)}
              </span>
            </div>
            <div className="h-2.5 w-full overflow-hidden rounded-full" style={{ backgroundColor: "var(--ap-border)" }}>
              <div
                className="h-full rounded-full transition-all duration-300"
                style={{ width: `${leaseBarPct}%`, backgroundColor: "var(--ap-gold)" }}
              />
            </div>
            <dl className="grid grid-cols-3 gap-2 pt-1 text-[11px]">
              <div>
                <dt style={{ color: "var(--ap-muted)" }}>Base (2%)</dt>
                <dd className="font-semibold tabular-nums">{fmtUsd(baseLeaseCost)}</dd>
              </div>
              <div>
                <dt style={{ color: "var(--ap-muted)" }}>Daily ({safeDays}d × 1%)</dt>
                <dd className="font-semibold tabular-nums">{fmtUsd(dailyLeaseCost)}</dd>
              </div>
              <div>
                <dt style={{ color: "var(--ap-muted)" }}>Hourly ({fmtHours(safeHours)}h × 2.1%)</dt>
                <dd className="font-semibold tabular-nums">{fmtUsd(hourlyLeaseCost)}</dd>
              </div>
            </dl>
          </div>

          {/* Buy Card */}
          <div
            className="rounded-xl border p-4 space-y-3"
            style={{
              backgroundColor: "var(--ap-recessed)",
              borderColor: !recommendLease && !isTie ? "var(--ap-accent)" : "var(--ap-border)",
            }}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-sm font-bold">
                <Tractor className="h-4 w-4" style={{ color: "var(--ap-accent)" }} />
                Net Buy Cost (Depreciation)
              </div>
              <span className="text-lg font-bold tabular-nums" style={{ color: "var(--ap-accent)" }}>
                {fmtUsd(netBuyCost)}
              </span>
            </div>
            <div className="h-2.5 w-full overflow-hidden rounded-full" style={{ backgroundColor: "var(--ap-border)" }}>
              <div
                className="h-full rounded-full transition-all duration-300"
                style={{ width: `${buyBarPct}%`, backgroundColor: "var(--ap-accent)" }}
              />
            </div>
            <dl className="grid grid-cols-2 gap-2 pt-1 text-[11px]">
              <div>
                <dt style={{ color: "var(--ap-muted)" }}>Upfront Cash Needed</dt>
                <dd className="font-semibold tabular-nums">{fmtUsd(safePrice)}</dd>
              </div>
              <div>
                <dt style={{ color: "var(--ap-muted)" }}>Est. Resale Return ({safeResale}%)</dt>
                <dd className="font-semibold tabular-nums">{fmtUsd(safePrice * (safeResale / 100))}</dd>
              </div>
            </dl>
          </div>
        </div>

        {/* Bank Loan vs Leasing Note */}
        <div
          className="rounded-xl border p-4 flex items-start gap-3 text-xs leading-relaxed"
          style={{
            backgroundColor: "var(--ap-surface)",
            borderColor: "var(--ap-border)",
            color: "var(--ap-muted)",
          }}
        >
          <Landmark className="mt-0.5 h-4 w-4 shrink-0" style={{ color: "var(--ap-accent)" }} />
          <div className="space-y-1">
            <p className="font-semibold" style={{ color: "var(--ap-text)" }}>
              Bank Loan vs. Leasing Tip
            </p>
            <p>
              If you are short on cash early game, taking a bank loan to buy <strong style={{ color: "var(--ap-text)" }}>appreciating assets</strong> (farmland, silos, greenhouses, or production factories) is usually safer than long-term leasing depreciating machines. Lease specialized harvesters only for the exact harvest window, then return them immediately to stop the daily 1% fee.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
