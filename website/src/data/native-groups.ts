import type { Plant } from "@/lib/catalogue/types";

/**
 * Working classification for the native page. The catalogue only records
 * whether a line is indigenous, not how it grows, so the groups are derived
 * from the genus. This is a botanical grouping, not a business claim: see
 * docs/DECISIONS.md. Anything not listed falls into the shrub group, which is
 * where the small perennial herbs and sub-shrubs belong.
 */
export type NativeGroupKey = "trees" | "shrubs" | "grasses" | "halophytes";

const GRASSES = new Set([
  "Arundo",
  "Cenchrus",
  "Cymbopogon",
  "Cyperus",
  "Eragrostis",
  "Pennisetum",
  "Phragmites",
  "Sporobolus",
  "Stipagrostis",
]);

const HALOPHYTES = new Set([
  "Atriplex",
  "Cornulaca",
  "Halopeplis",
  "Haloxylon",
  "Sesuvium",
  "Suaeda",
  "Zygophyllum",
]);

const TREES = new Set([
  "Acacia",
  "Boswellia",
  "Cordia",
  "Ficus",
  "Moringa",
  "Pithecellobium",
  "Prosopis",
  "Salvadora",
  "Tamarix",
  "Tecomella",
  "Vitex",
  "Ziziphus",
]);

export function nativeGroupOf(botanical: string): NativeGroupKey {
  const genus = botanical.split(" ")[0] ?? "";
  if (GRASSES.has(genus)) return "grasses";
  if (HALOPHYTES.has(genus)) return "halophytes";
  if (TREES.has(genus)) return "trees";
  return "shrubs";
}

const GROUP_KEYS = ["trees", "shrubs", "grasses", "halophytes"] as const;

/**
 * Starting points for a specification. Named species only, resolved against
 * the catalogue so a missing line can never produce an empty palette action.
 */
const PALETTES = [
  {
    key: "street",
    botanicals: [
      "Prosopis cineraria",
      "Ziziphus spina-christi",
      "Acacia tortilis",
      "Tecomella undulata",
      "Pennisetum divisum",
    ],
  },
  {
    key: "coastal",
    botanicals: [
      "Atriplex halimus",
      "Sesuvium portulacastrum",
      "Suaeda vermiculata",
      "Tamarix nilotica",
      "Acacia stenophylla",
    ],
  },
  {
    key: "desert",
    botanicals: [
      "Haloxylon salicornicum",
      "Calligonum comosum",
      "Zygophyllum qatarense",
      "Acacia tortilis",
      "Pennisetum divisum",
    ],
  },
] as const;

export type NativePaletteKey = (typeof PALETTES)[number]["key"];

export type NativeIndex = {
  /** One line per species: the same species can appear in two categories. */
  nativePlants: Plant[];
  nativeGroups: Array<{ key: NativeGroupKey; plants: Plant[] }>;
  nativePalettes: Array<{ key: NativePaletteKey; plants: Plant[] }>;
};

export function buildNative(plants: Plant[]): NativeIndex {
  const seen = new Set<string>();
  const nativePlants = plants
    .filter((plant) => {
      if (!plant.isNative) return false;
      const key = plant.botanical.toLowerCase();
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    })
    .sort((a, b) => a.botanical.localeCompare(b.botanical, "en", { sensitivity: "base" }));

  const byBotanical = new Map(nativePlants.map((plant) => [plant.botanical, plant]));

  return {
    nativePlants,
    nativeGroups: GROUP_KEYS.map((key) => ({
      key,
      plants: nativePlants.filter((plant) => nativeGroupOf(plant.botanical) === key),
    })),
    nativePalettes: PALETTES.map(({ key, botanicals }) => ({
      key,
      plants: botanicals.flatMap((name) => {
        const plant = byBotanical.get(name);
        return plant ? [plant] : [];
      }),
    })),
  };
}
