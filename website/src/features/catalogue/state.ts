import type { Catalogue } from "@/lib/catalogue/catalogue";
import { CATEGORY_SLUGS } from "@/lib/catalogue/categories";
import type { CategorySlug, Plant, PlantGroup, SpecType } from "@/lib/catalogue/types";

/** What the row builders read from the live catalogue. */
export type RowSource = Pick<
  Catalogue,
  "plants" | "groupKeyOf" | "groupByKey" | "searchPlantIds"
>;

export type SortKey = "az" | "common" | "native";
export type ViewMode = "table" | "cards";
export type Density = "comfortable" | "compact";
export type TypeFilter = "all" | "structural" | "soft" | "other";

/** Rows per page, for both views. Two columns of cards and 24 table lines. */
export const PAGE_SIZE = 24;

export type Filters = {
  q: string;
  cats: CategorySlug[];
  native: boolean;
  type: TypeFilter;
  group: boolean;
  only: boolean;
  sort: SortKey;
  view: ViewMode;
  density: Density;
  page: number;
  /** A to Z index: one capital letter, or "" for every letter. */
  letter: string;
};

export const ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");

export const DEFAULT_FILTERS: Filters = {
  q: "",
  cats: [],
  native: false,
  type: "all",
  group: true,
  only: false,
  sort: "az",
  view: "cards",
  density: "comfortable",
  page: 1,
  letter: "",
};

export { CATEGORY_SLUGS };

const CATEGORY_SET = new Set<string>(CATEGORY_SLUGS);

/* ------------------------------------------------------------------ */
/* URL state                                                           */
/* ------------------------------------------------------------------ */

function firstValue(params: URLSearchParams, key: string): string | null {
  const value = params.get(key);
  return value === null || value.trim() === "" ? null : value.trim();
}

export function parseFilters(params: URLSearchParams): Filters {
  const cats = (firstValue(params, "cat") ?? "")
    .split(",")
    .map((slug) => slug.trim())
    .filter((slug): slug is CategorySlug => CATEGORY_SET.has(slug));

  const native = firstValue(params, "native");
  const group = firstValue(params, "group");
  const only = firstValue(params, "only");
  const type = firstValue(params, "type");
  const sort = firstValue(params, "sort");
  const page = Number.parseInt(firstValue(params, "page") ?? "1", 10);
  const letter = (firstValue(params, "letter") ?? "").toUpperCase();

  return {
    q: firstValue(params, "q") ?? "",
    cats: Array.from(new Set(cats)),
    native: native === "1" || native === "true",
    type: type === "structural" || type === "soft" || type === "other" ? type : "all",
    group: group === null ? true : !(group === "0" || group === "false"),
    only: only === "1" || only === "true",
    sort: sort === "common" || sort === "native" ? sort : "az",
    view: firstValue(params, "view") === "table" ? "table" : "cards",
    density: firstValue(params, "density") === "compact" ? "compact" : "comfortable",
    page: Number.isFinite(page) && page > 0 ? page : 1,
    letter: ALPHABET.includes(letter) ? letter : "",
  };
}

/**
 * Only values that differ from the default are written, so a clean catalogue
 * is a clean URL and any shared link reproduces exactly what was on screen.
 */
export function toSearchParams(filters: Filters): URLSearchParams {
  const params = new URLSearchParams();
  if (filters.q.trim()) params.set("q", filters.q.trim());
  if (filters.cats.length) params.set("cat", filters.cats.join(","));
  if (filters.native) params.set("native", "1");
  if (filters.type !== DEFAULT_FILTERS.type) params.set("type", filters.type);
  if (!filters.group) params.set("group", "0");
  if (filters.only) params.set("only", "1");
  if (filters.sort !== DEFAULT_FILTERS.sort) params.set("sort", filters.sort);
  if (filters.view !== DEFAULT_FILTERS.view) params.set("view", filters.view);
  if (filters.density !== DEFAULT_FILTERS.density) params.set("density", filters.density);
  if (filters.letter) params.set("letter", filters.letter);
  if (filters.page > 1) params.set("page", String(filters.page));
  return params;
}

/** How many pages a result list needs. Always at least one. */
export function pageCount(rows: number): number {
  return Math.max(1, Math.ceil(rows / PAGE_SIZE));
}

/**
 * Page numbers to show: the first, the last and the current page with one on
 * either side. "gap" stands for the elided run in between.
 */
