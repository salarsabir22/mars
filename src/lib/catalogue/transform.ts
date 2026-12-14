/**
 * Turns the raw catalogue (category name, description and item names, plus
 * common names) into plants with ids, codes, variants, native flags, search
 * aliases and variant groups. This is the only place naming rules live.
 *
 * Runs in two places: `scripts/build-plants.ts` builds the fallback catalogue
 * from data/plants.raw.json, and the server parses the live catalogue from
 * the dashboard with the same rules.
 */
import { SYNONYMS } from "../../data/synonyms";
import { CATEGORY_SLUGS, OPTIONAL_CATEGORY_SLUGS } from "./categories";
import type {
  CatalogueData,
  Category,
  CategorySlug,
  Plant,
  PlantGroup,
  RawCatalogue,
  SpecType,
} from "./types";

export const CATEGORY_META: Record<
  string,
  { slug: CategorySlug; code: string; specType: SpecType; sheetTitle: string }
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
  "indoor plants": {
    slug: "indoor-plants",
    code: "INP",
    specType: "other",
    sheetTitle: "Indoor plants",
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
    .replace(/[̀-ͯ]/g, "")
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

export const botanicalKey = (value: string) =>
  value.toLowerCase().replace(/["']/g, " ").replace(/\s+/g, " ").trim();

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

export type TransformResult = {
  data: CatalogueData;
  /** Lines whose name did not parse cleanly, for the data report. */
  unparsed: string[];
  /** Line count of the Indigenous category, for the data report. */
  indigenousLines: number;
};

/**
 * Parses a raw catalogue. Throws when it cannot be used: a category is
 * missing or unknown, or two lines would get the same id.
 */
export function transformCatalogue(raw: RawCatalogue): TransformResult {
  if (!Array.isArray(raw?.categories) || typeof raw.commonNames !== "object") {
    throw new Error("Catalogue has the wrong shape");
  }
  const present = new Set(
    raw.categories.map((category) => CATEGORY_META[category.name.toLowerCase()]?.slug),
  );
  const missing = CATEGORY_SLUGS.filter(
    (slug) => !present.has(slug) && !OPTIONAL_CATEGORY_SLUGS.has(slug),
  );
  if (missing.length > 0) {
    throw new Error(`Catalogue is missing categories: ${missing.join(", ")}`);
  }

  const nativeCategory = raw.categories.find(
    (category) => category.name.toLowerCase() === "indigenous plants of uae",
  );
  if (!nativeCategory) throw new Error("Native category is missing from the catalogue");

  const nativeKeys = new Set(nativeCategory.items.map((name) => key2(name)));
  const commonNameMap = new Map(
    Object.entries(raw.commonNames).map(([key, value]) => [key.toLowerCase(), value]),
  );

  const plants: Plant[] = [];
  const categories: Category[] = [];
  const unparsed: string[] = [];

  for (const category of raw.categories) {
    const meta = CATEGORY_META[category.name.toLowerCase()];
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
      const genus = groupKey.split(" ")[0] ?? "";
      const aliases = [
        ...(aliasByBotanical.get(groupKey) ?? []),
        ...(genus ? (aliasByBotanical.get(genus) ?? []) : []),
      ];
      const swatch = swatchFor(parsed.variant);

      plants.push({
        id: `${meta.slug}-${slug(parsed.botanical)}-${index + 1}`,
        code: `${meta.code}-${String(index + 1).padStart(3, "0")}`,
        name,
        botanical: parsed.botanical,
        ...(commonName ? { commonName } : {}),
        ...(parsed.variant ? { variant: parsed.variant } : {}),
        ...(swatch ? { swatch } : {}),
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

  if (new Set(categories.map((category) => category.slug)).size !== categories.length) {
    throw new Error("A category appears twice");
  }
  if (new Set(plants.map((plant) => plant.id)).size !== plants.length) {
    throw new Error("Duplicate plant ids generated");
  }

  // Groups: two or more plants with the same groupKey inside one category.
  const buckets = new Map<string, Plant[]>();
  for (const plant of plants) {
    const key = `${plant.category}::${plant.groupKey}`;
    const list = buckets.get(key) ?? [];
    list.push(plant);
    buckets.set(key, list);
  }

  const groups: PlantGroup[] = Array.from(buckets.entries())
    .filter(([, list]) => list.length > 1)
    .map(([key, list]) => {
      const first = list[0] as Plant;
      return {
        key,
        category: first.category,
        groupKey: first.groupKey,
        botanical: first.botanical,
        ...(first.commonName ? { commonName: first.commonName } : {}),
        plantIds: list.map((plant) => plant.id),
      };
    })
    .sort(
      (a, b) =>
        a.category.localeCompare(b.category) || a.botanical.localeCompare(b.botanical),
    );

  const groupKeyByPlant: Record<string, string> = {};
  for (const group of groups) {
    for (const id of group.plantIds) groupKeyByPlant[id] = group.key;
  }

  const native = plants.filter((plant) => plant.isNative);

  return {
    data: {
      plants,
      categories,
      groups,
      groupKeyByPlant,
      nativeLineCount: native.length,
      nativeSpeciesCount: new Set(native.map((plant) => key2(plant.botanical))).size,
    },
    unparsed,
    indigenousLines: nativeCategory.items.length,
  };
}
