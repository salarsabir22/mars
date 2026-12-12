"use client";

import { X } from "lucide-react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { CATEGORIES } from "@/data/plants.generated";
import type { Filters } from "./state";

const CATEGORY_NAMES = new Map(
  CATEGORIES.map((category) => [category.slug, category.name]),
);

type Props = {
  filters: Filters;
  onChange: (patch: Partial<Filters>) => void;
  onClear: () => void;
};

/**
 * What is on, in the open: every active filter can be dropped without opening
 * the rail, which is the only view of the filters on a phone.
 */
export function ActiveFilters({ filters, onChange, onClear }: Props) {
  const t = useTranslations("catalogue");

  const chips: Array<{ key: string; label: string; remove: () => void }> = [];

  for (const slug of filters.cats) {
    chips.push({
      key: `cat:${slug}`,
      label: CATEGORY_NAMES.get(slug) ?? slug,
      remove: () => onChange({ cats: filters.cats.filter((value) => value !== slug) }),
    });
  }
  if (filters.type !== "all") {
    chips.push({
      key: "type",
      label: t(`types.${filters.type}`),
      remove: () => onChange({ type: "all" }),
    });
  }
  if (filters.native) {
    chips.push({
      key: "native",
      label: t("nativeOnly"),
      remove: () => onChange({ native: false }),
    });
  }
  if (filters.letter) {
    chips.push({
      key: "letter",
      label: t("alphabet.chip", { letter: filters.letter }),
      remove: () => onChange({ letter: "" }),
    });
  }
  if (filters.only) {
    chips.push({
      key: "only",
      label: t("onlyEnquiry"),
      remove: () => onChange({ only: false }),
    });
  }
  if (!filters.group) {
    chips.push({
      key: "group",
      label: t("ungrouped"),
      remove: () => onChange({ group: true }),
    });
  }

  if (chips.length === 0) return null;

  return (
    <div className="flex flex-wrap items-center gap-1.5 border-b border-rule bg-chalk px-3 py-2">
      {chips.map((chip) => (
        <Button
          key={chip.key}
          variant="quiet"
          onClick={chip.remove}
          aria-label={t("removeFilter", { name: chip.label })}
          className="h-6 gap-1 rounded-sm border border-rule px-2 text-[11px] text-slate hover:border-ink hover:text-ink"
        >
          {chip.label}
          <X aria-hidden="true" className="h-3 w-3" strokeWidth={2} />
        </Button>
      ))}
      <Button
        variant="link"
        onClick={onClear}
        className="h-auto min-h-0 p-0 ps-1 text-[11px] decoration-1 underline-offset-2"
      >
        {t("clearFilters")}
      </Button>
    </div>
  );
}
