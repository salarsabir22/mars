import type { Category, CategorySlug, Plant, SpecType } from "@/lib/catalogue/types";
import { speciesSlug } from "@/lib/species-slug";

export { speciesSlug };

/**
 * One species, as a buyer reads the catalogue: the botanical name, the lines
 * that carry it, and the categories it is filed under. Two spellings of the
 * same species ("Rosmarinus officinalis" and its bracketed form) merge into a
 * single entry because they share a slug.
 */
export type Species = {
  slug: string;
  /** Shortest spelling, which is the one the catalogue shows first. */
  botanical: string;
  /** Every spelling in the catalogue, primary first. */
  names: string[];
  commonName?: string;
  category: CategorySlug;
  categories: CategorySlug[];
  plants: Plant[];
  isNative: boolean;
  specType: SpecType;
  /** Spellings a buyer might type, from the catalogue's search data. */
  synonyms: string[];
};

export type SpeciesIndex = {
  species: Species[];
  speciesBySlug: ReadonlyMap<string, Species>;
  /** One page per species, for every line in the catalogue. */
  speciesCount: number;
  speciesOfPlant: (plant: Plant) => Species | undefined;
  /** Catalogue neighbours, in the same A to Z the list uses. */
  speciesNeighbours: (species: Species) => { previous?: Species; next?: Species };
  /** Other species filed under the same category, alphabetically. */
  moreInCategory: (species: Species, limit?: number) => Species[];
};

const collator = new Intl.Collator("en", { sensitivity: "base", numeric: true });

type Draft = { names: string[]; plants: Plant[] };

export function buildSpecies(plants: Plant[], categories: Category[]): SpeciesIndex {
  const categoryOrder = new Map(categories.map((category, index) => [category.slug, index]));

  const drafts = new Map<string, Draft>();
  for (const plant of plants) {
    const slug = speciesSlug(plant.botanical);
    const draft = drafts.get(slug);
    if (draft) {
      draft.plants.push(plant);
      if (!draft.names.includes(plant.botanical)) draft.names.push(plant.botanical);
    } else {
      drafts.set(slug, { names: [plant.botanical], plants: [plant] });
    }
  }

  const species: Species[] = Array.from(drafts.entries())
    .map(([slug, draft]) => {
      const names = [...draft.names].sort(
        (a, b) => a.length - b.length || collator.compare(a, b),
      );
      const botanical = names[0] ?? draft.plants[0]?.botanical ?? slug;
      const first = draft.plants[0];
      if (!first) throw new Error(`Species ${slug} has no plant lines`);

      const filed = Array.from(new Set(draft.plants.map((plant) => plant.category))).sort(
        (a, b) => (categoryOrder.get(a) ?? 0) - (categoryOrder.get(b) ?? 0),
      );

      const lowerNames = new Set(names.map((name) => name.toLowerCase()));
      const synonyms = Array.from(
        new Set(draft.plants.flatMap((plant) => plant.synonyms)),
      ).filter((synonym) => !lowerNames.has(synonym.toLowerCase()));

      const commonName = draft.plants.find((plant) => plant.commonName)?.commonName;

      return {
        slug,
        botanical,
        names,
        ...(commonName ? { commonName } : {}),
        category: filed[0] ?? first.category,
        categories: filed,
        plants: draft.plants,
        isNative: draft.plants.some((plant) => plant.isNative),
        specType: first.specType,
        synonyms,
      };
    })
    .sort((a, b) => collator.compare(a.botanical, b.botanical));

  const speciesBySlug: ReadonlyMap<string, Species> = new Map(
    species.map((entry) => [entry.slug, entry]),
  );
  const indexBySlug: ReadonlyMap<string, number> = new Map(
    species.map((entry, index) => [entry.slug, index]),
  );

  return {
    species,
    speciesBySlug,
    speciesCount: species.length,
    speciesOfPlant: (plant) => speciesBySlug.get(speciesSlug(plant.botanical)),
    speciesNeighbours: (entry) => {
      const index = indexBySlug.get(entry.slug);
      if (index === undefined) return {};
      const previous = species[index - 1];
      const next = species[index + 1];
      return { ...(previous ? { previous } : {}), ...(next ? { next } : {}) };
    },
    moreInCategory: (entry, limit = 6) =>
      species
        .filter(
          (candidate) =>
            candidate.slug !== entry.slug && candidate.category === entry.category,
        )
        .slice(0, limit),
  };
}
