"use client";

import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { useSearchParams } from "next/navigation";
import { Layers, SlidersHorizontal } from "lucide-react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useEnquiryStore } from "@/store/enquiry";
import { totalPlants } from "@/lib/enquiry-message";
import type { SpecType } from "@/lib/catalogue/types";
import { useCatalogue } from "@/lib/catalogue/client";
import { cn, formatNumber } from "@/lib/utils";
import { ActiveFilters } from "./ActiveFilters";
import { AlphabetIndex } from "./AlphabetIndex";
import { BoqDialog } from "./BoqDialog";
import { CardsView } from "./CardsView";
import { FiltersRail } from "./FiltersRail";
import { ScheduleTable } from "./ScheduleTable";
import { SearchBar } from "./SearchBar";
import {
  activeFilterCount,
  BATCH_SIZE,
  buildRows,
  categoryFacets,
  parseFilters,
  toSearchParams,
  typeFacets,
  type Filters,
  type SortKey,
  type ViewMode,
} from "./state";

const QUICK_PICKS = [
  { key: "palms", q: "Phoenix" },
  { key: "ghaf", q: "ghaf" },
  { key: "bougainvillea", q: "bougainvillea" },
  { key: "agave", q: "agave" },
] as const;

/** Height of the site header, which the filter rail and toolbar stick below. */
const HEADER_HEIGHT = 64;

/**
 * How far the list had grown, and for which filters. It outlives the view, so
 * going back from a species page finds the list as long as it was left and the
 * browser can restore the scroll position.
 */
let grown: { query: string; count: number } | undefined;

