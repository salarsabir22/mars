import { describe, expect, it } from "vitest";
import { speciesSlug } from "@/data/species";
import { testCatalogue } from "../support/catalogue";

const catalogue = testCatalogue();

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
    const slugs = new Set(catalogue.species.map((species) => species.slug));
    expect(slugs.size).toBe(catalogue.species.length);
    expect(speciesSlug("Rosmarinus officinalis")).toBe(
      speciesSlug("Rosmarinus officinalis (Rosemary)"),
    );
  });
});

describe("the species index", () => {
  it("covers every line in the catalogue", () => {
    for (const plant of catalogue.plants) {
      expect(catalogue.speciesOfPlant(plant), plant.botanical).toBeDefined();
    }
  });

  it("is smaller than the line count, because variants and categories merge", () => {
    expect(catalogue.species.length).toBeGreaterThan(400);
    expect(catalogue.species.length).toBeLessThan(catalogue.plants.length);
  });

  it("is sorted the way the catalogue sorts", () => {
    const collator = new Intl.Collator("en", { sensitivity: "base", numeric: true });
    for (let index = 1; index < catalogue.species.length; index += 1) {
      const previous = catalogue.species[index - 1];
      const current = catalogue.species[index];
      if (!previous || !current) throw new Error("missing species");
      expect(collator.compare(previous.botanical, current.botanical)).toBeLessThanOrEqual(
        0,
      );
    }
  });

  it("keeps every line for a variant group on one page", () => {
    const bougainvillea = catalogue.speciesBySlug.get("bougainvillea");
    expect(bougainvillea).toBeDefined();
    expect(bougainvillea?.plants.length).toBeGreaterThan(1);
    for (const plant of bougainvillea?.plants ?? []) {
      expect(speciesSlug(plant.botanical)).toBe("bougainvillea");
    }
  });

  it("lists a plant in every category it is filed under", () => {
    const shared = catalogue.species.find((species) => species.categories.length > 1);
    if (!shared) return;
    expect(shared.category).toBe(shared.categories[0]);
    expect(new Set(shared.plants.map((plant) => plant.category))).toEqual(
      new Set(shared.categories),
    );
  });
});

describe("species navigation", () => {
  it("offers the neighbours and stops at the ends", () => {
    const first = catalogue.species[0];
    const last = catalogue.species[catalogue.species.length - 1];
    if (!first || !last) throw new Error("empty species index");
    expect(catalogue.speciesNeighbours(first).previous).toBeUndefined();
    expect(catalogue.speciesNeighbours(first).next?.slug).toBe(
      catalogue.species[1]?.slug,
    );
    expect(catalogue.speciesNeighbours(last).next).toBeUndefined();
  });

  it("suggests other species from the same category only", () => {
    const species = catalogue.speciesBySlug.get("phoenix-roebelenii");
    if (!species) throw new Error("Phoenix roebelenii missing");
    const related = catalogue.moreInCategory(species, 6);
    expect(related.length).toBeGreaterThan(0);
    expect(related.length).toBeLessThanOrEqual(6);
    for (const item of related) {
      expect(item.category).toBe(species.category);
      expect(item.slug).not.toBe(species.slug);
    }
  });
});
