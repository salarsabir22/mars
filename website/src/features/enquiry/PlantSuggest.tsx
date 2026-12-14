"use client";

import { Check, Plus, Search, X } from "lucide-react";
import { useId, useMemo, useRef, useState, type RefObject } from "react";
import { useTranslations } from "next-intl";
import { BotanicalName } from "@/components/BotanicalName";
import { Badge } from "@/components/ui/badge";
import { CategoryIcon } from "@/components/site/category-visuals";
import type { Plant } from "@/lib/catalogue/types";
import { useCatalogue } from "@/lib/catalogue/client";
import { useEnquiryStore } from "@/store/enquiry";
import { cn } from "@/lib/utils";

const LIMIT = 8;

type Props = {
  inputRef?: RefObject<HTMLInputElement | null>;
};

/**
 * Step 1's way in: type a botanical or common name and the catalogue answers
 * as you type. Each variant is its own suggestion, so picking one is picking
 * the size line. A name the catalogue does not hold can still go on the list
 * as a custom plant.
 */
export function PlantSuggest({ inputRef }: Props) {
  const t = useTranslations("enquiry.suggest");
  const common = useTranslations("common");
  const id = useId();
  const { searchPlants } = useCatalogue();
  const listId = `${id}-list`;
  const ownRef = useRef<HTMLInputElement>(null);
  const ref = inputRef ?? ownRef;

  const lines = useEnquiryStore((state) => state.lines);
  const addPlant = useEnquiryStore((state) => state.addPlant);
  const addCustomPlant = useEnquiryStore((state) => state.addCustomPlant);

  const [value, setValue] = useState("");
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const [added, setAdded] = useState<string | null>(null);

  const term = value.trim();
  const matches = useMemo(
    () => (term.length >= 2 ? searchPlants(term).slice(0, LIMIT) : []),
    [term, searchPlants],
  );
  const inList = useMemo(() => new Set(lines.map((line) => line.plantId)), [lines]);

  /* The last option is always "add as typed", so nothing typed is a dead end. */
  const optionCount = term.length >= 2 ? matches.length + 1 : 0;
  const showList = open && optionCount > 0;

  const reset = (message: string) => {
    setAdded(message);
    setValue("");
    setActive(0);
    setOpen(false);
    ref.current?.focus();
  };

  const choose = (index: number) => {
    const plant = matches[index];
    if (plant) {
      addPlant(plant);
      reset(plant.variant ? `${plant.botanical} ${plant.variant}` : plant.botanical);
    } else if (term) {
      addCustomPlant({ name: term, specType: "other" });
      reset(term);
    }
  };

  return (
    <div className="relative">
      <label htmlFor={`${id}-input`} className="mono-label">
        {t("label")}
      </label>
      <div className="relative mt-1.5">
        <Search
          aria-hidden="true"
          strokeWidth={1.6}
          className="pointer-events-none absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate"
        />
        <input
          ref={ref}
          id={`${id}-input`}
          type="text"
          role="combobox"
          autoComplete="off"
          spellCheck={false}
          aria-autocomplete="list"
          aria-expanded={showList}
          aria-controls={listId}
          aria-activedescendant={showList ? `${id}-opt-${active}` : undefined}
          value={value}
          placeholder={t("placeholder")}
          onChange={(event) => {
            setValue(event.target.value);
            setActive(0);
            setOpen(true);
            setAdded(null);
          }}
          onFocus={() => setOpen(true)}
          onBlur={() => setOpen(false)}
          onKeyDown={(event) => {
            if (event.key === "ArrowDown" && optionCount > 0) {
              event.preventDefault();
              setOpen(true);
              setActive((current) => (current + 1) % optionCount);
            } else if (event.key === "ArrowUp" && optionCount > 0) {
              event.preventDefault();
              setOpen(true);
              setActive((current) => (current - 1 + optionCount) % optionCount);
            } else if (event.key === "Enter" && showList) {
              event.preventDefault();
              choose(active);
            } else if (event.key === "Escape") {
              if (showList) setOpen(false);
              else setValue("");
            }
          }}
          className="h-12 w-full rounded-sm border border-ink/70 bg-paper ps-10 pe-10 text-[15px] text-ink placeholder:text-slate focus:border-forest focus:outline-none focus:ring-2 focus:ring-forest/25"
        />
        {value ? (
          <button
            type="button"
            onMouseDown={(event) => event.preventDefault()}
            onClick={() => {
              setValue("");
              ref.current?.focus();
            }}
            aria-label={t("clear")}
            className="absolute end-1 top-1/2 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center text-slate hover:text-ink"
          >
            <X aria-hidden="true" className="h-4 w-4" strokeWidth={1.6} />
          </button>
        ) : null}
        {showList ? (
          <ul
            id={listId}
            role="listbox"
            aria-label={t("label")}
            className="absolute inset-x-0 top-full mt-1 z-30 max-h-[min(60vh,440px)] overflow-y-auto rounded-sm border border-rule bg-paper shadow-lg"
          >
            {matches.map((plant, index) => (
              <SuggestionRow
                key={plant.id}
                id={`${id}-opt-${index}`}
                plant={plant}
                active={index === active}
                inList={inList.has(plant.id)}
                inListLabel={t("inList")}
                nativeLabel={common("native")}
                onHover={() => setActive(index)}
                onChoose={() => choose(index)}
              />
            ))}
            <li
              id={`${id}-opt-${matches.length}`}
              role="option"
              aria-selected={active === matches.length}
              onMouseDown={(event) => event.preventDefault()}
              onMouseEnter={() => setActive(matches.length)}
              onClick={() => choose(matches.length)}
              className={cn(
                "flex cursor-pointer items-center gap-2 border-t border-rule px-3 py-2.5 text-[13px]",
                active === matches.length ? "bg-lichen text-ink" : "text-slate",
              )}
            >
              <Plus aria-hidden="true" className="h-3.5 w-3.5 shrink-0" strokeWidth={2} />
              <span className="min-w-0 truncate">
                {matches.length === 0 ? t("noMatch") + " " : ""}
                {t("addCustom", { name: term })}
              </span>
            </li>
          </ul>
        ) : null}
      </div>

      <p className="mt-1.5 min-h-4 text-[11px] text-slate" aria-live="polite">
        {added ? (
          <span className="inline-flex items-center gap-1 text-success">
            <Check aria-hidden="true" className="h-3 w-3" strokeWidth={2} />
            {t("added", { name: added })}
          </span>
        ) : (
          t("hint")
        )}
      </p>
    </div>
  );
}

