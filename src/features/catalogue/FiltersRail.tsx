"use client";

import type { ReactNode } from "react";
import { useTranslations } from "next-intl";
import type { CategorySlug } from "@/lib/catalogue/types";
import { useCatalogue } from "@/lib/catalogue/client";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Switch } from "@/components/ui/switch";
import { cn, formatNumber } from "@/lib/utils";
import {
  ACCENT,
  CATEGORY_ACCENT,
  CategoryIcon,
} from "@/components/site/category-visuals";
import { activeFilterCount, TYPE_ORDER, type Filters, type TypeFilter } from "./state";

type Props = {
  filters: Filters;
  categoryCounts: Map<CategorySlug, number>;
  typeCounts: Record<Exclude<TypeFilter, "all">, number>;
  enquiryCount: number;
  onChange: (patch: Partial<Filters>) => void;
  onClear: () => void;
};

function SectionHeading({ children }: { children: ReactNode }) {
  return <h3 className="mono-label">{children}</h3>;
}

/* One row: the control, the name, the count. The label is the hit target. */
const ROW =
  "flex cursor-pointer items-center gap-2.5 py-1.5 text-[13px] font-normal leading-5 text-slate hover:text-ink has-[[data-state=checked]]:font-medium has-[[data-state=checked]]:text-ink";

const COUNT = "num px-1 text-[10px]";

export function FiltersRail({
  filters,
  categoryCounts,
  typeCounts,
  enquiryCount,
  onChange,
  onClear,
}: Props) {
  const t = useTranslations("catalogue");
  const { categories } = useCatalogue();
  const active = activeFilterCount(filters);

  const toggleCategory = (slug: CategorySlug) => {
    const next = filters.cats.includes(slug)
      ? filters.cats.filter((value) => value !== slug)
      : [...filters.cats, slug];
    onChange({ cats: next });
  };

  const typeOptions: Array<{ value: TypeFilter; label: string; count: number }> = [
    {
      value: "all",
      label: t("allTypes"),
      count: Object.values(typeCounts).reduce((sum, count) => sum + count, 0),
    },
    ...TYPE_ORDER.map((type) => ({
      value: type,
      label: t(`types.${type}`),
      count: typeCounts[type],
    })),
  ];

  return (
    <div className="divide-y divide-rule">
      <div className="flex items-center justify-between gap-2 px-4 py-3">
        <p className="mono-label flex items-center gap-1.5">
          {t("filters")}
          {active > 0 ? (
            <Badge variant="count" className="px-1">
              {active}
            </Badge>
          ) : null}
        </p>
        {active > 0 ? (
          <Button
            variant="link"
            onClick={onClear}
            className="h-auto min-h-0 p-0 text-[12px] text-signal-text decoration-1 underline-offset-2 hover:text-ink"
          >
            {t("clearFilters")}
          </Button>
        ) : null}
      </div>

      <section className="px-4 py-3">
        <div className="flex items-baseline justify-between gap-2">
          <SectionHeading>{t("category")}</SectionHeading>
          {filters.cats.length > 0 ? (
            <Button
              variant="link"
              onClick={() => onChange({ cats: [] })}
              className="h-auto min-h-0 p-0 text-[11px] decoration-1 underline-offset-2"
            >
              {t("allPlants")}
            </Button>
          ) : null}
        </div>
        <div className="mt-1.5">
          {categories.map((category) => {
            const on = filters.cats.includes(category.slug);
            const count = categoryCounts.get(category.slug) ?? 0;
            const accent = ACCENT[CATEGORY_ACCENT[category.slug]];
            return (
              <Label
                key={category.slug}
                className={cn(
                  ROW,
                  count === 0 && !on && "cursor-not-allowed opacity-50 hover:text-slate",
                )}
              >
                <Checkbox
                  checked={on}
                  disabled={count === 0 && !on}
                  onCheckedChange={() => toggleCategory(category.slug)}
                />
                <CategoryIcon
                  slug={category.slug}
                  className={cn("h-3.5 w-3.5 shrink-0", accent.text)}
                />
                <span className="min-w-0 flex-1 truncate">{category.name}</span>
                <Badge variant="plain" className={COUNT}>
                  {formatNumber(count)}
                </Badge>
              </Label>
            );
          })}
        </div>
      </section>

      <section className="px-4 py-3">
        <SectionHeading>{t("plantType")}</SectionHeading>
        <RadioGroup
          aria-label={t("plantType")}
          value={filters.type}
          onValueChange={(value) => onChange({ type: value as TypeFilter })}
          className="mt-1.5 gap-0"
        >
          {typeOptions.map((option) => (
            <Label key={option.value} className={ROW}>
              <RadioGroupItem value={option.value} />
              <span className="min-w-0 flex-1 truncate">{option.label}</span>
              <Badge variant="plain" className={COUNT}>
                {formatNumber(option.count)}
              </Badge>
            </Label>
          ))}
        </RadioGroup>
        {filters.type !== "all" ? (
          <p className="mt-1 text-[11px] leading-4 text-slate">
            {t(`typeHint.${filters.type}`)}
          </p>
        ) : null}
      </section>

      <section className="px-4 py-3">
        <Label className="flex cursor-pointer items-center justify-between gap-3 py-1.5 font-normal">
          <span className="text-[13px] text-ink">{t("nativeOnly")}</span>
          <Switch
            checked={filters.native}
            onCheckedChange={(checked) => onChange({ native: checked })}
            aria-label={t("nativeOnly")}
          />
        </Label>
        <Label className="flex cursor-pointer items-center justify-between gap-3 py-1.5 font-normal">
          <span className="text-[13px] text-ink">{t("groupVariants")}</span>
          <Switch
            checked={filters.group}
            onCheckedChange={(checked) => onChange({ group: checked })}
            aria-label={t("groupVariants")}
          />
        </Label>
        <Label
          className={cn(
            "flex items-center justify-between gap-3 py-1.5 font-normal",
            enquiryCount === 0 ? "cursor-not-allowed" : "cursor-pointer",
          )}
        >
          <span
            className={cn("text-[13px]", enquiryCount === 0 ? "text-slate" : "text-ink")}
          >
            {t("onlyEnquiry")}
            {enquiryCount > 0 ? (
              <Badge variant="plain" className={cn(COUNT, "ms-1")}>
                {formatNumber(enquiryCount)}
              </Badge>
            ) : null}
          </span>
          <Switch
            checked={filters.only}
            disabled={enquiryCount === 0}
            onCheckedChange={(checked) => onChange({ only: checked })}
            aria-label={t("onlyEnquiry")}
          />
        </Label>
      </section>

      <p className="px-4 py-3 text-[11px] leading-relaxed text-slate">
        {t("groupedNote")}
      </p>
    </div>
  );
}
