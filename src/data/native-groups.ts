import { PLANTS, type Plant } from "@/data/plants.generated";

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

/** One line per species: the same species can appear in two categories. */
export const NATIVE_PLANTS: Plant[] = (() => {
  const seen = new Set<string>();
  return PLANTS.filter((plant) => {
    if (!plant.isNative) return false;
    const key = plant.botanical.toLowerCase();
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  }).sort((a, b) =>
    a.botanical.localeCompare(b.botanical, "en", { sensitivity: "base" }),
  );
})();

export const NATIVE_GROUPS = [
  {
    key: "trees",
    plants: NATIVE_PLANTS.filter((plant) => nativeGroupOf(plant.botanical) === "trees"),
  },
  {
    key: "shrubs",
    plants: NATIVE_PLANTS.filter((plant) => nativeGroupOf(plant.botanical) === "shrubs"),
  },
  {
    key: "grasses",
    plants: NATIVE_PLANTS.filter((plant) => nativeGroupOf(plant.botanical) === "grasses"),
  },
  {
    key: "halophytes",
    plants: NATIVE_PLANTS.filter(
      (plant) => nativeGroupOf(plant.botanical) === "halophytes",
    ),
  },
] as const satisfies readonly { key: NativeGroupKey; plants: Plant[] }[];

function byBotanical(botanical: string): Plant | undefined {
  return NATIVE_PLANTS.find((plant) => plant.botanical === botanical);
}

function resolve(botanicals: readonly string[]): Plant[] {
  return botanicals.flatMap((name) => {
    const plant = byBotanical(name);
    return plant ? [plant] : [];
  });
}

/**
 * Starting points for a specification. Named species only, resolved against
 * the catalogue so a missing line can never produce an empty palette action.
 */
export const NATIVE_PALETTES = [
  {
    key: "street",
    plants: resolve([
      "Prosopis cineraria",
      "Ziziphus spina-christi",
      "Acacia tortilis",
      "Tecomella undulata",
      "Pennisetum divisum",
    ]),
  },
  {
    key: "coastal",
    plants: resolve([
      "Atriplex halimus",
      "Sesuvium portulacastrum",
      "Suaeda vermiculata",
      "Tamarix nilotica",
      "Acacia stenophylla",
    ]),
  },
  {
    key: "desert",
    plants: resolve([
      "Haloxylon salicornicum",
      "Calligonum comosum",
      "Zygophyllum qatarense",
      "Acacia tortilis",
      "Pennisetum divisum",
    ]),
  },
] as const;
