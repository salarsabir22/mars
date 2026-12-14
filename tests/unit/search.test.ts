import { describe, expect, it } from "vitest";
import { testCatalogue } from "../support/catalogue";

const catalogue = testCatalogue();

const names = (query: string, limit = 8) =>
  catalogue
    .searchPlants(query)
    .slice(0, limit)
    .map((plant) => plant.botanical);

describe("search", () => {
  it("returns nothing for an empty query", () => {
    expect(catalogue.searchPlants("")).toEqual([]);
    expect(catalogue.searchPlants("   ")).toEqual([]);
  });

  it("resolves ghaf to Prosopis cineraria", () => {
    expect(names("ghaf")[0]).toBe("Prosopis cineraria");
  });

  it("resolves date palm", () => {
    expect(names("date palm", 20)).toContain("Phoenix dactylifera");
  });

  it("survives the bouganvilla typo", () => {
    const results = names("bouganvilla", 20);
    expect(results.some((name) => name.startsWith("Bougainvillea"))).toBe(true);
  });

  it("resolves yellow bells to Tecoma stans", () => {
    expect(names("yellow bells")[0]).toBe("Tecoma stans");
  });

  it("finds a plant by its schedule code", () => {
    const first = catalogue.searchPlants("PAL-001")[0];
    expect(first?.code).toBe("PAL-001");
  });

  it("ranks botanical matches above a merely similar name", () => {
    const results = catalogue.searchPlants("washingtonia robusta");
    expect(results[0]?.botanical).toBe("Washingtonia robusta");
  });

  it("finds variants by colour word", () => {
    const results = catalogue.searchPlants("hibiscus red");
    expect(results.length).toBeGreaterThan(0);
    expect(results[0]?.botanical).toBe("Hibiscus rosa-sinensis");
  });

  it("suggests terms for a misspelling", () => {
    expect(catalogue.suggestTerms("phoenik").length).toBeGreaterThan(0);
  });
});
