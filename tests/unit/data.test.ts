import { describe, expect, it } from "vitest";
import { testCatalogue } from "../support/catalogue";

const catalogue = testCatalogue();

describe("catalogue data", () => {
  it("has 593 plant lines in 13 categories", () => {
    expect(catalogue.plantCount).toBe(593);
    expect(catalogue.plants).toHaveLength(593);
    expect(catalogue.categories).toHaveLength(13);
    expect(
      catalogue.categories.reduce((total, category) => total + category.count, 0),
    ).toBe(593);
  });

  it("gives every plant a unique id and a unique schedule code", () => {
    expect(new Set(catalogue.plants.map((plant) => plant.id)).size).toBe(593);
    expect(new Set(catalogue.plants.map((plant) => plant.code)).size).toBe(593);
    expect(catalogue.plants.filter((plant) => plant.category === "palms")[0]?.code).toBe(
      "PAL-001",
    );
    expect(
      catalogue.plants.filter((plant) => plant.category === "indigenous-plants-of-uae")[0]
        ?.code,
    ).toBe("IND-001");
  });

  it("resolves Ghaf to Prosopis cineraria", () => {
    const ghaf = catalogue.plants.find((plant) => plant.commonName === "Ghaf");
    expect(ghaf?.botanical).toBe("Prosopis cineraria");
    expect(ghaf?.isNative).toBe(true);
  });

  it("finds ten Hibiscus rosa-sinensis variants in one group", () => {
    const hibiscus = catalogue.plants.filter(
      (plant) => plant.botanical === "Hibiscus rosa-sinensis",
    );
    expect(hibiscus).toHaveLength(10);
    const group = catalogue.groupOf(hibiscus[0]!);
    expect(group).toBeDefined();
    expect(catalogue.plantsInGroup(group!)).toHaveLength(10);
  });

  it("puts the out of order Ixora chinensis Pink into the Ixora group", () => {
    const pink = catalogue.plants.find(
      (plant) => plant.botanical === "Ixora chinensis" && plant.variant === "Pink",
    );
    expect(pink).toBeDefined();
    const group = catalogue.groupOf(pink!);
    expect(group?.botanical).toBe("Ixora chinensis");
    expect(catalogue.plantsInGroup(group!).length).toBeGreaterThanOrEqual(5);
  });

  it("groups only when two or more plants share a botanical name in a category", () => {
    for (const group of catalogue.groups) {
      expect(group.plantIds.length).toBeGreaterThan(1);
      const keys = new Set(
        group.plantIds.map((id) => catalogue.plants.find((p) => p.id === id)?.groupKey),
      );
      expect(keys.size).toBe(1);
    }
    const singles = catalogue.plants.filter((plant) => !catalogue.groupOf(plant));
    expect(singles.length).toBe(
      catalogue.plants.length -
        catalogue.groups.reduce((n, g) => n + g.plantIds.length, 0),
    );
  });

  it("counts 79 distinct native species across 107 native lines", () => {
    expect(catalogue.nativeSpeciesCount).toBe(79);
    expect(catalogue.nativeLineCount).toBe(107);
    expect(catalogue.plants.filter((plant) => plant.isNative)).toHaveLength(107);
  });

  it("assigns a colour swatch to colour variants only", () => {
    const red = catalogue.plants.find(
      (plant) => plant.botanical === "Hibiscus rosa-sinensis" && plant.variant === "Red",
    );
    expect(red?.swatch?.toLowerCase()).toBe("#c8352b");
    const mixed = catalogue.plants.find((plant) => plant.variant === "Mix Colors");
    expect(mixed?.swatch).toBeTruthy();
    const laurel = catalogue.plants.find((plant) => plant.variant === "Barbara Karst");
    expect(laurel?.swatch).toBeUndefined();
  });

  it("keeps spp. intact and moves parentheticals to common names", () => {
    const mint = catalogue.plants.find((plant) => plant.name === "Mentha spp. (Mint)");
    expect(mint?.botanical).toBe("Mentha spp.");
    expect(mint?.commonName).toBe("Mint");
  });

  it("assigns spec types from the category", () => {
    expect(catalogue.plants.find((plant) => plant.category === "palms")?.specType).toBe(
      "palm",
    );
    expect(catalogue.plants.find((plant) => plant.category === "trees")?.specType).toBe(
      "tree",
    );
    expect(catalogue.plants.find((plant) => plant.category === "shrubs")?.specType).toBe(
      "shrub",
    );
    expect(
      catalogue.plants.find((plant) => plant.category === "ground-covers")?.specType,
    ).toBe("groundcover");
    expect(
      catalogue.plants.find((plant) => plant.category === "climbers")?.specType,
    ).toBe("other");
  });
});
