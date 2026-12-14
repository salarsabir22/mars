/**
 * A URL-safe key for one species. The common name in brackets is dropped, so
 * "Ficus carica (Fig)" and "Ficus carica" are the same page, and an apostrophe
 * is dropped rather than turned into a dash ("Date Palm 'Barhee'").
 *
 * Lives on its own so the catalogue can link to a species page without pulling
 * the built species index into the browser bundle.
 */
export function speciesSlug(botanical: string): string {
  return botanical
    .replace(/\s*\([^)]*\)\s*/g, " ")
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/['\u2019]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}
