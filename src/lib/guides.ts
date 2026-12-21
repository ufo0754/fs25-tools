export const reviewedOn = "2026-12-21";

const STEAM_SRC = [
  "Farming Simulator 25 on Steam",
  "https://store.steampowered.com/app/2300320/",
] as const;

const OFFICIAL_SITE = [
  "Official Farming Simulator Website",
  "https://www.farming-simulator.com/",
] as const;

const OFFICIAL_MODHUB = [
  "Official ModHub",
  "https://www.farming-simulator.com/mods.php",
] as const;

const STEAM_SWISS_FUTURE_FARM = [
  "Swiss Future Farm Free Map (Dec 9, 2026)",
  "https://store.steampowered.com/news/app/2300320/view/714546370169536609",
] as const;

const STEAM_CONTENT_UPDATE_8 = [
  "Free Content Update #8 & Patch 1.26 (Dec 8, 2026)",
  "https://store.steampowered.com/news/app/2300320/view/693153638369988140",
] as const;

const STEAM_BEANS_ALPACAS = [
  "Beans & Alpacas Expansion (Oct 27, 2026)",
  "https://store.steampowered.com/news/app/2300320/view/714541927145413389",
] as const;

export const guides = {
  "/": {
    label: "Crop profit calculator",
    answer:
      "Calculate FS25 crop profit per hectare or acre across Easy (1.6x), Normal (1.0x), and Hard (0.6x) economy presets. Compare Soybeans, Grass Silage, Poplar, Canola, Cotton, Rice, and cereals with full yield bonus toggles and peak sell months.",
    sources: [STEAM_SRC, OFFICIAL_SITE],
  },
  "/crop-calendar": {
    label: "12-month crop calendar",
    answer:
      "Plan every Northern Hemisphere planting, harvest, and peak sell window in Farming Simulator 25. Filter by month to see which crops to sow, harvest, or sell at seasonal highs.",
    sources: [OFFICIAL_SITE, STEAM_SRC],
  },
  "/greenhouse-kimchi": {
    label: "Greenhouse vs Kimchi vs BGA",
    answer:
      "Compare Large Greenhouses (Lettuce only) against the Preserved Food Factory (Kimchi chain) and Silage BGA (250kW/500kW). Account for upfront capital, auto-sell fees vs manual pallet haulage, and greenhouse divided-production penalties.",
    sources: [OFFICIAL_SITE, STEAM_SRC],
  },
  "/silage-bga": {
    label: "Silage & BGA guide",
    answer:
      "Evaluate Grass bales, Corn Chaff, and Sugar Beet Cut as biogas feedstocks, compare 250kW and 500kW BGA plant throughput, and factor in free Digestate fertilizer savings.",
    sources: [OFFICIAL_SITE, STEAM_SRC],
  },
  "/best-crops": {
    label: "Best crops ranked",
    answer:
      "Every major FS25 crop ranked by revenue per hectare, labor intensity, and equipment barrier—from low-effort Soybeans and Canola to high-yield Poplar, Grass Silage, and Paddy Rice.",
    sources: [OFFICIAL_SITE, STEAM_SRC],
  },
  "/livestock-profit": {
    label: "Livestock profit guide",
    answer:
      "Compare Chickens, Sheep (Wool), Dairy Cows, Water Buffalo (Mozzarella), and Pigs by startup cost, daily feed requirements, reproduction cycles, and production-chain synergy.",
    sources: [OFFICIAL_SITE, STEAM_SRC],
  },
  "/best-maps": {
    label: "Best FS25 maps",
    answer:
      "Choose between base-game maps (Riverbend Springs, Zielonka, Hutan Pantai) and standout ModHub maps for PS5/Xbox console slot limits or large-scale 4x PC farms.",
    sources: [OFFICIAL_MODHUB, OFFICIAL_SITE],
  },
  "/mods-fixes": {
    label: "Essential mods & fixes",
    answer:
      "Curated Official ModHub quality-of-life picks, Precision Farming soil and nitrogen workflow tips, and practical PC/Console performance troubleshooting.",
    sources: [OFFICIAL_MODHUB, STEAM_SRC],
  },
  "/dlc-expansions-guide": {
    label: "DLC & 2026 updates guide",
    answer:
      "Buying and feature guide covering FS25 2026 updates and expansions: Swiss Future Farm (free map), Content Update #8 & Patch 1.26, Beans & Alpacas Expansion, Highlands Fishing (Kinlaig), Precision Farming, and Mercedes-Benz vs Nexat equipment trade-offs.",
    sources: [
      STEAM_SWISS_FUTURE_FARM,
      STEAM_CONTENT_UPDATE_8,
      STEAM_BEANS_ALPACAS,
      OFFICIAL_SITE,
    ],
  },
  "/lease-vs-buy": {
    label: "Lease vs Buy calculator",
    answer:
      "Compare FS25 leasing fees (2% base + 1%/day + 2.1%/hour community baseline) against net ownership depreciation to find estimated break-even hours for tractors, combine harvesters, beet lifters, and lime spreaders.",
    sources: [OFFICIAL_SITE, STEAM_SRC],
  },
} as const;
