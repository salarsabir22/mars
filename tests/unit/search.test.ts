import { describe, expect, it } from "vitest";
import { searchPlants, suggestTerms } from "@/lib/search";

const names = (query: string, limit = 8) =>
  searchPlants(query)
    .slice(0, limit)
    .map((plant) => plant.botanical);

describe("search", () => {
  it("returns nothing for an empty query", () => {
    expect(searchPlants("")).toEqual([]);
    expect(searchPlants("   ")).toEqual([]);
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
    const first = searchPlants("PAL-001")[0];
    expect(first?.code).toBe("PAL-001");
  });

  it("ranks botanical matches above a merely similar name", () => {
    const results = searchPlants("washingtonia robusta");
    expect(results[0]?.botanical).toBe("Washingtonia robusta");
  });

  it("finds variants by colour word", () => {
    const results = searchPlants("hibiscus red");
    expect(results.length).toBeGreaterThan(0);
    expect(results[0]?.botanical).toBe("Hibiscus rosa-sinensis");
  });

  it("suggests terms for a misspelling", () => {
    expect(suggestTerms("phoenik").length).toBeGreaterThan(0);
  });
});
