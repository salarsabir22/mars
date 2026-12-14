import { describe, expect, it } from "vitest";
import {
  activeFilterCount,
  buildRows,
  DEFAULT_FILTERS,
  pageCount,
  pageWindow,
  PAGE_SIZE,
  parseFilters,
  toSearchParams,
  typeOf,
  type Filters,
} from "@/features/catalogue/state";
import { testCatalogue } from "../support/catalogue";

const catalogue = testCatalogue();

const filters = (patch: Partial<Filters> = {}): Filters => ({
  ...DEFAULT_FILTERS,
  ...patch,
});

describe("URL state", () => {
  it("parses an empty query string as the default filters", () => {
    expect(parseFilters(new URLSearchParams(""))).toEqual(DEFAULT_FILTERS);
  });

  it("round-trips every filter through the URL", () => {
    const value = filters({
      q: "ghaf",
      cats: ["palms", "indigenous-plants-of-uae"],
      native: true,
      type: "soft",
      group: false,
      only: true,
      sort: "native",
      view: "table",
      density: "compact",
      page: 3,
    });
    const parsed = parseFilters(toSearchParams(value));
    expect(parsed).toEqual(value);
  });

  it("ignores unknown categories and invalid enum values", () => {
    const parsed = parseFilters(
      new URLSearchParams(
        "cat=palms,dragons&type=huge&sort=random&view=list&density=wide&group=0",
      ),
    );
    expect(parsed.cats).toEqual(["palms"]);
    expect(parsed.type).toBe("all");
    expect(parsed.sort).toBe("az");
    expect(parsed.view).toBe("cards");
    expect(parsed.density).toBe("comfortable");
    expect(parsed.group).toBe(false);
    expect(parsed.page).toBe(1);
  });

  it("clamps a bad page to the first one and keeps a good one", () => {
    expect(parseFilters(new URLSearchParams("page=4")).page).toBe(4);
    expect(parseFilters(new URLSearchParams("page=0")).page).toBe(1);
    expect(parseFilters(new URLSearchParams("page=-2")).page).toBe(1);
    expect(parseFilters(new URLSearchParams("page=abc")).page).toBe(1);
    expect(parseFilters(new URLSearchParams("")).page).toBe(1);
  });

  it("leaves the first page out of the URL", () => {
    expect(toSearchParams(filters()).has("page")).toBe(false);
    expect(toSearchParams(filters({ page: 2 })).get("page")).toBe("2");
  });

  it("counts the filters that are on", () => {
    expect(activeFilterCount(DEFAULT_FILTERS)).toBe(0);
    expect(
      activeFilterCount(filters({ q: "a", native: true, cats: ["palms"], group: false })),
    ).toBe(4);
  });
});

describe("search and filters", () => {
  it("matches common names and misspellings", () => {
    const ids = buildRows(catalogue, filters({ q: "bouganvilla" })).rows.flatMap((row) =>
      row.kind === "plant"
        ? [row.plant.botanical]
        : row.plants.map((plant) => plant.botanical),
    );
    expect(ids.some((name) => name.includes("Bougainvillea"))).toBe(true);
  });

  it("filters by category, native flag and plant type together", () => {
    const { rows, shown } = buildRows(
      catalogue,
      filters({ cats: ["indigenous-plants-of-uae"], native: true }),
    );
    expect(shown).toBeGreaterThan(0);
    const plants = rows.flatMap((row) =>
      row.kind === "plant" ? [row.plant] : row.plants,
    );
    expect(plants.every((plant) => plant.isNative)).toBe(true);
    expect(plants.every((plant) => plant.category === "indigenous-plants-of-uae")).toBe(
      true,
    );
  });

  it("maps spec types to the three filter groups", () => {
    expect(typeOf("palm")).toBe("structural");
    expect(typeOf("tree")).toBe("structural");
    expect(typeOf("shrub")).toBe("soft");
    expect(typeOf("groundcover")).toBe("soft");
    expect(typeOf("other")).toBe("other");
  });

  it("reports the catalogue total, not the filtered count", () => {
    expect(buildRows(catalogue, filters({ q: "zzzzzz" })).total).toBe(
      catalogue.plantCount,
    );
    expect(buildRows(catalogue, filters({ q: "zzzzzz" })).shown).toBe(0);
  });
});

