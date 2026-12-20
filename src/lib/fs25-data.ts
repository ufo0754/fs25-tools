export const MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
] as const;

export type MonthIndex = 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11;

export type EconomyDifficulty = "easy" | "normal" | "hard";

export const DIFFICULTY_MULTIPLIER: Record<EconomyDifficulty, { label: string; mult: number; note: string }> = {
  easy: { label: "Easy (1.6x)", mult: 1.6, note: "New Farmer baseline (~1.6x Normal sell prices)" },
  normal: { label: "Normal (1.0x)", mult: 1.0, note: "Farm Manager standard baseline (1.0x)" },
  hard: { label: "Hard (0.6x)", mult: 0.6, note: "Start From Scratch tight margins (~0.6x Normal)" },
};

export interface CropData {
  id: string;
  name: string;
  category: "Oilseed & Legume" | "Cereal Grain" | "Cash & Fiber" | "Rice" | "Forage & Forestry" | "Root Crop";
  plantMonths: MonthIndex[];
  harvestMonths: MonthIndex[];
  bestSellMonths: MonthIndex[];
  growthLabel: string;
  /** Base yield in liters per hectare (0% yield bonus, Normal community baseline) */
  baseYieldLPerHa: number;
  /** Peak sell price per 1,000L on Normal difficulty (community-verified baseline midpoint) */
  normalPeakPricePer1kL: number;
  /** Peak price range label on Normal difficulty */
  normalPriceRange: string;
  /** Estimated seed + upkeep cost per hectare (Normal) */
  seedCostPerHa: number;
  /** Cuts or harvests per year (e.g., Grass Silage = 3 cuts/yr) */
  harvestsPerYear: number;
  labor: "Low" | "Medium" | "High" | "Very High";
  equipmentTier: "Starter" | "Mid-Game" | "Specialized";
  hasStraw?: boolean;
  notes: string;
}

/**
 * Community-verified Farming Simulator 25 baseline economy ranges (Normal difficulty, Northern Hemisphere default calendar).
 * Actual in-game prices fluctuate slightly by map, seasonal demand, and patch balance.
 */
