"use client";

import { useMemo, useState } from "react";
import { CalendarDays, Sprout, Tractor, CircleDollarSign } from "lucide-react";
import {
  FS25_CROPS,
  MONTHS,
  formatMonths,
  type MonthIndex,
} from "@/lib/fs25-data";

export function CropCalendarTool() {
  const [selectedMonth, setSelectedMonth] = useState<MonthIndex>(3); // April default
  const [query, setQuery] = useState("");

  const filteredCrops = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return FS25_CROPS;
    return FS25_CROPS.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.category.toLowerCase().includes(q)
    );
  }, [query]);

  const toPlant = useMemo(
    () => FS25_CROPS.filter((c) => c.plantMonths.includes(selectedMonth)),
    [selectedMonth]
  );
  const toHarvest = useMemo(
    () => FS25_CROPS.filter((c) => c.harvestMonths.includes(selectedMonth)),
    [selectedMonth]
  );
  const toSell = useMemo(
    () => FS25_CROPS.filter((c) => c.bestSellMonths.includes(selectedMonth)),
    [selectedMonth]
  );

  return (
    <div className="space-y-6">
      {/* Month Picker + Search */}
      <div
        className="rounded-2xl border p-4 sm:p-6 space-y-4"
        style={{ backgroundColor: "var(--ap-surface)", borderColor: "var(--ap-border)" }}
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <CalendarDays className="h-5 w-5" style={{ color: "var(--ap-accent)" }} />
            <h2 className="text-base font-semibold sm:text-lg">
              Select Month to View Optimal Field Actions
            </h2>
          </div>
          <input
            type="search"
            placeholder="Filter crop (e.g. Soybeans, Rice)..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Filter crops in calendar"
            className="w-full sm:w-64 rounded-lg border px-3 py-1.5 text-xs focus:outline-none"
            style={{
              backgroundColor: "var(--ap-recessed)",
              borderColor: "var(--ap-border)",
              color: "var(--ap-text)",
            }}
          />
        </div>

        <div className="flex flex-wrap gap-1.5">
          {MONTHS.map((m, i) => (
            <button
              key={m}
              type="button"
              onClick={() => setSelectedMonth(i as MonthIndex)}
              className="rounded-lg border px-3 py-1.5 text-xs font-semibold transition"
              style={{
                backgroundColor:
                  selectedMonth === i ? "var(--ap-accent-strong)" : "var(--ap-recessed)",
                borderColor:
                  selectedMonth === i ? "var(--ap-accent)" : "var(--ap-border)",
                color: selectedMonth === i ? "#ffffff" : "var(--ap-text)",
              }}
            >
              {m}
            </button>
          ))}
        </div>

        {/* 3 Action Buckets for Selected Month */}
        <div className="grid gap-3 md:grid-cols-3 pt-1">
          <div
            className="rounded-xl border p-3.5 space-y-2"
            style={{ backgroundColor: "var(--ap-recessed)", borderColor: "var(--ap-border)" }}
          >
            <div className="flex items-center gap-1.5 text-xs font-bold" style={{ color: "var(--ap-accent)" }}>
              <Sprout className="h-4 w-4" />
              Plant in {MONTHS[selectedMonth]} ({toPlant.length})
            </div>
            <div className="flex flex-wrap gap-1.5">
              {toPlant.length > 0 ? (
                toPlant.map((c) => (
                  <span
                    key={c.id}
                    className="rounded-md border px-2 py-0.5 text-xs"
                    style={{ borderColor: "var(--ap-border)", color: "var(--ap-text)" }}
                  >
                    {c.name}
                  </span>
                ))
              ) : (
                <span className="text-xs" style={{ color: "var(--ap-muted)" }}>
                  Winter dormancy — focus on forestry, silage, or sales.
                </span>
              )}
            </div>
          </div>

          <div
            className="rounded-xl border p-3.5 space-y-2"
            style={{ backgroundColor: "var(--ap-recessed)", borderColor: "var(--ap-border)" }}
          >
            <div className="flex items-center gap-1.5 text-xs font-bold" style={{ color: "#38bdf8" }}>
              <Tractor className="h-4 w-4" />
              Harvest in {MONTHS[selectedMonth]} ({toHarvest.length})
            </div>
            <div className="flex flex-wrap gap-1.5">
              {toHarvest.length > 0 ? (
                toHarvest.map((c) => (
                  <span
                    key={c.id}
                    className="rounded-md border px-2 py-0.5 text-xs"
                    style={{ borderColor: "var(--ap-border)", color: "var(--ap-text)" }}
                  >
                    {c.name}
                  </span>
                ))
              ) : (
                <span className="text-xs" style={{ color: "var(--ap-muted)" }}>
                  No major field harvests this month.
                </span>
              )}
            </div>
          </div>

          <div
            className="rounded-xl border p-3.5 space-y-2"
            style={{ backgroundColor: "var(--ap-recessed)", borderColor: "var(--ap-border)" }}
          >
            <div className="flex items-center gap-1.5 text-xs font-bold" style={{ color: "var(--ap-gold)" }}>
              <CircleDollarSign className="h-4 w-4" />
              Peak Sell in {MONTHS[selectedMonth]} ({toSell.length})
            </div>
            <div className="flex flex-wrap gap-1.5">
              {toSell.length > 0 ? (
                toSell.map((c) => (
                  <span
                    key={c.id}
                    className="rounded-md border px-2 py-0.5 text-xs"
                    style={{ borderColor: "var(--ap-gold)", color: "var(--ap-text)" }}
                  >
                    {c.name}
                  </span>
                ))
              ) : (
                <span className="text-xs" style={{ color: "var(--ap-muted)" }}>
                  Hold crops in your silo for stronger seasonal peaks.
                </span>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Interactive Visual 12-Month Matrix */}
      <div
        className="rounded-2xl border p-4 sm:p-5 space-y-3"
        style={{ backgroundColor: "var(--ap-surface)", borderColor: "var(--ap-border)" }}
      >
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
          <h3 className="text-sm font-semibold">Visual 12-Month Matrix</h3>
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-1">
              <span className="inline-block h-2.5 w-2.5 rounded-sm bg-[#22c55e]" /> Plant
            </span>
            <span className="inline-flex items-center gap-1">
              <span className="inline-block h-2.5 w-2.5 rounded-sm bg-[#38bdf8]" /> Harvest
            </span>
            <span className="inline-flex items-center gap-1">
              <span className="inline-block h-2.5 w-2.5 rounded-sm bg-[#f59e0b]" /> Best Sell
            </span>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] border-collapse text-xs">
            <thead>
              <tr style={{ borderBottom: "1px solid var(--ap-border)" }}>
                <th className="py-2 pr-3 text-left font-semibold">Crop</th>
                {MONTHS.map((m, idx) => (
                  <th
                    key={m}
                    className="px-1 py-2 text-center font-semibold"
                    style={{
                      color: selectedMonth === idx ? "var(--ap-gold)" : "var(--ap-muted)",
                    }}
                  >
                    {m}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filteredCrops.map((crop) => (
                <tr key={crop.id} style={{ borderBottom: "1px solid var(--ap-border)" }}>
                  <td className="py-2 pr-3 font-medium whitespace-nowrap">
                    <div>{crop.name}</div>
                    <div className="text-[10px]" style={{ color: "var(--ap-muted)" }}>
                      Sell: {formatMonths(crop.bestSellMonths)}
                    </div>
                  </td>
                  {MONTHS.map((_, idx) => {
                    const mIdx = idx as MonthIndex;
                    const isPlant = crop.plantMonths.includes(mIdx);
                    const isHarvest = crop.harvestMonths.includes(mIdx);
                    const isSell = crop.bestSellMonths.includes(mIdx);
                    return (
                      <td
                        key={idx}
                        className="px-1 py-2 text-center"
                        style={{
                          backgroundColor:
                            selectedMonth === idx ? "rgba(245, 158, 11, 0.08)" : "transparent",
                        }}
                      >
                        <div className="flex flex-col items-center justify-center gap-0.5">
                          {isPlant && <span className="h-2 w-4 rounded-xs bg-[#22c55e]" title="Plant" />}
                          {isHarvest && <span className="h-2 w-4 rounded-xs bg-[#38bdf8]" title="Harvest" />}
                          {isSell && <span className="h-2 w-4 rounded-xs bg-[#f59e0b]" title="Best Sell" />}
                          {!isPlant && !isHarvest && !isSell && (
                            <span className="text-[10px] opacity-25">·</span>
                          )}
                        </div>
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
