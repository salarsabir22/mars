"use client";

import { ClipboardPaste, Search, X } from "lucide-react";
import { useTranslations } from "next-intl";
import type { Ref } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useCatalogue } from "@/lib/catalogue/client";
import { formatNumber } from "@/lib/utils";

type Props = {
  value: string;
  onChange: (value: string) => void;
  onPasteList: () => void;
  inputRef?: Ref<HTMLInputElement>;
};

/**
 * Controlled search input. The parent debounces the query by 80ms, so the
 * table never re-filters mid-keystroke and the caret never jumps.
 */
export function SearchBar({ value, onChange, onPasteList, inputRef }: Props) {
  const t = useTranslations("catalogue");
  const { plantCount } = useCatalogue();

  return (
    <div className="flex flex-col gap-2 sm:flex-row sm:items-stretch">
      <div className="relative flex-1">
        <Search
          aria-hidden="true"
          className="pointer-events-none absolute start-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate"
          strokeWidth={1.5}
        />
        <Input
          ref={inputRef}
          type="text"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Escape" && value) {
              event.stopPropagation();
              onChange("");
            }
          }}
          placeholder={t("searchPlaceholder", { count: formatNumber(plantCount) })}
          aria-label={t("searchLabel")}
          autoComplete="off"
          autoCorrect="off"
          spellCheck={false}
          enterKeyHint="search"
          className="h-12 rounded-full border-transparent ps-11 pe-12 text-[16px] shadow-soft"
        />
        {value ? (
          <Button
            type="button"
            variant="quiet"
            size="icon"
            onClick={() => onChange("")}
            aria-label={t("clearSearch")}
            className="absolute end-1.5 top-1/2 h-9 w-9 -translate-y-1/2"
          >
            <X aria-hidden="true" className="h-4 w-4" strokeWidth={1.5} />
          </Button>
        ) : null}
      </div>

      <Button
        type="button"
        variant="lime"
        onClick={onPasteList}
        className="min-h-12 whitespace-nowrap text-[14px]"
      >
        <ClipboardPaste aria-hidden="true" className="h-4 w-4" strokeWidth={1.5} />
        {t("pasteList")}
      </Button>
    </div>
  );
}
