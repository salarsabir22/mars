"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { pageWindow } from "./state";

type Props = {
  page: number;
  pages: number;
  onPage: (page: number) => void;
};

/**
 * Prev / numbers / next. Below `sm` the numbers collapse to "Page 3 of 25",
 * because a phone has room for arrows and a count, not for a page strip.
 */
export function Pagination({ page, pages, onPage }: Props) {
  const t = useTranslations("catalogue");
  if (pages <= 1) return null;

  return (
    <nav
      aria-label={t("pagination")}
      className="flex flex-wrap items-center justify-between gap-2 border-b border-rule px-3 py-3"
    >
      <p className="num text-[11px] text-slate">{t("pageOf", { page, pages })}</p>

      <div className="flex items-center gap-1">
        <Button
          variant="secondary"
          aria-label={t("previousPage")}
          disabled={page === 1}
          onClick={() => onPage(page - 1)}
          className="h-8 min-h-0 gap-1 border-rule px-2 text-[12px]"
        >
          <ChevronLeft aria-hidden="true" className="h-3.5 w-3.5" strokeWidth={2} />
          <span className="hidden sm:inline">{t("previous")}</span>
        </Button>

        <div className="hidden items-center gap-0.5 sm:flex">
          {pageWindow(page, pages).map((value, index) =>
            value === "gap" ? (
              <span key={`gap-${index}`} className="px-1 text-[12px] text-slate">
                …
              </span>
            ) : (
              <Button
                key={value}
                variant="quiet"
                aria-label={t("pageNumber", { number: value })}
                aria-current={value === page ? "page" : undefined}
                onClick={() => onPage(value)}
                className={cn(
                  "h-8 min-h-0 px-2.5 text-[12px]",
                  value === page
                    ? "bg-lichen font-medium text-ink"
                    : "text-slate hover:text-ink",
                )}
              >
                {value}
              </Button>
            ),
          )}
        </div>

        <Button
          variant="secondary"
          aria-label={t("nextPage")}
          disabled={page === pages}
          onClick={() => onPage(page + 1)}
          className="h-8 min-h-0 gap-1 border-rule px-2 text-[12px]"
        >
          <span className="hidden sm:inline">{t("next")}</span>
          <ChevronRight aria-hidden="true" className="h-3.5 w-3.5" strokeWidth={2} />
        </Button>
      </div>
    </nav>
  );
}