export function pageWindow(page: number, pages: number): Array<number | "gap"> {
  if (pages <= 7) return Array.from({ length: pages }, (_, index) => index + 1);

  const shown = new Set([1, pages, page - 1, page, page + 1]);
  const numbers = Array.from(shown)
    .filter((value) => value >= 1 && value <= pages)
    .sort((a, b) => a - b);

  const result: Array<number | "gap"> = [];
  let previous = 0;
  for (const value of numbers) {
    if (value - previous > 1) result.push("gap");
    result.push(value);
    previous = value;
  }
  return result;
}

/* ------------------------------------------------------------------ */
/* Filtering                                                           */
/* ------------------------------------------------------------------ */

export function typeOf(specType: SpecType): Exclude<TypeFilter, "all"> {
  if (specType === "palm" || specType === "tree") return "structural";
  if (specType === "shrub" || specType === "groundcover") return "soft";
  return "other";
}

type FilterContext = {
  scores?: Map<string, number>;
  enquiryIds?: ReadonlySet<string>;
};

function passes(
  plant: Plant,
  filters: Filters,
  { scores, enquiryIds }: FilterContext,
  ignore?: "cats" | "type",
): boolean {
  if (filters.q.trim()) {
    if (!scores || !scores.has(plant.id)) return false;
  }
  if (
    ignore !== "cats" &&
    filters.cats.length &&
    !filters.cats.includes(plant.category)
  ) {
    return false;
  }
  if (filters.native && !plant.isNative) return false;
  if (
    ignore !== "type" &&
    filters.type !== "all" &&
    typeOf(plant.specType) !== filters.type
  ) {
    return false;
  }
  if (filters.only && !enquiryIds?.has(plant.id)) return false;
  return true;
}

function scoreMap(source: RowSource, query: string): Map<string, number> | undefined {
  if (!query.trim()) return undefined;
  const ids = source.searchPlantIds(query);
  const map = new Map<string, number>();
  ids.forEach((id, index) => map.set(id, ids.length - index));
  return map;
}

/* ------------------------------------------------------------------ */
/* Rows                                                                */
/* ------------------------------------------------------------------ */

type RowBase = {
  key: string;
  botanical: string;
  commonName?: string;
  isNative: boolean;
  score: number;
};

export type PlantRow = RowBase & { kind: "plant"; plant: Plant };

export type GroupRow = RowBase & {
  kind: "group";
  group: PlantGroup;
  plants: Plant[];
};

export type Row = PlantRow | GroupRow;

const collator = new Intl.Collator("en", { sensitivity: "base", numeric: true });

function rank(row: Row): number {
  return row.score;
}

function sortRows(rows: Row[], filters: Filters): Row[] {
  const sorted = [...rows];
  const relevance = Boolean(filters.q.trim()) && filters.sort === "az";

  if (relevance) {
    sorted.sort(
      (a, b) => rank(b) - rank(a) || collator.compare(a.botanical, b.botanical),
    );
    return sorted;
  }

  switch (filters.sort) {
    case "common":
      sorted.sort(
        (a, b) =>
          collator.compare(a.commonName ?? a.botanical, b.commonName ?? b.botanical) ||
          collator.compare(a.botanical, b.botanical),
      );
      break;
    case "native":
      sorted.sort(
        (a, b) =>
          Number(b.isNative) - Number(a.isNative) ||
          collator.compare(a.botanical, b.botanical),
      );
      break;
    default:
      sorted.sort((a, b) => collator.compare(a.botanical, b.botanical));
  }
  return sorted;
}

/**
 * The letter a row files under in the A to Z index: the name the list is
 * sorted by, so the index and the order on screen always agree.
 */
export function rowLetter(row: Pick<RowBase, "botanical" | "commonName">, sort: SortKey) {
  const name = sort === "common" ? (row.commonName ?? row.botanical) : row.botanical;
  const first = name
    .trim()
    .charAt(0)
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toUpperCase();
  return ALPHABET.includes(first) ? first : "#";
}

/** Rows per letter, so the index can dim letters with nothing behind them. */
function countLetters(rows: Row[], sort: SortKey): Map<string, number> {
  const counts = new Map<string, number>();
  for (const row of rows) {
    const letter = rowLetter(row, sort);
    counts.set(letter, (counts.get(letter) ?? 0) + 1);
  }
  return counts;
}

