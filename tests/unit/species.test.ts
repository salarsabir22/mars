import { describe, expect, it } from "vitest";
import { PLANTS } from "@/data/plants.generated";
import {
  SPECIES,
  moreInCategory,
  speciesBySlug,
  speciesNeighbours,
  speciesOfPlant,
  speciesSlug,
} from "@/data/species";

describe("species slugs", () => {
  it("drops the common name in brackets", () => {
    expect(speciesSlug("Ficus carica (Fig)")).toBe("ficus-carica");
    expect(speciesSlug("Guaiacum officinale (Lignum vitae)")).toBe("guaiacum-officinale");
  });

  it("keeps a cultivar and drops the apostrophe", () => {
    expect(speciesSlug("Date Palm 'Barhee'")).toBe("date-palm-barhee");
    expect(speciesSlug("Tabernaemontana corymbosa S/F (Dwarf)")).toBe(
      "tabernaemontana-corymbosa-s-f",
    );
  });

  it("is unique: two spellings of one species share a page", () => {
    const slugs = new Set(SPECIES.map((species) => species.slug));
    expect(slugs.size).toBe(SPECIES.length);
    expect(speciesSlug("Rosmarinus officinalis")).toBe(
      speciesSlug("Rosmarinus officinalis (Rosemary)"),
    );
  });
});

describe("the species index", () => {
  it("covers every line in the catalogue", () => {
    for (const plant of PLANTS) {
      expect(speciesOfPlant(plant), plant.botanical).toBeDefined();
    }
  });

  it("is smaller than the line count, because variants and categories merge", () => {
    expect(SPECIES.length).toBeGreaterThan(400);
    expect(SPECIES.length).toBeLessThan(PLANTS.length);
  });

  it("is sorted the way the catalogue sorts", () => {
    const collator = new Intl.Collator("en", { sensitivity: "base", numeric: true });
    for (let index = 1; index < SPECIES.length; index += 1) {
      const previous = SPECIES[index - 1];
      const current = SPECIES[index];
      if (!previous || !current) throw new Error("missing species");
      expect(collator.compare(previous.botanical, current.botanical)).toBeLessThanOrEqual(
        0,
      );
    }
  });

  it("keeps every line for a variant group on one page", () => {
    const bougainvillea = speciesBySlug.get("bougainvillea");
    expect(bougainvillea).toBeDefined();
    expect(bougainvillea?.plants.length).toBeGreaterThan(1);
    for (const plant of bougainvillea?.plants ?? []) {
      expect(speciesSlug(plant.botanical)).toBe("bougainvillea");
    }
  });

  it("lists a plant in every category it is filed under", () => {
    const shared = SPECIES.find((species) => species.categories.length > 1);
    if (!shared) return;
    expect(shared.category).toBe(shared.categories[0]);
    expect(new Set(shared.plants.map((plant) => plant.category))).toEqual(
      new Set(shared.categories),
    );
  });
});

describe("species navigation", () => {
  it("offers the neighbours and stops at the ends", () => {
    const first = SPECIES[0];
    const last = SPECIES[SPECIES.length - 1];
    if (!first || !last) throw new Error("empty species index");
    expect(speciesNeighbours(first).previous).toBeUndefined();
    expect(speciesNeighbours(first).next?.slug).toBe(SPECIES[1]?.slug);
    expect(speciesNeighbours(last).next).toBeUndefined();
  });

  it("suggests other species from the same category only", () => {
    const species = speciesBySlug.get("phoenix-roebelenii");
    if (!species) throw new Error("Phoenix roebelenii missing");
    const related = moreInCategory(species, 6);
    expect(related.length).toBeGreaterThan(0);
    expect(related.length).toBeLessThanOrEqual(6);
    for (const item of related) {
      expect(item.category).toBe(species.category);
      expect(item.slug).not.toBe(species.slug);
    }
  });
});
