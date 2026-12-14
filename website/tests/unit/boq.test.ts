import { describe, expect, it } from "vitest";
import { matchBoq, parseBoq } from "@/lib/boq-parser";
import { testCatalogue } from "../support/catalogue";

const catalogue = testCatalogue();

const SAMPLE = `Item,Plant name,Qty,Size
Phoenix dactylifera 3m CT x 20
Ghaf - 50
Bougainvillea Barbara Karst, 120
20 no. Washingtonia robusta
Prosopis cineraria, qty 15, 2.5m CT
Washingtonia filifera\t40\t3 m CT
Nerium oleander 'Red' 25
TRE-014 Ficus nitida 100
Lantana camara - 60 no.
12x Strelitzia reginae
Delonix regia / 8
Bismarckia nobilis 6m CT 4
Citrus 'Lemon' 12 nos
Ziziphus spina-christi\t25\t1.5 m CT
Tabebuia rosea 18
Terminalia catappa - 30
Bougainvillea 'Pink Pixie' 45
Aloe vera 3
Total 640`;

describe("BOQ parser", () => {
  const rows = parseBoq(SAMPLE);

  it("drops headers, totals and blank lines", () => {
    expect(rows).toHaveLength(18);
    expect(rows.some((row) => /^item/i.test(row.name))).toBe(false);
    expect(rows.some((row) => /^total/i.test(row.name))).toBe(false);
  });

  it("extracts quantities in the many ways buyers write them", () => {
    const qty = Object.fromEntries(rows.map((row) => [row.name, row.quantity]));
    expect(qty["Phoenix dactylifera"]).toBe(20);
    expect(qty["Ghaf"]).toBe(50);
    expect(qty["Bougainvillea Barbara Karst"]).toBe(120);
    expect(qty["Washingtonia robusta"]).toBe(20);
    expect(qty["Prosopis cineraria"]).toBe(15);
    expect(qty["Washingtonia filifera"]).toBe(40);
    expect(qty["Nerium oleander 'Red'"]).toBe(25);
    expect(qty["Ficus nitida"]).toBe(100);
    expect(qty["Lantana camara"]).toBe(60);
    expect(qty["Strelitzia reginae"]).toBe(12);
    expect(qty["Delonix regia"]).toBe(8);
    expect(qty["Bismarckia nobilis"]).toBe(4);
    expect(qty["Citrus 'Lemon'"]).toBe(12);
    expect(qty["Ziziphus spina-christi"]).toBe(25);
  });

  it("keeps a size hint when one is present", () => {
    const phoenix = rows.find((row) => row.name === "Phoenix dactylifera");
    expect(phoenix?.sizeHint?.toLowerCase()).toContain("3m ct");
    const bismarck = rows.find((row) => row.name === "Bismarckia nobilis");
    expect(bismarck?.sizeHint?.toLowerCase()).toContain("6m ct");
  });

  it("matches rows to real catalogue plants", () => {
    const matches = matchBoq(rows, catalogue);
    const byName = Object.fromEntries(matches.map((match) => [match.row.name, match]));
    expect(byName["Ghaf"]?.status).toBe("matched");
    expect(byName["Phoenix dactylifera"]?.status).toBe("matched");
    expect(byName["Bougainvillea Barbara Karst"]?.status).toBe("matched");
    expect(byName["Ziziphus spina-christi"]?.status).toBe("matched");
    expect(byName["Ficus nitida"]?.status).toBe("matched");
    const matchedCount = matches.filter((match) => match.status !== "unmatched").length;
    expect(matchedCount).toBeGreaterThanOrEqual(15);
  });

  it("keeps an unknown plant out of the matched set", () => {
    const [match] = matchBoq(parseBoq("Purple dragon tree 4"), catalogue);
    expect(match?.status).toBe("unmatched");
    expect(match?.plantId).toBeUndefined();
  });

  it("handles a single bare line", () => {
    const rows = parseBoq("Olea europaea");
    expect(rows).toHaveLength(1);
    expect(rows[0]?.name).toBe("Olea europaea");
    expect(rows[0]?.quantity).toBe(0);
  });
});
