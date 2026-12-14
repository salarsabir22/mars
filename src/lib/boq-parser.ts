import type { Plant } from "@/lib/catalogue/types";
import type { PlantSearch } from "@/lib/search";

export type BoqRow = {
  lineNumber: number;
  raw: string;
  name: string;
  quantity: number;
  sizeHint?: string;
};

export type BoqSuggestion = { plantId: string; score: number };

export type BoqStatus = "matched" | "ambiguous" | "unmatched";

export type BoqMatch = {
  row: BoqRow;
  status: BoqStatus;
  plantId?: string;
  confidence: "high" | "medium" | "low" | "none";
  suggestions: BoqSuggestion[];
};

const HEADER_WORDS =
  /^(qty|quantity|nos?\.?|number|item|no|description|plant|plants|botanical|name|size|spec|specification|code|unit|rate|amount|remarks?)$/i;

const SKIP_WORDS = /^(total|subtotal|totals|notes?|section|bill of quantities|boq)\b/i;

/** Split a delimited line while respecting double quotes. */
function splitCells(line: string, delimiter: string): string[] {
  const cells: string[] = [];
  let current = "";
  let quoted = false;
  for (let index = 0; index < line.length; index += 1) {
    const character = line[index];
    if (character === '"') {
      if (quoted && line[index + 1] === '"') {
        current += '"';
        index += 1;
      } else {
        quoted = !quoted;
      }
      continue;
    }
    if (character === delimiter && !quoted) {
      cells.push(current.trim());
      current = "";
      continue;
    }
    current += character;
  }
  cells.push(current.trim());
  return cells;
}

function detectDelimiter(line: string): string | null {
  if (line.includes("\t")) return "\t";
  if (line.includes(";")) return ";";
  if (line.includes(",")) return ",";
  return null;
}

const SIZE_PATTERNS: Array<RegExp> = [
  /(\d+(?:[.,]\d+)?)\s*m\s*(?:ct|clear\s*trunk|c\/t)\b/i,
  /(?:ct|clear\s*trunk|c\/t)\s*[:=]?\s*(\d+(?:[.,]\d+)?)\s*m?\b/i,
  /(\d+(?:[.,]\d+)?)\s*m\s*(?:ht|height|h)\b/i,
  /(?:ht|height|oh)\s*[:=]?\s*(\d+(?:[.,]\d+)?)\s*m?\b/i,
  /(\d+(?:[.,]\d+)?)\s*(?:mm|cm)\b/i,
];

function extractSizeHint(value: string): { text: string; hint?: string } {
  let text = value;
  let hint: string | undefined;
  for (const pattern of SIZE_PATTERNS) {
    const match = text.match(pattern);
    if (match?.[0]) {
      hint = hint ? `${hint}, ${match[0].trim()}` : match[0].trim();
      text = `${text.slice(0, match.index ?? 0)} ${text.slice((match.index ?? 0) + match[0].length)}`;
    }
  }
  return { text: text.replace(/\s+/g, " ").trim(), hint };
}

const QTY_PATTERNS: Array<RegExp> = [
  /^(?<qty>\d{1,6})\s*(?:no\.?|nos\.?|pcs?\.?|numbers?)(?![a-z0-9])/i,
  /^(?<qty>\d{1,6})\s*[x×]\s+/i,
  /\b(?:qty|quantity|nos?\.?|total)\s*[:=]?\s*(?<qty>\d{1,6})\b/i,
  /\bx\s*(?<qty>\d{1,6})\b/i,
  /[-–:/]\s*(?<qty>\d{1,6})\s*(?:no\.?|nos\.?|pcs?\.?)?\s*$/i,
  /\s(?<qty>\d{1,6})\s*(?:no\.?|nos\.?|pcs?\.?)?\s*$/i,
  /^(?<qty>\d{1,6})\s+/,
  /\s(?<qty>\d{1,6})$/,
];

function extractQuantity(value: string): { text: string; quantity: number } {
  for (const pattern of QTY_PATTERNS) {
    const match = value.match(pattern);
    const qty = match?.groups?.qty;
    if (match?.[0] && qty) {
      const text = `${value.slice(0, match.index ?? 0)} ${value.slice((match.index ?? 0) + match[0].length)}`;
      return {
        text: text.replace(/\s+/g, " ").trim(),
        quantity: Number.parseInt(qty, 10),
      };
    }
  }
  return { text: value, quantity: 0 };
}

function isHeaderLine(cells: string[]): boolean {
  if (cells.length < 2) return false;
  const words = cells.map((cell) => cell.trim()).filter(Boolean);
  if (words.length < 2) return false;
  if (words.some((cell) => /\d/.test(cell))) return false;
  return words.every((cell) => HEADER_WORDS.test(cell.split(/\s+/)[0] ?? ""));
}

