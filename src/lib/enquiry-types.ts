import type { SpecType } from "@/data/plants.generated";
import type { SpecKey } from "@/lib/specs";

export type SpecValues = Partial<Record<SpecKey, string>>;

export type EnquiryLine = {
  id: string;
  plantId: string;
  name: string;
  botanical: string;
  commonName?: string;
  code?: string;
  category?: string;
  specType: SpecType;
  qty: number;
  specs: SpecValues;
  note?: string;
  /** True for a plant typed in by the buyer that is not in the catalogue. */
  custom?: boolean;
};

export type OrderStage = "in-hand" | "pricing" | "";

export type EnquiryDetails = {
  company: string;
  contact: string;
  phone: string;
  email: string;
  project: string;
  requiredBy: string;
  site: string;
  orderStage: OrderStage;
  notes: string;
};

export const emptyDetails: EnquiryDetails = {
  company: "",
  contact: "",
  phone: "+971 ",
  email: "",
  project: "",
  requiredBy: "",
  site: "",
  orderStage: "",
  notes: "",
};

export function isLineComplete(line: EnquiryLine): boolean {
  switch (line.specType) {
    case "palm":
      return Boolean(line.specs.clearTrunk?.trim());
    case "tree":
      return Boolean(line.specs.clearTrunk?.trim() && line.specs.trunkDia?.trim());
    case "shrub":
      return Boolean(line.specs.heightCm?.trim());
    default:
      return true;
  }
}

export function incompleteLines(lines: EnquiryLine[]): EnquiryLine[] {
  return lines.filter((line) => !isLineComplete(line));
}

/** Two lines are the same request when the plant and its size match. */
export function lineSignature(plantId: string, specs: SpecValues): string {
  const keys: SpecKey[] = ["clearTrunk", "trunkDia", "overallHeight", "heightCm"];
  return `${plantId}::${keys.map((key) => `${key}=${(specs[key] ?? "").trim()}`).join("|")}`;
}
