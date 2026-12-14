import { cache } from "react";
import { createCatalogue, type Catalogue } from "./catalogue";
import { transformCatalogue } from "./transform";
import type { CatalogueData, RawCatalogue } from "./types";

/** Cache tag on the dashboard fetch; the dashboard's Publish button expires it. */
export const CATALOGUE_TAG = "catalogue";

/**
 * Pages re-check the catalogue at most this often even if a publish
 * notification is missed. Publishing refreshes them straight away.
 */
export const CATALOGUE_REVALIDATE_SECONDS = 3600;

let last: { json: string; data: CatalogueData } | undefined;

export class CatalogueUnavailableError extends Error {
  override name = "CatalogueUnavailableError";
}

async function loadCatalogueData(): Promise<CatalogueData> {
  const url = process.env.DASHBOARD_URL?.trim();
  const key = process.env.DASHBOARD_API_KEY?.trim();
  if (!url || !key) {
    throw new CatalogueUnavailableError(
      "DASHBOARD_URL and DASHBOARD_API_KEY must be set: the plant catalogue comes from the MARS dashboard.",
    );
  }

  try {
    const response = await fetch(new URL("/api/catalogue", url), {
      headers: { "X-Api-Key": key, Accept: "application/json" },
      next: { revalidate: CATALOGUE_REVALIDATE_SECONDS, tags: [CATALOGUE_TAG] },
      signal: AbortSignal.timeout(8_000),
    });
    if (!response.ok) throw new Error(`dashboard answered ${response.status}`);
    const json = await response.text();

    // Parsing is pure, so the same published catalogue is only parsed once.
    if (last?.json === json) return last.data;
    const { data } = transformCatalogue(JSON.parse(json) as RawCatalogue);
    last = { json, data };
    return data;
  } catch (error) {
    const reason = error instanceof Error ? error.message : String(error);
    if (last) {
      console.error("Dashboard catalogue unavailable, serving the last copy:", reason);
      return last.data;
    }
    // No copy yet: fail loudly. A failed build stops a site without plants
    // going live, and a failed revalidation keeps the previous page online.
    throw new CatalogueUnavailableError(`Dashboard catalogue unavailable: ${reason}`, {
      cause: error,
    });
  }
}

/**
 * The live catalogue for server components, route handlers and metadata.
 * It only ever comes from the MARS dashboard (DASHBOARD_URL, DASHBOARD_API_KEY):
 * the website ships no product data of its own. If the dashboard is down, the
 * last copy this server loaded is used; with none, this throws.
 */
export const getCatalogue = cache(async (): Promise<Catalogue> =>
  createCatalogue(await loadCatalogueData()),
);
