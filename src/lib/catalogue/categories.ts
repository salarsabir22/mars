import type { CategorySlug } from "./types";

/**
 * The fixed categories, in catalogue order. "indoor-plants" is optional: the
 * site works with or without it, so it can ship before the dashboard has it. Their names, descriptions and
 * plants are live data; the set itself is part of the site's structure.
 */
export const CATEGORY_SLUGS: readonly CategorySlug[] = [
  "palms",
  "trees",
  "shrubs",
  "ground-covers",
  "climbers",
  "fruit-trees",
  "succulents",
  "grasses",
  "herbs",
  "shaped-plants",
  "aquatics",
  "seasonal",
  "indigenous-plants-of-uae",
  "indoor-plants",
];

/** Categories the catalogue may leave out. */
export const OPTIONAL_CATEGORY_SLUGS: ReadonlySet<CategorySlug> = new Set(["indoor-plants"]);