describe("variant grouping", () => {
  it("collapses a species with variants into one group row", () => {
    const { rows } = buildRows(catalogue, filters());
    const group = rows.find(
      (row) => row.kind === "group" && row.group.groupKey === "bougainvillea",
    );
    expect(group?.kind).toBe("group");
    if (group?.kind === "group") {
      expect(group.plants.length).toBeGreaterThan(1);
      expect(group.key).toBe("climbers::bougainvillea");
    }
  });

  it("expands to individual rows when grouping is off", () => {
    const grouped = buildRows(catalogue, filters()).rows;
    const ungrouped = buildRows(catalogue, filters({ group: false })).rows;
    expect(ungrouped.length).toBeGreaterThan(grouped.length);
    expect(ungrouped.every((row) => row.kind === "plant")).toBe(true);
    expect(ungrouped.length).toBe(catalogue.plantCount);
  });

  it("shows individual lines while searching, so matches are never hidden", () => {
    const { rows } = buildRows(catalogue, filters({ q: "bougainvillea" }));
    expect(rows.every((row) => row.kind === "plant")).toBe(true);
  });

  it("never shows the same botanical name twice in the all-plants view", () => {
    const names = buildRows(catalogue, filters()).rows.map((row) => row.botanical);
    expect(new Set(names).size).toBe(names.length);
  });
});

describe("sorting", () => {
  const botanicalOrder = (list: ReturnType<typeof buildRows>["rows"]) =>
    list.map((row) => row.botanical);

  it("sorts A to Z by botanical name", () => {
    const names = botanicalOrder(buildRows(catalogue, filters()).rows);
    const sorted = [...names].sort((a, b) =>
      a.localeCompare(b, "en", { sensitivity: "base" }),
    );
    expect(names).toEqual(sorted);
  });

  it("puts native species first when asked", () => {
    const rows = buildRows(catalogue, filters({ sort: "native" })).rows;
    const firstNative = rows.findIndex((row) => row.isNative);
    const lastNonNativeBefore = rows.findIndex((row) => !row.isNative);
    expect(firstNative).toBeLessThan(
      lastNonNativeBefore === -1 ? Infinity : lastNonNativeBefore,
    );
  });

  it("ranks relevance first while searching with the default sort", () => {
    const rows = buildRows(catalogue, filters({ q: "ghaf" })).rows;
    const first = rows[0];
    expect(first?.kind).toBe("plant");
    if (first?.kind === "plant") expect(first.plant.botanical).toBe("Prosopis cineraria");
  });
});

describe("pagination", () => {
  it("counts at least one page, and a page for every PAGE_SIZE rows", () => {
    expect(pageCount(0)).toBe(1);
    expect(pageCount(1)).toBe(1);
    expect(pageCount(PAGE_SIZE)).toBe(1);
    expect(pageCount(PAGE_SIZE + 1)).toBe(2);
    expect(pageCount(PAGE_SIZE * 3)).toBe(3);
  });

  it("lists every page while there are only a few", () => {
    expect(pageWindow(1, 1)).toEqual([1]);
    expect(pageWindow(3, 7)).toEqual([1, 2, 3, 4, 5, 6, 7]);
  });

  it("keeps the first, the last and the neighbours, eliding the rest", () => {
    expect(pageWindow(1, 20)).toEqual([1, 2, "gap", 20]);
    expect(pageWindow(10, 20)).toEqual([1, "gap", 9, 10, 11, "gap", 20]);
    expect(pageWindow(20, 20)).toEqual([1, "gap", 19, 20]);
  });
});

describe("A to Z index", () => {
  it("round-trips the letter through the URL and rejects anything else", () => {
    expect(toSearchParams(filters({ letter: "P" })).get("letter")).toBe("P");
    expect(parseFilters(new URLSearchParams("letter=p")).letter).toBe("P");
    expect(parseFilters(new URLSearchParams("letter=pp")).letter).toBe("");
    expect(parseFilters(new URLSearchParams("letter=4")).letter).toBe("");
    expect(toSearchParams(filters()).has("letter")).toBe(false);
  });

  it("keeps only rows whose sorted name starts with the letter", () => {
    const { rows } = buildRows(catalogue, filters({ letter: "P" }));
    expect(rows.length).toBeGreaterThan(0);
    for (const row of rows) expect(row.botanical.charAt(0).toUpperCase()).toBe("P");

    const common = buildRows(catalogue, filters({ letter: "D", sort: "common" })).rows;
    for (const row of common) {
      expect((row.commonName ?? row.botanical).charAt(0).toUpperCase()).toBe("D");
    }
  });

  it("counts letters under the other filters, ignoring the letter itself", () => {
    const all = buildRows(catalogue, filters());
    const picked = buildRows(catalogue, filters({ letter: "P" }));
    expect(picked.letterCounts).toEqual(all.letterCounts);
    expect(picked.rows).toHaveLength(all.letterCounts.get("P") ?? -1);
    const total = Array.from(all.letterCounts.values()).reduce((a, b) => a + b, 0);
    expect(total).toBe(all.rows.length);
  });

  it("counts as an active filter and is cleared like one", () => {
    expect(activeFilterCount(filters({ letter: "A" }))).toBe(1);
  });
});
