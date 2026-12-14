import type { MetadataRoute } from "next";
import { routing } from "@/i18n/routing";
import { getCatalogue } from "@/lib/catalogue/server";
import { absoluteUrl } from "@/lib/metadata";

/** Every page in the set, in the order it appears in the drawing register. */
const PATHS = [
  { path: "/", priority: 1 },
  { path: "/catalogue", priority: 0.9 },
  { path: "/uae-native", priority: 0.8 },
  { path: "/services", priority: 0.7 },
  { path: "/trade", priority: 0.8 },
  { path: "/feature-plants", priority: 0.7 },
  { path: "/projects", priority: 0.6 },
  { path: "/about", priority: 0.6 },
  { path: "/contact", priority: 0.7 },
  { path: "/enquiry", priority: 0.6 },
] as const;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const catalogue = await getCatalogue();
  const lastModified = new Date();

  /* One page per species: the long tail of "Phoenix roebelenii Dubai". */
  const species = catalogue.species.map((entry) => ({
    url: absoluteUrl(routing.defaultLocale, `/catalogue/${entry.slug}`),
    lastModified,
    changeFrequency: "monthly" as const,
    priority: 0.5,
  }));

  const pages = PATHS.map((entry) => ({
    url: absoluteUrl(routing.defaultLocale, entry.path),
    lastModified,
    changeFrequency: "monthly" as const,
    priority: entry.priority,
  }));

  return [...pages, ...species];
}
