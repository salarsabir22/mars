"use client";

import { ArrowUpRight } from "lucide-react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { BotanicalName } from "@/components/BotanicalName";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { categoryBySlug } from "@/data/plants";
import { speciesSlug } from "@/lib/species-slug";
import {
  ACCENT,
  CATEGORY_ACCENT,
  CategoryIcon,
} from "@/components/site/category-visuals";
import { cn } from "@/lib/utils";
import { AddControl } from "./AddControl";
import type { Row } from "./state";

type Props = {
  rows: Row[];
  searchQuery: string;
};

/**
 * One card per species, and the card itself is the way into the species page.
 * A group card lists a few sizes so a line can be added straight away; the rest
 * live on the page, which keeps every card about the same height.
 */
export function CardsView({ rows, searchQuery }: Props) {
  const t = useTranslations("catalogue");
  const common = useTranslations("common");

  return (
    <ul className="grid grid-cols-1 items-stretch gap-4 p-4 sm:grid-cols-2 2xl:grid-cols-3">
      {rows.map((row) => {
        const group = row.kind === "group";
        const categorySlug = group ? row.group.category : row.plant.category;
        const category = categoryBySlug.get(categorySlug);
        const accent = ACCENT[CATEGORY_ACCENT[categorySlug]];
        const first = group ? row.plants[0] : row.plant;
        if (!first) return null;

        const shown = group ? row.plants.slice(0, 3) : [];
        const hidden = group ? row.plants.length - shown.length : 0;

        return (
          <Card
            asChild
            key={row.key}
            className={cn(
              "group relative border-t-2 transition-colors duration-[120ms] hover:border-e-ink hover:border-b-ink hover:border-s-ink hover:bg-chalk focus-within:border-e-forest focus-within:border-b-forest focus-within:border-s-forest",
              accent.top,
            )}
          >
            <li>
              {/* One stretched link: the card opens, the add controls sit above it. */}
              <Link
                href={`/catalogue/${speciesSlug(row.botanical)}`}
                aria-label={t("openPage", { name: row.botanical })}
                className="absolute inset-0 z-0 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-forest"
              />

              <div className="flex flex-1 flex-col p-4">
                <div className="flex items-center justify-between gap-3">
                  <p
                    className={cn(
                      "mono-label-accent flex min-w-0 items-center gap-1.5",
                      accent.text,
                    )}
                  >
                    <CategoryIcon slug={categorySlug} className="h-3.5 w-3.5 shrink-0" />
                    <span className="truncate">{category?.name ?? ""}</span>
                  </p>
                  <ArrowUpRight
                    aria-hidden="true"
                    strokeWidth={1.6}
                    className="h-4 w-4 shrink-0 text-slate transition-colors duration-[120ms] group-hover:text-ink"
                  />
                </div>

                <h3 className="mt-3 text-[17px] font-medium leading-[1.2] text-ink decoration-rule decoration-1 underline-offset-4 group-hover:underline">
                  <BotanicalName
                    name={row.botanical}
                    variant={group ? undefined : row.plant.variant}
                    query={searchQuery}
                  />
                </h3>
                {row.commonName ? (
                  <p className="mt-1 text-[13px] leading-snug text-slate">
                    {row.commonName}
                  </p>
                ) : null}

                <p className="mt-auto flex flex-wrap items-center gap-x-2 gap-y-1 pt-3 text-[12px] leading-4 text-slate">
                  {group
                    ? t("variants", { count: row.plants.length })
                    : t(`customTypes.${first.specType}`)}
                  {row.isNative ? (
                    <Badge variant="native">{common("native")}</Badge>
                  ) : null}
                </p>
              </div>

              <div className="mt-auto border-t border-rule/70 px-3 py-2.5">
                {group ? (
                  <>
                    <ul className="divide-y divide-rule/60">
                      {shown.map((plant) => (
                        <li
                          key={plant.id}
                          className="flex items-center justify-between gap-2 py-1.5"
                        >
                          <span className="flex min-w-0 items-center gap-2">
                            {plant.swatch ? (
                              <span
                                aria-hidden="true"
                                className="h-2.5 w-2.5 shrink-0 border border-rule"
                                style={{ backgroundColor: plant.swatch }}
                              />
                            ) : null}
                            <span className="truncate text-[12px] text-ink">
                              {plant.variant ?? plant.name}
                            </span>
                          </span>
                          <AddControl plant={plant} className="relative z-10" />
                        </li>
                      ))}
                    </ul>
                    {hidden > 0 ? (
                      <p className="pt-1.5 text-[11px] text-slate">
                        {t("moreSizes", { count: hidden })}
                      </p>
                    ) : null}
                  </>
                ) : (
                  <AddControl
                    plant={row.plant}
                    size="md"
                    className="relative z-10 w-full"
                  />
                )}
              </div>
            </li>
          </Card>
        );
      })}
    </ul>
  );
}
