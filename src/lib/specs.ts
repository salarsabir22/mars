import type { SpecType } from "@/data/plants.generated";

export type SpecKey = "clearTrunk" | "trunkDia" | "overallHeight" | "heightCm";

export type SpecField = {
  key: SpecKey;
  required: boolean;
  unit: string;
  /** Translation key suffix under catalogue.specs.labels */
  label: string;
  placeholder: string;
  inputMode: "decimal" | "numeric";
};

export const SPEC_FIELDS: Record<SpecType, SpecField[]> = {
  palm: [
    {
      key: "clearTrunk",
      required: true,
      unit: "m",
      label: "clearTrunk",
      placeholder: "2.5",
      inputMode: "decimal",
    },
    {
      key: "overallHeight",
      required: false,
      unit: "m",
      label: "overallHeight",
      placeholder: "6",
      inputMode: "decimal",
    },
  ],
  tree: [
    {
      key: "clearTrunk",
      required: true,
      unit: "m",
      label: "clearTrunk",
      placeholder: "1.8",
      inputMode: "decimal",
    },
    {
      key: "trunkDia",
      required: true,
      unit: "mm",
      label: "trunkDia",
      placeholder: "80",
      inputMode: "numeric",
    },
    {
      key: "overallHeight",
      required: false,
      unit: "m",
      label: "overallHeight",
      placeholder: "5",
      inputMode: "decimal",
    },
  ],
  shrub: [
    {
      key: "heightCm",
      required: true,
      unit: "cm",
      label: "heightCm",
      placeholder: "40",
      inputMode: "numeric",
    },
  ],
  groundcover: [
    {
      key: "heightCm",
      required: false,
      unit: "cm",
      label: "heightCm",
      placeholder: "20",
      inputMode: "numeric",
    },
  ],
  other: [],
};

export function specFieldsFor(type: SpecType): SpecField[] {
  return SPEC_FIELDS[type];
}

export function missingSpecs(
  type: SpecType,
  specs: Record<string, string | undefined>,
): SpecField[] {
  return SPEC_FIELDS[type].filter(
    (field) => field.required && !(specs[field.key] ?? "").trim(),
  );
}

/** Short note used in the info tooltip on each row. */
export const SPEC_HINT: Record<SpecType, string> = {
  palm: "palm",
  tree: "tree",
  shrub: "shrub",
  groundcover: "groundcover",
  other: "other",
};