export function CatalogueView({ speciesCount }: { speciesCount: number }) {
  const t = useTranslations("catalogue");
  const common = useTranslations("common");
  const searchParams = useSearchParams();
  const catalogue = useCatalogue();

  const [filters, setFilters] = useState<Filters>(() =>
    parseFilters(new URLSearchParams(searchParams.toString())),
  );
  const filtersRef = useRef(filters);
  const searchRef = useRef<HTMLInputElement>(null);
  const resultsRef = useRef<HTMLDivElement>(null);
  const toolbarRef = useRef<HTMLDivElement>(null);
  const moreRef = useRef<HTMLDivElement>(null);
  const areaRef = useRef<HTMLDivElement>(null);
  const [query, setQuery] = useState(filters.q);
  const [visible, setVisible] = useState(() =>
    grown && grown.query === toSearchParams(filters).toString()
      ? grown.count
      : BATCH_SIZE,
  );
  const queryTimer = useRef<number | null>(null);

  const [filtersOpen, setFiltersOpen] = useState(false);
  const [boqOpen, setBoqOpen] = useState(false);

  const lines = useEnquiryStore((state) => state.lines);
  const enquiryIds = useMemo(() => new Set(lines.map((line) => line.plantId)), [lines]);

  /* URL is the record of state: every filter is mirrored, nothing is stored. */
  const apply = useCallback((patch: Partial<Filters>) => {
    const next = { ...filtersRef.current, ...patch };
    filtersRef.current = next;
    if (patch.q !== undefined) setQuery(patch.q);
    setFilters(next);
    const query = toSearchParams(next).toString();
    const url = `${window.location.pathname}${query ? `?${query}` : ""}`;
    window.history.replaceState(null, "", url);

    /* Row height is not a new list: the reader keeps their place. */
    if (Object.keys(patch).every((key) => key === "density")) return;
    setVisible(BATCH_SIZE);
    const top = resultsRef.current?.getBoundingClientRect().top ?? 0;
    if (top < HEADER_HEIGHT) {
      window.scrollTo({
        top: window.scrollY + top - HEADER_HEIGHT,
        behavior: "instant",
      });
    }
  }, []);

  /** Typing is immediate; the list re-filters once, 80ms after the last key. */
  const search = useCallback(
    (value: string) => {
      setQuery(value);
      if (queryTimer.current !== null) window.clearTimeout(queryTimer.current);
      queryTimer.current = window.setTimeout(() => {
        queryTimer.current = null;
        apply({ q: value });
      }, 80);
    },
    [apply],
  );

  const clearAll = useCallback(() => {
    apply({
      q: "",
      cats: [],
      native: false,
      type: "all",
      only: false,
      group: true,
      letter: "",
    });
  }, [apply]);

  /*
   * A link to the catalogue from the page itself (the header's category menu)
   * changes the query without remounting this view: adopt the new filters.
   * Our own replaceState writes the same query we already hold, so it is a no-op.
   */
  useEffect(() => {
    const incoming = new URLSearchParams(searchParams.toString());
    if (incoming.toString() === toSearchParams(filtersRef.current).toString()) return;
    const next = parseFilters(incoming);
    filtersRef.current = next;
    setFilters(next);
    setVisible(BATCH_SIZE);
    setQuery(next.q);
  }, [searchParams]);

  useEffect(() => {
    const onPopState = () => {
      const next = parseFilters(new URLSearchParams(window.location.search));
      filtersRef.current = next;
      setFilters(next);
      setVisible(BATCH_SIZE);
      setQuery(next.q);
    };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      const typing =
        target?.tagName === "INPUT" ||
        target?.tagName === "TEXTAREA" ||
        target?.tagName === "SELECT" ||
        target?.isContentEditable;
      if ((event.key === "k" || event.key === "K") && (event.metaKey || event.ctrlKey)) {
        event.preventDefault();
        searchRef.current?.focus();
        searchRef.current?.select();
      } else if (event.key === "/" && !typing) {
        event.preventDefault();
        searchRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  /* Adding a plant only changes the list while it is limited to the enquiry. */
  const onlyIds = filters.only ? enquiryIds : undefined;
  const { rows, letterCounts } = useMemo(
    () => buildRows(catalogue, filters, onlyIds),
    [catalogue, filters, onlyIds],
  );
  const categoryCounts = useMemo(
    () => categoryFacets(catalogue, filters, onlyIds),
    [catalogue, filters, onlyIds],
  );
  const typeCounts = useMemo(
    () => typeFacets(catalogue, filters, onlyIds),
    [catalogue, filters, onlyIds],
  );

  const visibleRows = useMemo(() => rows.slice(0, visible), [rows, visible]);

  useEffect(() => {
    grown = { query: toSearchParams(filters).toString(), count: visible };
  }, [filters, visible]);

  /*
   * Coming back to the list, the browser restores the scroll position. The
   * site's smooth scrolling would play that as a long run down from the top.
   */
  useLayoutEffect(() => {
    const root = document.documentElement;
    root.style.scrollBehavior = "auto";
    const timer = window.setTimeout(() => {
      root.style.scrollBehavior = "";
    }, 300);
    return () => {
      window.clearTimeout(timer);
      root.style.scrollBehavior = "";
    };
  }, []);

  /*
   * Grow the list well before its end comes into view. Observing again after
   * each batch reports at once, so a tall screen keeps filling until it is full.
   * The top margin covers a jump past the end of the list into the footer.
   */
  useEffect(() => {
    const more = moreRef.current;
    if (!more) return;
    const observer = new IntersectionObserver(
      (entries) => {
        /* A fast scroll can queue "out" and "in" together: the last one is current. */
        if (entries.at(-1)?.isIntersecting) setVisible((count) => count + BATCH_SIZE);
      },
      { rootMargin: "100000px 0px 1200px 0px" },
    );
    observer.observe(more);
    return () => observer.disconnect();
  }, [visible, rows.length]);

  const activeCount = activeFilterCount(filters);
  const plants = totalPlants(lines);

  const rail = (
    <FiltersRail
      filters={filters}
      categoryCounts={categoryCounts}
      typeCounts={typeCounts}
      enquiryCount={lines.length}
      onChange={apply}
      onClear={clearAll}
    />
  );

  const pickLetter = useCallback((letter: string) => apply({ letter }), [apply]);

  return (
    <div className="mx-auto max-w-[1680px] pb-16 sm:pb-0">
      <div className="print:hidden">
        <header className="band-deep px-4 pb-6 pt-8 md:px-8 md:pb-8 md:pt-12">
          <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-1">
            <h1 className="rise flex items-center gap-3 text-[clamp(2.2rem,4.4vw,3.6rem)] font-semibold leading-none tracking-[-0.03em] text-on-deep">
              <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-lime text-on-lime">
                <Layers aria-hidden="true" strokeWidth={1.6} className="h-5 w-5" />
              </span>
              {t("title")}
            </h1>
            <p className="hidden text-[12px] text-on-deep-muted md:block">
              {t("searchKeyHint")}
            </p>
          </div>
          <p className="rise mt-4 max-w-[62ch] text-[14px] leading-[1.6] text-on-deep-muted [--rise-delay:60ms] md:text-[16px]">
            {t("intro", {
              count: formatNumber(catalogue.plantCount),
              species: formatNumber(speciesCount),
              categories: formatNumber(catalogue.categoryCount),
            })}
          </p>
          <div className="rise mt-6 max-w-4xl [--rise-delay:120ms]">
            <SearchBar
              value={query}
              inputRef={searchRef}
              onChange={search}
              onPasteList={() => setBoqOpen(true)}
            />
          </div>
          <div className="mt-4 flex flex-wrap items-center gap-1.5">
            <span className="me-1 hidden text-[12px] text-on-deep-muted sm:inline">
              {t("quickPicks")}
            </span>
            {QUICK_PICKS.map((pick) => (
              <Button
                key={pick.key}
                type="button"
                variant="quiet"
                onClick={() => apply({ q: pick.q })}
                className={cn(
                  "h-8 min-h-0 border px-3 text-[12px]",
                  filters.q === pick.q
                    ? "border-lime bg-lime text-on-lime hover:bg-lime"
                    : "border-deep-rule text-on-deep-muted hover:border-on-deep-muted hover:bg-deep-raised hover:text-on-deep",
                )}
              >
                {t(`quickPick.${pick.key}`)}
              </Button>
            ))}
            <Button
              type="button"
              variant="quiet"
              onClick={() => apply({ native: !filters.native })}
              aria-pressed={filters.native}
              className={cn(
                "h-8 min-h-0 border px-3 text-[12px]",
                filters.native
                  ? "border-lime bg-lime text-on-lime hover:bg-lime"
                  : "border-deep-rule text-on-deep-muted hover:border-on-deep-muted hover:bg-deep-raised hover:text-on-deep",
              )}
            >
              {t("quickPick.native")}
            </Button>
          </div>
        </header>

        <div className="flex">
          <aside className="hidden w-[264px] shrink-0 border-e border-rule lg:block">
            <div className="sticky top-16 max-h-[calc(100dvh-4rem)] overflow-y-auto">
              {rail}
            </div>
          </aside>

          <div ref={resultsRef} className="min-w-0 flex-1">
            {/*
             * Count, index and active filters stay in view down the whole list.
             * No backdrop blur here: it would trap the phone's fixed A to Z strip.
             */}
            <div ref={toolbarRef} className="sticky top-16 z-20 bg-chalk">
              <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-b border-rule px-3 py-2">
                <div className="flex items-center gap-2">
                  <Button
                    type="button"
                    variant="secondary"
                    size="sm"
                    onClick={() => setFiltersOpen(true)}
                    className="h-8 gap-1.5 border-rule px-2 text-[12px] lg:hidden"
                  >
                    <SlidersHorizontal
                      aria-hidden="true"
                      className="h-3.5 w-3.5"
                      strokeWidth={1.6}
                    />
                    {t("filters")}
                    {activeCount > 0 ? (
                      <Badge variant="count" className="px-1">
                        {activeCount}
                      </Badge>
                    ) : null}
                  </Button>
                  <p className="text-[12px] text-slate" aria-live="polite">
                    {rows.length === 0
                      ? t("noMatches")
                      : t("plantCount", { count: rows.length })}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="hidden text-[12px] text-slate sm:inline">
                    {t("sort")}
                  </span>
                  <Select
                    value={filters.sort}
                    onValueChange={(value) => apply({ sort: value as SortKey })}
                  >
                    <SelectTrigger aria-label={t("sort")} className="h-8">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="az">{t("sortAz")}</SelectItem>
                      <SelectItem value="common">{t("sortCommon")}</SelectItem>
                      <SelectItem value="native">{t("sortNative")}</SelectItem>
                    </SelectContent>
                  </Select>

                  <div className="inline-flex overflow-hidden rounded-sm border border-rule bg-paper">
                    {(
                      [
                        ["cards", t("cards")],
                        ["table", t("table")],
                      ] as Array<[ViewMode, string]>
                    ).map(([value, label]) => (
                      <Button
                        key={value}
                        type="button"
                        variant="quiet"
                        onClick={() => apply({ view: value })}
                        aria-pressed={filters.view === value}
                        className={cn(
                          "h-8 rounded-none px-2 text-[11px]",
                          filters.view === value
                            ? "bg-lichen text-ink"
                            : "text-slate hover:text-ink",
                        )}
                      >
                        {label}
                      </Button>
                    ))}
                  </div>

                  {/* Density is a table concern: a card already sizes to its content. */}
                  {filters.view === "table" ? (
                    <div className="inline-flex overflow-hidden rounded-sm border border-rule bg-paper">
                      {(
                        [
                          ["comfortable", t("comfortable")],
                          ["compact", t("compact")],
                        ] as Array<["comfortable" | "compact", string]>
                      ).map(([value, label]) => (
                        <Button
                          key={value}
                          type="button"
                          variant="quiet"
                          onClick={() => apply({ density: value })}
                          aria-pressed={filters.density === value}
                          className={cn(
                            "h-8 rounded-none px-2 text-[11px]",
                            filters.density === value
                              ? "bg-lichen text-ink"
                              : "text-slate hover:text-ink",
                          )}
                        >
                          {label}
                        </Button>
                      ))}
                    </div>
                  ) : null}
                </div>
              </div>

              <AlphabetIndex
                value={filters.letter}
                counts={letterCounts}
                onChange={pickLetter}
                areaRef={areaRef}
                toolbarRef={toolbarRef}
              />

              <ActiveFilters filters={filters} onChange={apply} onClear={clearAll} />
            </div>

            {/* On a phone the A to Z strip sits on the right edge: keep cards clear of it. */}
            <div ref={areaRef} className="border-b border-rule pe-6 sm:pe-0">
              {rows.length === 0 ? (
                <EmptyState query={filters.q} onClear={clearAll} />
              ) : filters.view === "table" ? (
                <ScheduleTable
                  rows={visibleRows}
                  density={filters.density}
                  searchQuery={filters.q}
                />
              ) : (
                <CardsView rows={visibleRows} searchQuery={filters.q} />
              )}
            </div>

            {visible < rows.length ? <div ref={moreRef} aria-hidden="true" /> : null}
          </div>
        </div>
      </div>

      {/* Mobile: filters sheet and enquiry sheet */}
      <Dialog open={filtersOpen} onOpenChange={setFiltersOpen}>
        <DialogContent side="end" title={t("filters")} closeLabel={common("close")}>
          <div className="border-b border-rule px-4 py-3 pe-14">
            <h2 className="text-[15px] font-semibold text-ink">{t("filters")}</h2>
          </div>
          {rail}
        </DialogContent>
      </Dialog>

      <BoqDialog open={boqOpen} onOpenChange={setBoqOpen} />

      {/* From sm up the header carries the Enquiry button; a phone gets this bar. */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-rule bg-paper p-2 sm:hidden">
        <Button asChild className="h-11 w-full justify-between gap-3 px-4">
          <Link href="/enquiry">
            <span className="text-[13px] font-medium">
              {lines.length > 0 ? t("openList") : common("startEnquiry")}
            </span>
            <span className="num text-[12px]">
              {formatNumber(lines.length)} · {formatNumber(plants)}
            </span>
          </Link>
        </Button>
      </div>
    </div>
  );
}

function EmptyState({ query, onClear }: { query: string; onClear: () => void }) {
  const t = useTranslations("catalogue");
  const common = useTranslations("common");
  const [name, setName] = useState(query);
  const [type, setType] = useState<SpecType>("other");
  const addCustomPlant = useEnquiryStore((state) => state.addCustomPlant);

  return (
    <div className="px-5 py-8">
      <p className="text-[15px] font-medium text-ink">{t("noResults")}</p>
      {query ? (
        <p className="mt-1 text-[12px] text-slate" dir="auto">
          {query}
        </p>
      ) : null}
      <Button variant="secondary" onClick={onClear} className="mt-3 h-9 px-3 text-[12px]">
        {t("tryAgain")}
      </Button>

      <form
        className="mt-6 max-w-md border border-rule bg-paper p-3"
        onSubmit={(event) => {
          event.preventDefault();
          const value = name.trim();
          if (!value) return;
          addCustomPlant({ name: value, specType: type });
          setName("");
        }}
      >
        <p className="mono-label">
          {t("addCustom", { query: name.trim() || query || "..." })}
        </p>
        <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-[1fr_auto_auto]">
          <Input
            value={name}
            onChange={(event) => setName(event.target.value)}
            aria-label={t("customName")}
            placeholder={t("customName")}
            className="h-9 px-2 text-[13px]"
          />
          <Select value={type} onValueChange={(value) => setType(value as SpecType)}>
            <SelectTrigger aria-label={t("customType")} className="h-9">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {(["other", "palm", "tree", "shrub", "groundcover"] as const).map(
                (value) => (
                  <SelectItem key={value} value={value}>
                    {t(`customTypes.${value}`)}
                  </SelectItem>
                ),
              )}
            </SelectContent>
          </Select>
          <Button type="submit" className="h-9 px-3 text-[12px]">
            {t("customSubmit")}
          </Button>
        </div>
        <p className="mt-1 text-[11px] text-slate">{common("noPriceNote")}</p>
      </form>
    </div>
  );
}
