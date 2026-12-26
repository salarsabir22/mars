"use client";

import { useState } from "react";
import { ChevronRight, Plus } from "lucide-react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { BotanicalName } from "@/components/BotanicalName";
import { ACCENT, CATEGORY_ACCENT } from "@/components/site/category-visuals";
import { speciesSlug } from "@/lib/species-slug";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useEnquiryStore } from "@/store/enquiry";
import { cn } from "@/lib/utils";
import { AddControl } from "./AddControl";
import type { Density, GroupRow, Row } from "./state";

const GRID =
  "grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 sm:grid-cols-[minmax(0,1fr)_9rem_7rem]";

type Props = {
  rows: Row[];
  density: Density;
  searchQuery: string;
};

/**
 * The schedule: one line per species, sizes folded into the row. The rows are
 * plain DOM and the whole page scrolls as one: no nested scroll box, and every
 * row is reachable by tab. A click anywhere on a row with variants opens them;
 * the arrow button does the same for the keyboard.
 */
export function ScheduleTable({ rows, density, searchQuery }: Props) {
  const t = useTranslations("catalogue");
  const common = useTranslations("common");
  const lines = useEnquiryStore((state) => state.lines);
  const addPlants = useEnquiryStore((state) => state.addPlants);

  const [expanded, setExpanded] = useState<ReadonlySet<string>>(() => new Set());
  const inEnquiry = new Set(lines.map((line) => line.plantId));

  const toggleGroup = (key: string) => {
    setExpanded((current) => {
      const next = new Set(current);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      return next;
    });
  };

  const addAll = (group: GroupRow) => {
    addPlants(group.plants.map((plant) => ({ plant })));
  };

  const height = density === "compact" ? "min-h-11 py-1.5" : "min-h-[3.5rem] py-2";

  return (
    <div>
      <div className={cn(GRID, "border-b border-rule bg-chalk px-3 py-2 md:px-4")}>
        <span className="mono-label">{t("columns.name")}</span>
        <span className="mono-label hidden sm:block">{t("columns.common")}</span>
        <span className="mono-label justify-self-end">{t("columns.add")}</span>
      </div>

      <ul role="list" aria-label={t("title")}>
        {rows.map((row) => {
          const group = row.kind === "group";
          const open = group && expanded.has(row.key);
          const listed = group
            ? row.plants.some((plant) => inEnquiry.has(plant.id))
            : inEnquiry.has(row.plant.id);
          const categorySlug =
            row.kind === "group" ? row.group.category : row.plant.category;
          const accent = ACCENT[CATEGORY_ACCENT[categorySlug]];

          return (
            <li
              key={row.key}
              className={cn(
                "border-b border-rule border-s-2 last:border-b-0",
                accent.side,
              )}
            >
              <div
                onClick={
                  group
                    ? (event) => {
                        /* The buttons in the row keep their own action. */
                        if ((event.target as Element).closest("button")) return;
                        toggleGroup(row.key);
                      }
                    : undefined
                }
                className={cn(
                  GRID,
                  "px-3 transition-colors duration-[120ms] hover:bg-lichen/50 md:px-4",
                  group && "cursor-pointer",
                  height,
                )}
              >
                <div className="min-w-0">
                  <div className="flex min-w-0 flex-wrap items-center gap-x-2 gap-y-1">
                    {group ? (
                      <BotanicalName
                        name={row.botanical}
                        query={searchQuery}
                        className="min-w-0 text-[14px] leading-tight"
                      />
                    ) : (
                      <Link
                        href={`/catalogue/${speciesSlug(row.botanical)}`}
                        className="min-w-0 underline-offset-2 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest"
                      >
                        <BotanicalName
                          name={row.botanical}
                          variant={row.plant.variant}
                          query={searchQuery}
                          className="min-w-0 text-[14px] leading-tight"
                        />
                      </Link>
                    )}
                    {row.isNative ? (
                      <Badge variant="native" className="px-1">
                        {common("native")}
                      </Badge>
                    ) : null}
                    {listed ? (
                      <span className="shrink-0 text-[11px] text-signal-text">
                        {common("added")}
                      </span>
                    ) : null}
                  </div>
                  {group ? (
                    <p className="mt-0.5 text-[11px] text-slate">
                      {t("variants", { count: row.plants.length })}
                    </p>
                  ) : row.commonName ? (
                    <p className="mt-0.5 truncate text-[12px] text-slate sm:hidden">
                      {row.commonName}
                    </p>
                  ) : null}
                </div>

                <span className="hidden truncate text-[13px] text-slate sm:block">
                  {row.commonName ?? ""}
                </span>

                <div className="flex items-center justify-self-end">
                  {group ? (
                    <div className="flex items-center gap-1">
                      <Button
                        variant="secondary"
                        onClick={() => addAll(row)}
                        aria-label={`${t("addAll")} ${row.botanical}`}
                        className="hidden h-8 gap-1 border-rule px-2 text-[11px] sm:inline-flex"
                      >
                        <Plus aria-hidden="true" className="h-3 w-3" strokeWidth={2} />
                        {t("addAll")}
                      </Button>
                      <Button
                        variant="secondary"
                        size="icon"
                        onClick={() => toggleGroup(row.key)}
                        aria-expanded={open}
                        aria-label={
                          open
                            ? t("collapseGroup", { name: row.botanical })
                            : t("expandGroup", {
                                count: row.plants.length,
                                name: row.botanical,
                              })
                        }
                        className="h-8 w-8 border-rule text-slate hover:text-ink"
                      >
                        <ChevronRight
                          aria-hidden="true"
                          className={cn(
                            "h-4 w-4 transition-transform duration-[120ms]",
                            open && "rotate-90",
                          )}
                          strokeWidth={1.5}
                        />
                      </Button>
                    </div>
                  ) : (
                    <AddControl plant={row.plant} />
                  )}
                </div>
              </div>

              {group && open ? (
                <ul className="border-t border-rule bg-paper">
                  {row.plants.map((plant) => (
                    <li
                      key={plant.id}
                      className={cn(
                        GRID,
                        "border-b border-rule px-3 last:border-b-0 md:px-4",
                        density === "compact" ? "min-h-10 py-1" : "min-h-12 py-1.5",
                      )}
                    >
                      <div className="flex min-w-0 items-center gap-2 border-s border-rule ps-3">
                        <span className="min-w-0 truncate text-[13px] text-ink">
                          {plant.variant ?? plant.name}
                        </span>
                      </div>
                      <span className="hidden truncate text-[13px] text-slate sm:block">
                        {plant.commonName ?? ""}
                      </span>
                      <div className="justify-self-end">
                        <AddControl plant={plant} />
                      </div>
                    </li>
                  ))}
                  <li className="px-3 py-2 md:px-4">
                    <Link
                      href={`/catalogue/${speciesSlug(row.botanical)}`}
                      className="ps-3 text-[12px] text-forest underline underline-offset-2 hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest"
                    >
                      {t("openPage", { name: row.botanical })}
                    </Link>
                  </li>
                </ul>
              ) : null}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
