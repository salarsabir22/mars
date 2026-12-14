/**
 * Shapes of the plant catalogue. The 13 categories are fixed (the site's pages
 * and filters are built around them); the plants inside them are live data
 * from the MARS dashboard, with data/plants.raw.json as the built-in fallback.
 */

export type CategorySlug =
  | "palms"
  | "trees"
  | "shrubs"
  | "ground-covers"
  | "climbers"
  | "fruit-trees"
  | "succulents"
  | "grasses"
  | "herbs"
  | "shaped-plants"
  | "aquatics"
  | "seasonal"
  | "indigenous-plants-of-uae"
  | "indoor-plants";

export type SpecType = "palm" | "tree" | "shrub" | "groundcover" | "other";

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

/** The catalogue as the dashboard API and data/plants.raw.json store it. */
export type RawCatalogue = {
  categories: Array<{ name: string; description: string; items: string[] }>;
  commonNames: Record<string, string>;
};

/** The parsed catalogue: plain data, so it can be sent to the browser. */
export type CatalogueData = {
  plants: Plant[];
  categories: Category[];
  groups: PlantGroup[];
  groupKeyByPlant: Record<string, string>;
  /** Native lines across every category, e.g. Acacia arabica in Trees and Shrubs. */
  nativeLineCount: number;
  /** Distinct native species, counted by the two-word botanical key. */
  nativeSpeciesCount: number;
};