export const FS25_CROPS: readonly CropData[] = [
  {
    id: "soybeans",
    name: "Soybeans",
    category: "Oilseed & Legume",
    plantMonths: [3, 4], // Apr-May
    harvestMonths: [9, 10], // Oct-Nov
    bestSellMonths: [4, 5], // May-Jun
    growthLabel: "6 months",
    baseYieldLPerHa: 4500,
    normalPeakPricePer1kL: 3350,
    normalPriceRange: "$3,100–$3,600",
    seedCostPerHa: 320,
    harvestsPerYear: 1,
    labor: "Low",
    equipmentTier: "Starter",
    notes: "Top low-effort starter crop: compact volume (fewer trailer trips), standard combine header, strong peak price in May–Jun.",
  },
  {
    id: "canola",
    name: "Canola",
    category: "Oilseed & Legume",
    plantMonths: [7, 8], // Aug-Sep
    harvestMonths: [6, 7], // Jul-Aug
    bestSellMonths: [2, 3], // Mar-Apr
    growthLabel: "10 months",
    baseYieldLPerHa: 5800,
    normalPeakPricePer1kL: 1950,
    normalPriceRange: "$1,800–$2,100",
    seedCostPerHa: 240,
    harvestsPerYear: 1,
    labor: "Low",
    equipmentTier: "Starter",
    notes: "Overwinter crop with low seed cost and Canola Oil production chain upside. Easy to harvest with starter grain headers.",
  },
  {
    id: "grass-silage",
    name: "Grass / Silage (Bales)",
    category: "Forage & Forestry",
    plantMonths: [2, 3, 4, 5, 6, 7, 8, 9, 10], // Mar-Nov
    harvestMonths: [2, 3, 4, 5, 6, 7, 8, 9, 10], // 3 cuts/yr (3m cycle)
    bestSellMonths: [11, 0, 1], // Dec-Feb
    growthLabel: "3x/yr (3m cycle)",
    baseYieldLPerHa: 21850, // per cut base (~43,700L with full bonus; 3 cuts/yr)
    normalPeakPricePer1kL: 615,
    normalPriceRange: "$550–$680",
    seedCostPerHa: 0, // Perennial after initial seeding
    harvestsPerYear: 3,
    labor: "Medium",
    equipmentTier: "Mid-Game",
    notes: "Perennial cash machine: mow, bale, and wrap 3 times per year. Peak Silage sell window is Dec–Feb, or feed into a BGA for extra value + Digestate.",
  },
  {
    id: "poplar",
    name: "Poplar (Wood Chips)",
    category: "Forage & Forestry",
    plantMonths: [2, 3, 4, 5, 6, 7], // Mar-Aug
    harvestMonths: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11], // Perennial after 12m initial
    bestSellMonths: [11, 0, 1], // Dec-Feb
    growthLabel: "Perennial (12m initial)",
    baseYieldLPerHa: 28200,
    normalPeakPricePer1kL: 925,
    normalPriceRange: "$800–$1,050",
    seedCostPerHa: 450,
    harvestsPerYear: 1,
    labor: "Very High",
    equipmentTier: "Specialized",
    notes: "Highest raw revenue per hectare in FS25 when sold in Dec–Feb, but requires slow forage/baler harvesting and heavy bulk hauling.",
  },
  {
    id: "cotton",
    name: "Cotton",
    category: "Cash & Fiber",
    plantMonths: [1, 2], // Feb-Mar
    harvestMonths: [9, 10], // Oct-Nov
    bestSellMonths: [0, 1], // Jan-Feb
    growthLabel: "8 months",
    baseYieldLPerHa: 4970,
    normalPeakPricePer1kL: 3550,
    normalPriceRange: "$3,300–$3,800",
    seedCostPerHa: 410,
    harvestsPerYear: 1,
    labor: "Low",
    equipmentTier: "Specialized",
    notes: "Very low field labor once you lease or own a cotton harvester. Scales even higher when processed through Spinnery + Tailor Shop.",
  },
  {
    id: "rice-paddy",
    name: "Rice (Paddy)",
    category: "Rice",
    plantMonths: [3, 4], // Apr-May
    harvestMonths: [7, 8], // Aug-Sep
    bestSellMonths: [11, 0, 1], // Dec-Feb
    growthLabel: "4 months",
    baseYieldLPerHa: 4500,
    normalPeakPricePer1kL: 3250,
    normalPriceRange: "$3,000–$3,500",
    seedCostPerHa: 520,
    harvestsPerYear: 1,
    labor: "High",
    equipmentTier: "Specialized",
    notes: "Signature FS25 crop: requires a flooded rice paddy field, sapling planter, and specialized rice harvester. Fast 4-month turnaround.",
  },
  {
    id: "long-grain-rice",
    name: "Long Grain Rice",
    category: "Rice",
    plantMonths: [3], // Apr
    harvestMonths: [8], // Sep
    bestSellMonths: [11, 0, 1], // Dec-Feb
    growthLabel: "5 months",
    baseYieldLPerHa: 6800,
    normalPeakPricePer1kL: 2050,
    normalPriceRange: "$1,900–$2,200",
    seedCostPerHa: 360,
    harvestsPerYear: 1,
    labor: "Medium",
    equipmentTier: "Mid-Game",
    notes: "More accessible than Paddy Rice: planted with standard seeders and harvested with a regular grain combine header after flooding the paddy.",
  },
  {
    id: "wheat",
    name: "Wheat",
    category: "Cereal Grain",
    plantMonths: [8, 9], // Sep-Oct
    harvestMonths: [6, 7], // Jul-Aug
    bestSellMonths: [0], // Jan
    growthLabel: "10 months",
    baseYieldLPerHa: 8900,
    normalPeakPricePer1kL: 1150,
    normalPriceRange: "$1,050–$1,250",
    seedCostPerHa: 280,
    harvestsPerYear: 1,
    labor: "Low",
    equipmentTier: "Starter",
    hasStraw: true,
    notes: "Reliable cereal staple with straw swath bonus for cow bedding or extra bale income, plus direct feed for Chickens and Flour Mill.",
  },
  {
    id: "barley",
    name: "Barley",
    category: "Cereal Grain",
    plantMonths: [8, 9], // Sep-Oct
    harvestMonths: [5, 6], // Jun-Jul
    bestSellMonths: [0], // Jan
    growthLabel: "9 months",
    baseYieldLPerHa: 9600,
    normalPeakPricePer1kL: 1050,
    normalPriceRange: "$950–$1,150",
    seedCostPerHa: 280,
    harvestsPerYear: 1,
    labor: "Low",
    equipmentTier: "Starter",
    hasStraw: true,
    notes: "Highest grain volume per hectare for Chicken feed and Grain Mill Flour production; harvests a month earlier than Wheat.",
  },
  {
    id: "oat",
    name: "Oat",
    category: "Cereal Grain",
    plantMonths: [2, 3], // Mar-Apr
    harvestMonths: [6, 7], // Jul-Aug
    bestSellMonths: [0], // Jan
    growthLabel: "4 months",
    baseYieldLPerHa: 5700,
    normalPeakPricePer1kL: 1475,
    normalPriceRange: "$1,350–$1,600",
    seedCostPerHa: 260,
    harvestsPerYear: 1,
    labor: "Low",
    equipmentTier: "Starter",
    hasStraw: true,
    notes: "Fast 4-month spring cereal with straw bonus; ideal gap-filler crop if you missed autumn sowing windows.",
  },
  {
    id: "corn",
    name: "Corn",
    category: "Cereal Grain",
    plantMonths: [3, 4], // Apr-May
    harvestMonths: [9, 10], // Oct-Nov
    bestSellMonths: [0], // Jan
    growthLabel: "6 months",
    baseYieldLPerHa: 9200,
    normalPeakPricePer1kL: 1200,
    normalPriceRange: "$1,100–$1,300",
    seedCostPerHa: 310,
    harvestsPerYear: 1,
    labor: "Medium",
    equipmentTier: "Mid-Game",
    notes: "Dual-purpose crop: harvest as grain for Pigs/silo sales, or forage-harvest green as Corn Chaff for massive BGA Silage yields.",
  },
  {
    id: "sunflower",
    name: "Sunflower",
    category: "Oilseed & Legume",
    plantMonths: [2, 3], // Mar-Apr
    harvestMonths: [9, 10], // Oct-Nov
    bestSellMonths: [1, 2], // Feb-Mar
    growthLabel: "7 months",
    baseYieldLPerHa: 5200,
    normalPeakPricePer1kL: 1900,
    normalPriceRange: "$1,750–$2,050",
    seedCostPerHa: 270,
    harvestsPerYear: 1,
    labor: "Low",
    equipmentTier: "Mid-Game",
    notes: "Clean oilseed alternative to Soybeans; sells highest in Feb–Mar and pairs well with an Oil Mill for Sunflower Oil.",
  },
  {
    id: "sugar-beet",
    name: "Sugar Beet",
    category: "Root Crop",
    plantMonths: [2, 3], // Mar-Apr
    harvestMonths: [9, 10], // Oct-Nov
    bestSellMonths: [0, 1], // Jan-Feb
    growthLabel: "7 months",
    baseYieldLPerHa: 57800,
    normalPeakPricePer1kL: 470,
    normalPriceRange: "$420–$520",
    seedCostPerHa: 390,
    harvestsPerYear: 1,
    labor: "Very High",
    equipmentTier: "Specialized",
    notes: "Massive per-hectare tonnage; strong payout when cut into Sugar Beet Cut for a BGA or processed into Sugar, but heavy haulage.",
  },
  {
    id: "potatoes",
    name: "Potatoes",
    category: "Root Crop",
    plantMonths: [2, 3], // Mar-Apr
    harvestMonths: [7, 8], // Aug-Sep
    bestSellMonths: [0], // Jan
    growthLabel: "5 months",
    baseYieldLPerHa: 41300,
    normalPeakPricePer1kL: 660,
    normalPriceRange: "$600–$720",
    seedCostPerHa: 680,
    harvestsPerYear: 1,
    labor: "Very High",
    equipmentTier: "Specialized",
    notes: "High seed cost and narrow specialized harvesters; best reserved for players running Potato Processing factories or Pig farms.",
  },
];

