import {
  CATEGORIES,
  PLANTS,
  type CategorySlug,
  type Plant,
  type SpecType,
} from "@/data/plants.generated";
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

const collator = new Intl.Collator("en", { sensitivity: "base", numeric: true });
const CATEGORY_ORDER = new Map(CATEGORIES.map((category, index) => [category.slug, index]));

type Draft = { names: string[]; plants: Plant[] };

const drafts = new Map<string, Draft>();
for (const plant of PLANTS) {
  const slug = speciesSlug(plant.botanical);
  const draft = drafts.get(slug);
  if (draft) {
    draft.plants.push(plant);
    if (!draft.names.includes(plant.botanical)) draft.names.push(plant.botanical);
  } else {
    drafts.set(slug, { names: [plant.botanical], plants: [plant] });
  }
}

export const SPECIES: Species[] = Array.from(drafts.entries())
  .map(([slug, draft]) => {
    const names = [...draft.names].sort(
      (a, b) => a.length - b.length || collator.compare(a, b),
    );
    const botanical = names[0] ?? draft.plants[0]?.botanical ?? slug;
    const first = draft.plants[0];
    if (!first) throw new Error(`Species ${slug} has no plant lines`);

    const categories = Array.from(new Set(draft.plants.map((plant) => plant.category))).sort(
      (a, b) => (CATEGORY_ORDER.get(a) ?? 0) - (CATEGORY_ORDER.get(b) ?? 0),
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
      category: categories[0] ?? first.category,
      categories,
      plants: draft.plants,
      isNative: draft.plants.some((plant) => plant.isNative),
      specType: first.specType,
      synonyms,
    };
  })
  .sort((a, b) => collator.compare(a.botanical, b.botanical));

export const speciesBySlug: ReadonlyMap<string, Species> = new Map(
  SPECIES.map((species) => [species.slug, species]),
);

/** One page per species, for every line in the catalogue. */
export const SPECIES_COUNT = SPECIES.length;

const indexBySlug: ReadonlyMap<string, number> = new Map(
  SPECIES.map((species, index) => [species.slug, index]),
);

export function speciesOfPlant(plant: Plant): Species | undefined {
  return speciesBySlug.get(speciesSlug(plant.botanical));
}

/** Catalogue neighbours, in the same A to Z the list uses. */
export function speciesNeighbours(species: Species): {
  previous?: Species;
  next?: Species;
} {
  const index = indexBySlug.get(species.slug);
  if (index === undefined) return {};
  return {
    ...(SPECIES[index - 1] ? { previous: SPECIES[index - 1] } : {}),
    ...(SPECIES[index + 1] ? { next: SPECIES[index + 1] } : {}),
  };
}

/** Other species filed under the same category, alphabetically. */
export function moreInCategory(species: Species, limit = 6): Species[] {
  return SPECIES.filter(
    (candidate) =>
      candidate.slug !== species.slug && candidate.category === species.category,
  ).slice(0, limit);
}
