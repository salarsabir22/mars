/**
 * Builds src/data/plants.generated.ts and docs/DATA-REPORT.md from
 * data/plants.raw.json. Run with `npm run build:data`.
 *
 * The raw file is supplied by the client and is never edited by hand, so this
 * script is the only place where naming rules live.
 */
import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { SYNONYMS } from "../src/data/synonyms";

type RawCategory = { name: string; description: string; items: string[] };
type RawData = { categories: RawCategory[]; commonNames: Record<string, string> };

type SpecType = "palm" | "tree" | "shrub" | "groundcover" | "other";

const META: Record<
  string,
  { slug: string; code: string; specType: SpecType; sheetTitle: string }
> = {
  palms: { slug: "palms", code: "PAL", specType: "palm", sheetTitle: "Palms" },
  trees: { slug: "trees", code: "TRE", specType: "tree", sheetTitle: "Trees" },
  shrubs: { slug: "shrubs", code: "SHR", specType: "shrub", sheetTitle: "Shrubs" },
  "ground covers": {
    slug: "ground-covers",
    code: "GRC",
    specType: "groundcover",
    sheetTitle: "Ground covers",
  },
  climbers: { slug: "climbers", code: "CLM", specType: "other", sheetTitle: "Climbers" },
  "fruit trees": {
    slug: "fruit-trees",
    code: "FRT",
    specType: "other",
    sheetTitle: "Fruit trees",
  },
  succulents: {
    slug: "succulents",
    code: "SUC",
    specType: "other",
    sheetTitle: "Succulents",
  },
  grasses: { slug: "grasses", code: "GRS", specType: "other", sheetTitle: "Grasses" },
  herbs: { slug: "herbs", code: "HRB", specType: "other", sheetTitle: "Herbs" },
  "shaped plants": {
    slug: "shaped-plants",
    code: "SHP",
    specType: "other",
    sheetTitle: "Shaped plants",
  },
  aquatics: { slug: "aquatics", code: "AQU", specType: "other", sheetTitle: "Aquatics" },
  seasonal: { slug: "seasonal", code: "SEA", specType: "other", sheetTitle: "Seasonal" },
  "indigenous plants of uae": {
    slug: "indigenous-plants-of-uae",
    code: "IND",
    specType: "other",
    sheetTitle: "Indigenous plants of UAE",
  },
};

const COLOURS: Array<[RegExp, string]> = [
  [/salmon\s*pink/, "#e9967a"],
  [/crimson/, "#a31621"],
  [/scarlet/, "#c62828"],
  [/bicolor|bi-colour|bi-color/, "#c2452d"],
  [/cream/, "#f1e7ce"],
  [/peach/, "#f2b38c"],
  [/lilac/, "#b89ac9"],
  [/purple/, "#6b3f8c"],
  [/orange/, "#e07a22"],
  [/yellow|gold/, "#d9b31c"],
  [/white/, "#ffffff"],
  [/pink/, "#d8628f"],
  [/red/, "#c8352b"],
  [/blue/, "#2f5e9e"],
  [/green/, "#4b7f4f"],
];

const MULTI = "#e8512a";

function slug(value: string): string {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

/** Lowercase, drop parentheticals, first two words. Used for native matching. */
export function key2(value: string): string {
  return value
    .toLowerCase()
    .replace(/\([^)]*\)/g, " ")
    .replace(/["']/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .join(" ");
}

type Parsed = {
  botanical: string;
  variant?: string;
  commonName?: string;
};

function parseName(raw: string): Parsed {
  let rest = raw.trim();
  let commonName: string | undefined;

  const paren = rest.match(/\(([^)]*)\)/);
  if (paren?.[1]) {
    commonName = paren[1].trim();
    rest = rest.replace(paren[0], " ").replace(/\s+/g, " ").trim();
  }

  const variants: string[] = [];
  let match = rest.match(/^(.*?)\s*"([^"]+)"$/);
  if (match?.[1] && match[2]) {
    rest = match[1].trim();
    variants.unshift(match[2].trim());
  }
  match = rest.match(/^(.*?)\s*'([^']+)'$/);
  if (match?.[1] && match[2]) {
    rest = match[1].trim();
    variants.unshift(match[2].trim());
  }

  const botanical = rest.replace(/[,;:\-\s]+$/g, "").trim();
  return {
    botanical,
    variant: variants.length ? variants.join(" ") : undefined,
    commonName,
  };
}

function swatchFor(variant: string | undefined): string | undefined {
  if (!variant) return undefined;
  const value = variant.toLowerCase().trim();
  // "Mix Colors" is a set of colours, not one colour.
  if (/mix(ed)?\s*colo/.test(value)) return MULTI;
  // A colour word only counts when it names the plant's colour: it must be the
  // last word, optionally followed by "colour(s)". This keeps cultivar names
  // such as "Golden Hahnii" or "Twisted Green Small" swatch-free.
  for (const [pattern, hex] of COLOURS) {
    const anchored = new RegExp(`${pattern.source}\\s*(colou?rs?)?$`);
    if (anchored.test(value)) return hex;
  }
  return undefined;
}