export function formatMonths(indices: readonly MonthIndex[]): string {
  if (indices.length === 12) return "Year-round";
  if (indices.length === 1) return MONTHS[indices[0]];
  // Check contiguous (including wrap-around like Dec-Feb)
  const first = MONTHS[indices[0]];
  const last = MONTHS[indices[indices.length - 1]];
  return `${first}–${last}`;
}

export interface PassiveIncomeOption {
  id: string;
  name: string;
  upfrontMin: number;
  upfrontMax: number;
  annualGrossMin: number;
  annualGrossMax: number;
  labor: "Very Low" | "Medium" | "High";
  breakEvenMonthsNormal: string;
  keyCaveat: string;
}

export const PASSIVE_INCOME_BASELINE: readonly PassiveIncomeOption[] = [
  {
    id: "greenhouse-lettuce",
    name: "Large Greenhouse (Lettuce Only)",
    upfrontMin: 36000,
    upfrontMax: 36000,
    annualGrossMin: 140000,
    annualGrossMax: 145000,
    labor: "Very Low",
    breakEvenMonthsNormal: "~3–4 months (manual) / ~5–6 months (auto-sell)",
    keyCaveat:
      "Run ONLY Lettuce per greenhouse—enabling multiple crops splits production speed across active recipes. Auto-sell deducts ~40% fee.",
  },
  {
    id: "kimchi-factory",
    name: "Preserved Food Factory (Kimchi Chain)",
    upfrontMin: 250000,
    upfrontMax: 440000,
    annualGrossMin: 200000,
    annualGrossMax: 240000,
    labor: "High",
    breakEvenMonthsNormal: "~14–24 months",
    keyCaveat:
      "Requires 4 distinct inputs (Napa Cabbage + Garlic + Spring Onion + Chili Pepper). Demands dedicated greenhouses per crop and heavy pallet handling.",
  },
  {
    id: "silage-bga",
    name: "Silage BGA (250kW / 500kW)",
    upfrontMin: 435000,
    upfrontMax: 1500000,
    annualGrossMin: 150000,
    annualGrossMax: 300000,
    labor: "Medium",
    breakEvenMonthsNormal: "~24–36 months (plus free Digestate)",
    keyCaveat:
      "Scales directly with Silage tonnage fed daily. Outputs FREE Digestate fertilizer, cutting solid/liquid fertilizer costs across your farm.",
  },
];
