import {
  PLANTS,
  CATEGORIES,
  GROUPS,
  GROUP_KEY_BY_PLANT,
  type Plant,
  type PlantGroup,
  type CategorySlug,
} from "@/data/plants.generated";

export * from "@/data/plants.generated";

export const plantById: ReadonlyMap<string, Plant> = new Map(
  PLANTS.map((plant) => [plant.id, plant]),
);

export const categoryBySlug = new Map(
  CATEGORIES.map((category) => [category.slug, category]),
);

export const groupByKey: ReadonlyMap<string, PlantGroup> = new Map(
  GROUPS.map((group) => [group.key, group]),
);

/** The variant group a plant belongs to, if its group has two or more members. */
export function groupOf(plant: Plant): PlantGroup | undefined {
  const key = GROUP_KEY_BY_PLANT[plant.id];
  return key ? groupByKey.get(key) : undefined;
}

export function plantsInGroup(group: PlantGroup): Plant[] {
  return group.plantIds
    .map((id) => plantById.get(id))
    .filter((plant): plant is Plant => Boolean(plant));
}

export function plantsInCategory(slug: CategorySlug): Plant[] {
  return PLANTS.filter((plant) => plant.category === slug);
}

export const NATIVE_PLANTS: Plant[] = PLANTS.filter((plant) => plant.isNative);

/** Category counts as shown in the filters rail and the home page index. */
export const CATEGORY_COUNTS: Record<string, number> = Object.fromEntries(
  CATEGORIES.map((category) => [category.slug, category.count]),
);