function finish(
  rows: Row[],
  filters: Filters,
  shown: number,
  total: number,
): BuildResult {
  const letterCounts = countLetters(rows, filters.sort);
  const visible = filters.letter
    ? rows.filter((row) => rowLetter(row, filters.sort) === filters.letter)
    : rows;
  return {
    rows: sortRows(visible, filters),
    letterCounts,
    shown,
    total,
  };
}

export type BuildResult = {
  rows: Row[];
  /** Rows per initial letter under every filter except the letter itself. */
  letterCounts: Map<string, number>;
  /** Plant lines visible, counting plants inside collapsed groups. */
  shown: number;
  total: number;
};

export function buildRows(
  source: RowSource,
  filters: Filters,
  enquiryIds?: ReadonlySet<string>,
): BuildResult {
  const scores = scoreMap(source, filters.q);
  const context: FilterContext = { scores, enquiryIds };

  const matched = source.plants.filter((plant) => passes(plant, filters, context));
  const grouping = filters.group && !filters.q.trim();
  const rows: Row[] = [];

  if (!grouping) {
    for (const plant of matched) {
      rows.push({
        kind: "plant",
        key: plant.id,
        plant,
        botanical: plant.botanical,
        ...(plant.commonName ? { commonName: plant.commonName } : {}),
        isNative: plant.isNative,
        score: scores?.get(plant.id) ?? 0,
      });
    }
    return finish(rows, filters, matched.length, source.plants.length);
  }

  const buckets = new Map<string, Plant[]>();
  for (const plant of matched) {
    // Species the catalogue lists under two categories are one plant to the
    // buyer. Bucket by botanical name so the all-plants view never shows the
    // same name twice.
    const key = plant.botanical.toLowerCase();
    const bucket = buckets.get(key);
    if (bucket) bucket.push(plant);
    else buckets.set(key, [plant]);
  }

  for (const [, plants] of buckets) {
    const first = plants[0];
    if (!first) continue;

    const groupKey = plants
      .map((plant) => source.groupKeyOf(plant.id))
      .find((value) => value !== undefined);
    const group = groupKey ? source.groupByKey.get(groupKey) : undefined;

    if (!group || plants.length < 2) {
      rows.push({
        kind: "plant",
        key: first.id,
        plant: first,
        botanical: first.botanical,
        ...(first.commonName ? { commonName: first.commonName } : {}),
        isNative: first.isNative,
        score: scores?.get(first.id) ?? 0,
      });
      continue;
    }

    rows.push({
      kind: "group",
      key: group.key,
      group,
      plants,
      botanical: group.botanical,
      ...(group.commonName ? { commonName: group.commonName } : {}),
      isNative: plants.some((plant) => plant.isNative),
      score: Math.max(...plants.map((plant) => scores?.get(plant.id) ?? 0)),
    });
  }

  return finish(rows, filters, matched.length, source.plants.length);
}

/** How many lines match each category, ignoring the category filter itself. */
export function categoryFacets(
  source: RowSource,
  filters: Filters,
  enquiryIds?: ReadonlySet<string>,
) {
  const scores = scoreMap(source, filters.q);
  const context: FilterContext = { scores, enquiryIds };
  const counts = new Map<CategorySlug, number>();
  for (const plant of source.plants) {
    if (!passes(plant, filters, context, "cats")) continue;
    counts.set(plant.category, (counts.get(plant.category) ?? 0) + 1);
  }
  return counts;
}

export function typeFacets(
  source: RowSource,
  filters: Filters,
  enquiryIds?: ReadonlySet<string>,
) {
  const scores = scoreMap(source, filters.q);
  const context: FilterContext = { scores, enquiryIds };
  const counts: Record<Exclude<TypeFilter, "all">, number> = {
    structural: 0,
    soft: 0,
    other: 0,
  };
  for (const plant of source.plants) {
    if (!passes(plant, filters, context, "type")) continue;
    counts[typeOf(plant.specType)] += 1;
  }
  return counts;
}

export const TYPE_ORDER: Exclude<TypeFilter, "all">[] = ["structural", "soft", "other"];

export function activeFilterCount(filters: Filters): number {
  let count = 0;
  if (filters.q.trim()) count += 1;
  count += filters.cats.length;
  if (filters.native) count += 1;
  if (filters.type !== "all") count += 1;
  if (!filters.group) count += 1;
  if (filters.only) count += 1;
  if (filters.letter) count += 1;
  return count;
}
