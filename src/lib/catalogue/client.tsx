"use client";

import { createContext, useContext, type ReactNode } from "react";
import { createCatalogue, type Catalogue } from "./catalogue";
import type { CatalogueData } from "./types";

const CatalogueContext = createContext<CatalogueData | null>(null);

/** Hands the server's live catalogue to every client component below it. */
export function CatalogueProvider({
  data,
  children,
}: {
  data: CatalogueData;
  children: ReactNode;
}) {
  return <CatalogueContext.Provider value={data}>{children}</CatalogueContext.Provider>;
}

/** The live catalogue in client components. Built once per catalogue version. */
export function useCatalogue(): Catalogue {
  const data = useContext(CatalogueContext);
  if (!data) throw new Error("useCatalogue must be used inside <CatalogueProvider>");
  return createCatalogue(data);
}
