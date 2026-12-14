"use client";

import { ArrowUpRight } from "lucide-react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { BotanicalName } from "@/components/BotanicalName";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { useCatalogue } from "@/lib/catalogue/client";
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
  const { categoryBySlug } = useCatalogue();

  return (
    <ul className="grid grid-cols-1 items-stretch gap-3 p-4 sm:grid-cols-2 md:gap-4 md:p-6 lg:grid-cols-3 2xl:grid-cols-4">
      {rows.map((row) => {
        const group = row.kind === "group";
        const categorySlug = group ? row.group.category : row.plant.category;
        const category = categoryBySlug.get(categorySlug);
        const accent = ACCENT[CATEGORY_ACCENT[categorySlug]];
        const first = group ? row.plants[0] : row.plant;
        if (!first) return null;

        const shown = group ? row.plants.slice(0, 2) : [];
        const hidden = group ? row.plants.length - shown.length : 0;

        return (
          <Card
            asChild
            key={row.key}
            className={cn(
              "lift group relative overflow-hidden shadow-none hover:border-forest/40 focus-within:border-forest",
            )}
          >
            <li>
              {/* One stretched link: the card opens, the add controls sit above it. */}
              <Link
                href={`/catalogue/${speciesSlug(row.botanical)}`}
                aria-label={t("openPage", { name: row.botanical })}
                className="absolute inset-0 z-0 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-forest"
              />

              <span
                aria-hidden="true"
                className={cn("absolute inset-x-0 top-0 h-1", accent.line)}
              />
              <div className="flex flex-1 flex-col p-4 pt-5">
                <div className="flex items-center justify-between gap-3">
                  <p
                    className={cn(
                      "mono-label-accent flex min-w-0 items-center gap-2",
                      accent.text,
                    )}
                  >
                    <span
                      className={cn(
                        "flex h-8 w-8 shrink-0 items-center justify-center rounded-sm",
                        accent.soft,
                      )}
                    >
                      <CategoryIcon slug={categorySlug} className="h-4 w-4" />
                    </span>
                    <span className="truncate">{category?.name ?? ""}</span>
                  </p>
                  <ArrowUpRight
                    aria-hidden="true"
                    strokeWidth={1.6}
                    className="h-4 w-4 shrink-0 text-slate transition duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-forest"
                  />
                </div>

                <h3 className="mt-4 text-[18px] font-semibold leading-[1.2] tracking-[-0.01em] text-ink">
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

                {group ? (
                  <p className="mt-auto flex flex-wrap items-center gap-x-2 gap-y-1 pt-3 text-[12px] leading-4 text-slate">
                    {t("variants", { count: row.plants.length })}
                    {row.isNative ? (
                      <Badge variant="native">{common("native")}</Badge>
                    ) : null}
                  </p>
                ) : null}
              </div>

              {group ? (
                <div className="mt-auto border-t border-rule/70 bg-chalk/60 px-3 py-2">
                  <>
                    <ul className="divide-y divide-rule/60">
                      {shown.map((plant) => (
                        <li
                          key={plant.id}
                          className="flex items-center justify-between gap-2 py-1"
                        >
                          <span className="flex min-w-0 items-center gap-2">
                            {plant.swatch ? (
                              <span
                                aria-hidden="true"
                                className="h-2.5 w-2.5 shrink-0 rounded-full border border-rule"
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
                </div>
              ) : (
                <div className="mt-auto flex items-center justify-between gap-3 px-4 pb-4">
                  <p className="flex min-w-0 flex-wrap items-center gap-x-2 gap-y-1 text-[12px] leading-4 text-slate">
                    {t(`customTypes.${first.specType}`)}
                    {row.isNative ? (
                      <Badge variant="native">{common("native")}</Badge>
                    ) : null}
                  </p>
                  <AddControl
                    plant={row.plant}
                    size="md"
                    className="relative z-10 shrink-0"
                  />
                </div>
              )}
            </li>
          </Card>
        );
      })}
    </ul>
  );
}
