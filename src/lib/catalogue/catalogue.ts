import { buildNative, type NativeIndex } from "@/data/native-groups";
import { buildSpecies, type SpeciesIndex } from "@/data/species";
import { createSearch, type PlantSearch } from "@/lib/search";
import type { CatalogueData, Category, CategorySlug, Plant, PlantGroup } from "./types";

/**
 * Everything the site reads about the plants, derived from one CatalogueData.
 * Server components get it from `getCatalogue()`, client components from
 * `useCatalogue()`. Both build it with this function, so the two always agree.
 */
export type Catalogue = SpeciesIndex &
  NativeIndex &
  PlantSearch & {
    /** The plain data this was built from, for handing to the browser. */
    data: CatalogueData;
    plants: Plant[];
    categories: Category[];
    groups: PlantGroup[];
    plantCount: number;
    categoryCount: number;
    nativeLineCount: number;
    nativeSpeciesCount: number;
    plantById: ReadonlyMap<string, Plant>;
    categoryBySlug: ReadonlyMap<CategorySlug, Category>;
    groupByKey: ReadonlyMap<string, PlantGroup>;
    /** The variant group key a plant belongs to, if any. */
    groupKeyOf: (plantId: string) => string | undefined;
    /** The variant group a plant belongs to, if its group has two or more members. */
    groupOf: (plant: Plant) => PlantGroup | undefined;
    plantsInGroup: (group: PlantGroup) => Plant[];
    plantsInCategory: (slug: CategorySlug) => Plant[];
  };

const built = new WeakMap<CatalogueData, Catalogue>();

export function createCatalogue(data: CatalogueData): Catalogue {
  const cached = built.get(data);
  if (cached) return cached;

  const plantById: ReadonlyMap<string, Plant> = new Map(
    data.plants.map((plant) => [plant.id, plant]),
  );
  const groupByKey: ReadonlyMap<string, PlantGroup> = new Map(
    data.groups.map((group) => [group.key, group]),
  );
  const groupKeyOf = (plantId: string) => data.groupKeyByPlant[plantId];

  const catalogue: Catalogue = {
    ...buildSpecies(data.plants, data.categories),
    ...buildNative(data.plants),
    ...createSearch(data.plants, data.categories),
    data,
    plants: data.plants,
    categories: data.categories,
    groups: data.groups,
    plantCount: data.plants.length,
    categoryCount: data.categories.length,
    nativeLineCount: data.nativeLineCount,
    nativeSpeciesCount: data.nativeSpeciesCount,
    plantById,
    categoryBySlug: new Map(data.categories.map((category) => [category.slug, category])),
    groupByKey,
    groupKeyOf,
    groupOf: (plant) => {
      const key = groupKeyOf(plant.id);
      return key ? groupByKey.get(key) : undefined;
    },
    plantsInGroup: (group) =>
      group.plantIds
        .map((id) => plantById.get(id))
        .filter((plant): plant is Plant => Boolean(plant)),
    plantsInCategory: (slug) => data.plants.filter((plant) => plant.category === slug),
  };

  built.set(data, catalogue);
  return catalogue;
}