function SuggestionRow({
  id,
  plant,
  active,
  inList,
  inListLabel,
  nativeLabel,
  onHover,
  onChoose,
}: {
  id: string;
  plant: Plant;
  active: boolean;
  inList: boolean;
  inListLabel: string;
  nativeLabel: string;
  onHover: () => void;
  onChoose: () => void;
}) {
  const category = useCatalogue().categoryBySlug.get(plant.category);

  return (
    <li
      id={id}
      role="option"
      aria-selected={active}
      onMouseDown={(event) => event.preventDefault()}
      onMouseEnter={onHover}
      onClick={onChoose}
      className={cn(
        "flex cursor-pointer items-start gap-3 border-b border-rule/60 px-3 py-2.5 last:border-b-0",
        active ? "bg-lichen" : "bg-paper",
      )}
    >
      <span className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center border border-rule bg-chalk text-slate">
        <CategoryIcon slug={plant.category} className="h-3.5 w-3.5" />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-[14px] leading-snug text-ink">
          <BotanicalName name={plant.botanical} variant={plant.variant} />
        </span>
        <span className="mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-[12px] text-slate">
          {plant.commonName ? <span>{plant.commonName}</span> : null}
          {plant.commonName && category ? <span aria-hidden="true">·</span> : null}
          {category ? <span>{category.name}</span> : null}
          {plant.isNative ? <Badge variant="native">{nativeLabel}</Badge> : null}
        </span>
      </span>
      <span className="mt-1 shrink-0 font-mono text-[10px] uppercase tracking-[0.08em] text-slate">
        {inList ? (
          inListLabel
        ) : (
          <Plus aria-hidden="true" className="h-4 w-4" strokeWidth={2} />
        )}
      </span>
    </li>
  );
}
