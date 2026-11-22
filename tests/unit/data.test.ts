import { describe, expect, it } from "vitest";
import {
  CATEGORIES,
  GROUPS,
  NATIVE_LINE_COUNT,
  NATIVE_SPECIES_COUNT,
  PLANTS,
  PLANT_COUNT,
} from "@/data/plants.generated";
import { groupOf, plantsInGroup } from "@/data/plants";

describe("catalogue data", () => {
  it("has 593 plant lines in 13 categories", () => {
    expect(PLANT_COUNT).toBe(593);
    expect(PLANTS).toHaveLength(593);
    expect(CATEGORIES).toHaveLength(13);
    expect(CATEGORIES.reduce((total, category) => total + category.count, 0)).toBe(593);
  });

  it("gives every plant a unique id and a unique schedule code", () => {
    expect(new Set(PLANTS.map((plant) => plant.id)).size).toBe(593);
    expect(new Set(PLANTS.map((plant) => plant.code)).size).toBe(593);
    expect(PLANTS.filter((plant) => plant.category === "palms")[0]?.code).toBe("PAL-001");
    expect(
      PLANTS.filter((plant) => plant.category === "indigenous-plants-of-uae")[0]?.code,
    ).toBe("IND-001");
  });

  it("resolves Ghaf to Prosopis cineraria", () => {
    const ghaf = PLANTS.find((plant) => plant.commonName === "Ghaf");
    expect(ghaf?.botanical).toBe("Prosopis cineraria");
    expect(ghaf?.isNative).toBe(true);
  });

  it("finds ten Hibiscus rosa-sinensis variants in one group", () => {
    const hibiscus = PLANTS.filter(
      (plant) => plant.botanical === "Hibiscus rosa-sinensis",
    );
    expect(hibiscus).toHaveLength(10);
    const group = groupOf(hibiscus[0]!);
    expect(group).toBeDefined();
    expect(plantsInGroup(group!)).toHaveLength(10);
  });

  it("puts the out of order Ixora chinensis Pink into the Ixora group", () => {
    const pink = PLANTS.find(
      (plant) => plant.botanical === "Ixora chinensis" && plant.variant === "Pink",
    );
    expect(pink).toBeDefined();
    const group = groupOf(pink!);
    expect(group?.botanical).toBe("Ixora chinensis");
    expect(plantsInGroup(group!).length).toBeGreaterThanOrEqual(5);
  });

  it("groups only when two or more plants share a botanical name in a category", () => {
    for (const group of GROUPS) {
      expect(group.plantIds.length).toBeGreaterThan(1);
      const keys = new Set(
        group.plantIds.map((id) => PLANTS.find((p) => p.id === id)?.groupKey),
      );
      expect(keys.size).toBe(1);
    }
    const singles = PLANTS.filter((plant) => !groupOf(plant));
    expect(singles.length).toBe(
      PLANTS.length - GROUPS.reduce((n, g) => n + g.plantIds.length, 0),
    );
  });

  it("counts 79 distinct native species across 107 native lines", () => {
    expect(NATIVE_SPECIES_COUNT).toBe(79);
    expect(NATIVE_LINE_COUNT).toBe(107);
    expect(PLANTS.filter((plant) => plant.isNative)).toHaveLength(107);
  });

  it("assigns a colour swatch to colour variants only", () => {
    const red = PLANTS.find(
      (plant) => plant.botanical === "Hibiscus rosa-sinensis" && plant.variant === "Red",
    );
    expect(red?.swatch?.toLowerCase()).toBe("#c8352b");
    const mixed = PLANTS.find((plant) => plant.variant === "Mix Colors");
    expect(mixed?.swatch).toBeTruthy();
    const laurel = PLANTS.find((plant) => plant.variant === "Barbara Karst");
    expect(laurel?.swatch).toBeUndefined();
  });

  it("keeps spp. intact and moves parentheticals to common names", () => {
    const mint = PLANTS.find((plant) => plant.name === "Mentha spp. (Mint)");
    expect(mint?.botanical).toBe("Mentha spp.");
    expect(mint?.commonName).toBe("Mint");
  });

  it("assigns spec types from the category", () => {
    expect(PLANTS.find((plant) => plant.category === "palms")?.specType).toBe("palm");
    expect(PLANTS.find((plant) => plant.category === "trees")?.specType).toBe("tree");
    expect(PLANTS.find((plant) => plant.category === "shrubs")?.specType).toBe("shrub");
    expect(PLANTS.find((plant) => plant.category === "ground-covers")?.specType).toBe(
      "groundcover",
    );
    expect(PLANTS.find((plant) => plant.category === "climbers")?.specType).toBe("other");
  });
});
