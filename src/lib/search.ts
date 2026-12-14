import MiniSearch from "minisearch";
import type { Category, Plant } from "@/lib/catalogue/types";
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

export type PlantSearch = {
  /**
   * Fuzzy, typo tolerant search across botanical name, common name, variant,
   * synonyms, category and schedule code. Ranked, de-duplicated and cached.
   */
  searchPlantsScored: (query: string) => ScoredMatch[];
  searchPlants: (query: string) => Plant[];
  searchPlantIds: (query: string) => string[];
  /** "Did you mean" suggestions for the zero results state. */
  suggestTerms: (query: string, limit?: number) => string[];
  getPlant: (id: string) => Plant | undefined;
};

/**
 * One index per catalogue. Built the first time a search runs, never mutated.
 * A few hundred small documents, so this costs a few milliseconds.
 */
export function createSearch(plants: Plant[], categories: Category[]): PlantSearch {
  const plantMap = new Map(plants.map((plant) => [plant.id, plant]));
  const scoreCache = new Map<string, ScoredMatch[]>();
  let index: MiniSearch<SearchDoc> | undefined;

  const searchIndex = () => {
    if (index) return index;
    const categoryName = new Map(
      categories.map((category) => [category.slug, category.name]),
    );
    index = new MiniSearch<SearchDoc>({
      idField: "id",
      fields: [
        "botanical",
        "commonName",
        "variant",
        "name",
        "category",
        "code",
        "synonyms",
      ],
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
    index.addAll(
      plants.map((plant) => ({
        id: plant.id,
        botanical: plant.botanical,
        commonName: plant.commonName ?? "",
        variant: plant.variant ?? "",
        name: plant.name,
        category: categoryName.get(plant.category) ?? plant.category,
        code: plant.code,
        synonyms: plant.synonyms.join(" "),
      })),
    );
    return index;
  };

  const runSearch = (term: string, weight: number): ScoredMatch[] =>
    searchIndex()
      .search(term, { combineWith: "AND" })
      .map((result) => ({ id: String(result.id), score: result.score * weight }));

  const searchPlantsScored = (query: string): ScoredMatch[] => {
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
      const loose = searchIndex().search(value, { combineWith: "OR" });
      for (const result of loose) {
        scores.set(String(result.id), result.score * 0.6);
      }
    }

    const ranked = Array.from(scores.entries())
      .map(([id, score]) => ({ id, score }))
      .sort((a, b) => b.score - a.score || a.id.localeCompare(b.id));

    scoreCache.set(value, ranked);
    return ranked;
  };

  return {
    searchPlantsScored,
    searchPlants: (query) =>
      searchPlantsScored(query)
        .map((match) => plantMap.get(match.id))
        .filter((plant): plant is Plant => Boolean(plant)),
    searchPlantIds: (query) => searchPlantsScored(query).map((match) => match.id),
    suggestTerms: (query, limit = 3) => {
      const value = normaliseQuery(query);
      if (!value) return [];
      try {
        return searchIndex()
          .autoSuggest(value, { fuzzy: 0.3 })
          .map((item) => item.suggestion)
          .filter((suggestion) => suggestion && suggestion !== value)
          .slice(0, limit);
      } catch {
        return [];
      }
    },
    getPlant: (id) => plantMap.get(id),
  };
}
