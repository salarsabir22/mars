import { readFileSync } from "node:fs";
import { join } from "node:path";
import { createCatalogue, type Catalogue } from "@/lib/catalogue/catalogue";
import { transformCatalogue } from "@/lib/catalogue/transform";
import type { RawCatalogue } from "@/lib/catalogue/types";

/**
 * Tests run against the dashboard's seed data, the same file `migrate --seed`
 * loads, so they exercise the real catalogue without the website shipping a
 * copy of it.
 */
export const SEED_PATH = join(
  process.cwd(),
  "..",
  "dashboard",
  "database",
  "data",
  "plants.raw.json",
);

/** A fresh copy each call, safe to edit. */
export function seedRaw(): RawCatalogue {
  return JSON.parse(readFileSync(SEED_PATH, "utf8")) as RawCatalogue;
}

let catalogue: Catalogue | undefined;

/** The seed catalogue as the dashboard would serve it, parsed once. */
export function testCatalogue(): Catalogue {
  catalogue ??= createCatalogue(transformCatalogue(seedRaw()).data);
  return catalogue;
}