/** Parses pasted text or a CSV/XLSX row set into name, quantity and size hint. */
export function parseBoq(text: string): BoqRow[] {
  const rows: BoqRow[] = [];
  const lines = text.split(/\r?\n/);

  lines.forEach((rawLine, index) => {
    let line = rawLine.trim();
    if (!line) return;
    if (SKIP_WORDS.test(line)) return;
    // Drop leading schedule codes such as "PAL-014" or "1." or "A)"
    line = line.replace(/^[A-Z]{2,4}-\d{2,4}\s+/i, "").replace(/^\d+[.)]\s+/, "");

    const delimiter = detectDelimiter(line);
    let name = line;
    let quantity = 0;
    let sizeHint: string | undefined;

    if (delimiter) {
      const cells = splitCells(line, delimiter);
      if (isHeaderLine(cells)) return;

      const remaining: string[] = [];
      for (const cell of cells) {
        if (!cell) continue;
        if (!quantity && /^\d{1,6}$/.test(cell)) {
          quantity = Number.parseInt(cell, 10);
          continue;
        }
        remaining.push(cell);
      }
      name = remaining.join(" ");
      const sized = extractSizeHint(name);
      name = sized.text;
      sizeHint = sized.hint;
      if (!quantity) {
        const quantityResult = extractQuantity(name);
        quantity = quantityResult.quantity;
        name = quantityResult.text;
      }
    } else {
      const sized = extractSizeHint(line);
      const quantityResult = extractQuantity(sized.text);
      name = quantityResult.text;
      quantity = quantityResult.quantity;
      sizeHint = sized.hint;
    }

    name = name
      .replace(/^[-–,:;\s]+|[-–,:;\s]+$/g, "")
      .replace(/\s{2,}/g, " ")
      .trim();
    if (!name || name.length < 3) return;
    if (!/[a-z]/i.test(name)) return;

    rows.push({
      lineNumber: index + 1,
      raw: rawLine.trim(),
      name,
      quantity: quantity > 0 ? quantity : 0,
      ...(sizeHint ? { sizeHint } : {}),
    });
  });

  return rows;
}

function normalise(value: string): string {
  return value
    .toLowerCase()
    .replace(/\([^)]*\)/g, " ")
    .replace(/["']/g, " ")
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function levenshtein(a: string, b: string): number {
  if (a === b) return 0;
  if (!a.length) return b.length;
  if (!b.length) return a.length;
  let previous = Array.from({ length: b.length + 1 }, (_, index) => index);
  for (let i = 1; i <= a.length; i += 1) {
    const current = [i];
    for (let j = 1; j <= b.length; j += 1) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      current[j] = Math.min(
        (current[j - 1] ?? 0) + 1,
        (previous[j] ?? 0) + 1,
        (previous[j - 1] ?? 0) + cost,
      );
    }
    previous = current;
  }
  return previous[b.length] ?? Math.max(a.length, b.length);
}

function similarity(a: string, b: string): number {
  if (!a || !b) return 0;
  if (a === b) return 1;
  const distance = levenshtein(a, b);
  const base = 1 - distance / Math.max(a.length, b.length);
  const aTokens = new Set(a.split(" "));
  const bTokens = new Set(b.split(" "));
  const shared = [...aTokens].filter((token) => bTokens.has(token)).length;
  const overlap = shared / Math.max(aTokens.size, bTokens.size);
  return Math.max(base, overlap * 0.95);
}

function scorePlant(query: string, plant: Plant): number {
  const value = normalise(query);
  const candidates = [
    normalise(plant.name),
    normalise(plant.botanical),
    normalise(plant.commonName ?? ""),
    normalise(`${plant.botanical} ${plant.variant ?? ""}`),
  ].filter(Boolean);
  let best = 0;
  for (const candidate of candidates) {
    best = Math.max(best, similarity(value, candidate));
  }
  return best;
}

/** Fuzzy-matches parsed rows to the catalogue. Pure function, unit tested. */
export function matchBoq(
  rows: BoqRow[],
  catalogue: { plants: Plant[] } & Pick<PlantSearch, "searchPlantsScored">,
): BoqMatch[] {
  const { plants, searchPlantsScored } = catalogue;
  const byName = new Map<string, Plant>();
  for (const plant of plants) {
    byName.set(normalise(plant.botanical), plant);
    if (plant.commonName) byName.set(normalise(plant.commonName), plant);
  }

  return rows.map((row) => {
    const exact = byName.get(normalise(row.name));
    const scored = new Map<string, number>();

    if (exact) scored.set(exact.id, 1);

    for (const plant of plants) {
      const score = scorePlant(row.name, plant);
      if (score > 0.55) scored.set(plant.id, Math.max(scored.get(plant.id) ?? 0, score));
    }

    if (scored.size === 0) {
      for (const match of searchPlantsScored(row.name).slice(0, 5)) {
        scored.set(match.id, 0.5);
      }
    }

    const suggestions = Array.from(scored.entries())
      .map(([plantId, score]) => ({ plantId, score }))
      .sort((a, b) => b.score - a.score)
      .slice(0, 4);

    const top = suggestions[0];
    const second = suggestions[1];
    if (!top) {
      return {
        row,
        status: "unmatched" as const,
        confidence: "none" as const,
        suggestions: [],
      };
    }

    const gap = top.score - (second?.score ?? 0);
    const confidence: BoqMatch["confidence"] =
      top.score >= 0.94 ? "high" : top.score >= 0.8 && gap >= 0.08 ? "medium" : "low";
    const status: BoqStatus =
      confidence === "high" || (confidence === "medium" && top.score >= 0.85)
        ? "matched"
        : confidence === "low" && top.score >= 0.6
          ? "ambiguous"
          : "unmatched";

    return {
      row,
      status,
      confidence,
      ...(status === "unmatched" ? {} : { plantId: top.plantId }),
      suggestions,
    };
  });
}