const root = process.cwd();
const raw = JSON.parse(
  readFileSync(join(root, "data", "plants.raw.json"), "utf8"),
) as RawData;

if (raw.categories.length !== 13) {
  throw new Error(`Expected 13 categories, found ${raw.categories.length}`);
}

const nativeCategory = raw.categories.find(
  (category) => category.name === "Indigenous Plants of UAE",
);
if (!nativeCategory) throw new Error("Native category is missing from the raw data");

const nativeKeys = new Set(nativeCategory.items.map((name) => key2(name)));

const botanicalKey = (value: string) =>
  value.toLowerCase().replace(/["']/g, " ").replace(/\s+/g, " ").trim();

// Invert the synonym map so every plant knows what buyers call it.
const aliasByBotanical = new Map<string, string[]>();
for (const [alias, targets] of Object.entries(SYNONYMS)) {
  for (const target of targets) {
    const key = botanicalKey(target);
    const list = aliasByBotanical.get(key) ?? [];
    list.push(alias);
    aliasByBotanical.set(key, list);
  }
}

const commonNameMap = new Map(
  Object.entries(raw.commonNames).map(([key, value]) => [key.toLowerCase(), value]),
);

type PlantRecord = {
  id: string;
  code: string;
  name: string;
  botanical: string;
  commonName?: string;
  variant?: string;
  swatch?: string;
  category: string;
  isNative: boolean;
  specType: SpecType;
  groupKey: string;
  synonyms: string[];
};

const plants: PlantRecord[] = [];
const categories: Array<{
  slug: string;
  name: string;
  description: string;
  code: string;
  specType: SpecType;
  count: number;
}> = [];
const unparsed: string[] = [];

for (const category of raw.categories) {
  const meta = META[category.name.toLowerCase()];
  if (!meta) throw new Error(`No metadata for category "${category.name}"`);

  category.items.forEach((name, index) => {
    const parsed = parseName(name);
    if (!parsed.botanical || /["'"]/.test(parsed.botanical)) {
      unparsed.push(`${category.name}: ${name}`);
    }
    const groupKey = botanicalKey(parsed.botanical);
    const commonName = parsed.commonName ?? commonNameMap.get(groupKey) ?? undefined;
    const isNative =
      meta.slug === "indigenous-plants-of-uae" || nativeKeys.has(key2(name));
    const aliases = [
      ...(aliasByBotanical.get(groupKey) ?? []),
      ...(botanicalKey(parsed.botanical).split(" ")[0]
        ? (aliasByBotanical.get(botanicalKey(parsed.botanical).split(" ")[0] ?? "") ?? [])
        : []),
    ];

    plants.push({
      id: `${meta.slug}-${slug(parsed.botanical)}-${index + 1}`,
      code: `${meta.code}-${String(index + 1).padStart(3, "0")}`,
      name,
      botanical: parsed.botanical,
      ...(commonName ? { commonName } : {}),
      ...(parsed.variant ? { variant: parsed.variant } : {}),
      ...(swatchFor(parsed.variant)
        ? { swatch: swatchFor(parsed.variant) as string }
        : {}),
      category: meta.slug,
      isNative,
      specType: meta.specType,
      groupKey,
      synonyms: Array.from(new Set(aliases)).sort(),
    });
  });

  categories.push({
    slug: meta.slug,
    name: category.name,
    description: category.description,
    code: meta.code,
    specType: meta.specType,
    count: category.items.length,
  });
}

const EXPECTED = 593;
if (plants.length !== EXPECTED) {
  throw new Error(`Expected ${EXPECTED} plants, built ${plants.length}`);
}
if (plants.length !== categories.reduce((total, item) => total + item.count, 0)) {
  throw new Error("Category counts do not add up to the plant total");
}

const ids = new Set(plants.map((plant) => plant.id));
if (ids.size !== plants.length) throw new Error("Duplicate plant ids generated");

// Groups: two or more plants with the same groupKey inside one category.
const buckets = new Map<string, PlantRecord[]>();
for (const plant of plants) {
  const key = `${plant.category}::${plant.groupKey}`;
  const list = buckets.get(key) ?? [];
  list.push(plant);
  buckets.set(key, list);
}

const groups = Array.from(buckets.entries())
  .filter(([, list]) => list.length > 1)
  .map(([key, list]) => {
    const [category = "", groupKey = ""] = key.split("::");
    const first = list[0] as PlantRecord;
    return {
      key: `${category}::${groupKey}`,
      category,
      groupKey,
      botanical: first.botanical,
      commonName: first.commonName,
      plantIds: list.map((plant) => plant.id),
    };
  })
  .sort(
    (a, b) =>
      a.category.localeCompare(b.category) || a.botanical.localeCompare(b.botanical),
  );

const groupKeyByPlant = new Map<string, string>();
for (const group of groups) {
  for (const id of group.plantIds) groupKeyByPlant.set(id, group.key);
}

const nativeLines = plants.filter((plant) => plant.isNative).length;
const nativeSpecies = new Set(
  plants.filter((plant) => plant.isNative).map((plant) => key2(plant.botanical)),
).size;

const duplicateSpecies = (() => {
  const byKey = new Map<string, PlantRecord[]>();
  for (const plant of plants) {
    const key = botanicalKey(plant.botanical);
    const list = byKey.get(key) ?? [];
    list.push(plant);
    byKey.set(key, list);
  }
  return Array.from(byKey.entries())
    .filter(([, list]) => list.length > 1)
    .map(([key, list]) => ({
      key,
      items: list.map((plant) => `${plant.category}: ${plant.name}`),
    }));
})();

const specTypes: SpecType[] = ["palm", "tree", "shrub", "groundcover", "other"];

const header = `// GENERATED FILE. Do not edit by hand.
// Source: data/plants.raw.json. Regenerate with \`npm run build:data\`.
`;

const out = `${header}
export type CategorySlug =
${categories.map((category) => `  | "${category.slug}"`).join("\n")};

export type SpecType = ${specTypes.map((type) => `"${type}"`).join(" | ")};

export type Plant = {
  id: string;
  code: string;
  name: string;
  botanical: string;
  commonName?: string;
  variant?: string;
  swatch?: string;
  category: CategorySlug;
  isNative: boolean;
  specType: SpecType;
  groupKey: string;
  synonyms: string[];
};

export type Category = {
  slug: CategorySlug;
  name: string;
  description: string;
  code: string;
  specType: SpecType;
  count: number;
};

export type PlantGroup = {
  key: string;
  category: CategorySlug;
  groupKey: string;
  botanical: string;
  commonName?: string;
  plantIds: string[];
};

export const PLANTS: Plant[] = ${JSON.stringify(plants, null, 2)};

export const CATEGORIES: Category[] = ${JSON.stringify(categories, null, 2)};

export const GROUPS: PlantGroup[] = ${JSON.stringify(groups, null, 2)};

export const GROUP_KEY_BY_PLANT: Record<string, string> = ${JSON.stringify(
  Object.fromEntries(groupKeyByPlant),
  null,
  2,
)};

export const PLANT_COUNT = ${plants.length};
export const CATEGORY_COUNT = ${categories.length};
/** Native lines across every category, e.g. Acacia arabica in Trees and Shrubs. */
export const NATIVE_LINE_COUNT = ${nativeLines};
/** Distinct native species, counted by the two-word botanical key. */
export const NATIVE_SPECIES_COUNT = ${nativeSpecies};
export const GROUP_COUNT = ${groups.length};
`;

writeFileSync(join(root, "src", "data", "plants.generated.ts"), out, "utf8");

const report = `# Data report

Generated by \`scripts/build-plants.ts\` from \`data/plants.raw.json\`. Do not edit by hand.

## Totals

- Plant lines: **${plants.length}** (expected ${EXPECTED})
- Categories: **${categories.length}**
- UAE native lines: **${nativeLines}**
- Distinct UAE native species: **${nativeSpecies}**
- Variant groups: **${groups.length}**
- Common names supplied: **${Object.keys(raw.commonNames).length}**
- Names that needed manual attention: **${unparsed.length}**

## Lines per category

| Category | Code | Lines | Spec type | Groups |
| --- | --- | --- | --- | --- |
${categories
  .map((category) => {
    const groupCount = groups.filter((group) => group.category === category.slug).length;
    return `| ${category.name} | ${category.code} | ${category.count} | ${category.specType} | ${groupCount} |`;
  })
  .join("\n")}

## Variant groups

${groups
  .map((group) => {
    const items = group.plantIds
      .map((id) => plants.find((plant) => plant.id === id))
      .filter((plant): plant is PlantRecord => Boolean(plant));
    return `- **${group.botanical}** (${group.category}, ${items.length} variants): ${items
      .map((plant) => plant.variant ?? plant.name)
      .join(", ")}`;
  })
  .join("\n")}

## Plants that appear in more than one category

${
  duplicateSpecies.length
    ? duplicateSpecies
        .map((entry) => `- **${entry.key}**: ${entry.items.join(" / ")}`)
        .join("\n")
    : "- None"
}

## Native flags

${nativeLines} lines carry \`isNative\` (${nativeSpecies} distinct species). Lines outside the
Indigenous category that match a native two-word key are flagged too. The Indigenous category
contains ${nativeCategory.items.length} lines and every one of them is native.

## Names needing attention

${unparsed.length ? unparsed.map((name) => `- ${name}`).join("\n") : "- None. Every line parsed into botanical name, variant and common name."}
`;

writeFileSync(join(root, "docs", "DATA-REPORT.md"), report, "utf8");

console.log(
  `Built ${plants.length} plants, ${categories.length} categories, ${groups.length} groups, ${nativeLines} native lines, ${nativeSpecies} native species.`,
);
