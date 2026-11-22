import MiniSearch from "minisearch";
import { CATEGORIES, PLANTS, type Plant } from "@/data/plants.generated";
import { SYNONYMS, normaliseQuery } from "@/data/synonyms";

type SearchDoc = {
  id: string;
  botanical: string;
  commonName: string;
  variant: string;
  name: string;
  category: string;
  code: string;
  synonyms: string;
};

const categoryName = new Map(
  CATEGORIES.map((category) => [category.slug, category.name]),
);

const documents: SearchDoc[] = PLANTS.map((plant) => ({
  id: plant.id,
  botanical: plant.botanical,
  commonName: plant.commonName ?? "",
  variant: plant.variant ?? "",
  name: plant.name,
  category: categoryName.get(plant.category) ?? plant.category,
  code: plant.code,
  synonyms: plant.synonyms.join(" "),
}));

/**
 * One index for the whole app. Built on first import, never rebuilt, never
 * mutated. 593 small documents, so this costs a few milliseconds once.
 */
export const searchIndex = new MiniSearch<SearchDoc>({
  idField: "id",
  fields: ["botanical", "commonName", "variant", "name", "category", "code", "synonyms"],
  storeFields: ["id"],
  searchOptions: {
    boost: {
      botanical: 3,
      commonName: 2.4,
      synonyms: 2,
      variant: 1.6,
      code: 4,
      name: 1.2,
      category: 0.8,
    },
    fuzzy: 0.25,
    prefix: true,
  },
});

searchIndex.addAll(documents);

const plantMap = new Map(PLANTS.map((plant) => [plant.id, plant]));

/** Aliases the query resolves to, e.g. "ghaf" -> ["Prosopis cineraria"]. */
export function expandQuery(query: string): string[] {
  const value = normaliseQuery(query);
  if (!value) return [];
  const direct = SYNONYMS[value];
  if (direct) return direct;
  const firstWord = value.split(" ")[0] ?? "";
  const head = SYNONYMS[firstWord];
  if (head && value.length > firstWord.length) {
    return head.map((target) =>
      `${target} ${value.slice(firstWord.length).trim()}`.trim(),
    );
  }
  return [];
}

export type ScoredMatch = { id: string; score: number };

const scoreCache = new Map<string, ScoredMatch[]>();

function runSearch(term: string, weight: number): ScoredMatch[] {
  const results = searchIndex.search(term, { combineWith: "AND" });
  return results.map((result) => ({
    id: String(result.id),
    score: result.score * weight,
  }));
}

/**
 * Fuzzy, typo tolerant search across botanical name, common name, variant,
 * synonyms, category and schedule code. Results are ranked, de-duplicated and
 * cached per query string.
 */
export function searchPlantsScored(query: string): ScoredMatch[] {
  const value = normaliseQuery(query);
  if (!value) return [];
  const cached = scoreCache.get(value);
  if (cached) return cached;

  const scores = new Map<string, number>();
  const collect = (matches: ScoredMatch[]) => {
    for (const match of matches) {
      scores.set(match.id, (scores.get(match.id) ?? 0) + match.score);
    }
  };

  collect(runSearch(value, 1));
  for (const alias of expandQuery(value)) {
    collect(runSearch(alias, 0.9));
  }

  // Multi-word queries can be too strict; fall back to OR so one stray word
  // does not wipe out an otherwise obvious match.
  if (scores.size === 0 && value.includes(" ")) {
    const loose = searchIndex.search(value, { combineWith: "OR" });
    for (const result of loose) {
      scores.set(String(result.id), result.score * 0.6);
    }
  }

  const ranked = Array.from(scores.entries())
    .map(([id, score]) => ({ id, score }))
    .sort((a, b) => b.score - a.score || a.id.localeCompare(b.id));

  scoreCache.set(value, ranked);
  return ranked;
}

export function searchPlants(query: string): Plant[] {
  return searchPlantsScored(query)
    .map((match) => plantMap.get(match.id))
    .filter((plant): plant is Plant => Boolean(plant));
}

export function searchPlantIds(query: string): string[] {
  return searchPlantsScored(query).map((match) => match.id);
}

/** "Did you mean" suggestions for the zero results state. */
export function suggestTerms(query: string, limit = 3): string[] {
  const value = normaliseQuery(query);
  if (!value) return [];
  try {
    const suggestions = searchIndex.autoSuggest(value, { fuzzy: 0.3 });
    return suggestions
      .map((item) => item.suggestion)
      .filter((suggestion) => suggestion && suggestion !== value)
      .slice(0, limit);
  } catch {
    return [];
  }
}

export function getPlant(id: string): Plant | undefined {
  return plantMap.get(id);
}
