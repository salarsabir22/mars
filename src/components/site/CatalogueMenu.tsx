"use client";

import { useEffect, useId, useRef, useState } from "react";
import { ChevronDown, Leaf } from "lucide-react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { useCatalogue } from "@/lib/catalogue/client";
import {
  ACCENT,
  CATEGORY_ACCENT,
  CategoryIcon,
} from "@/components/site/category-visuals";
import { cn, formatNumber } from "@/lib/utils";

export const NATIVE_HREF = "/catalogue?native=1";

export function categoryHref(slug: string) {
  return `/catalogue?cat=${slug}`;
}

type Props = {
  label: string;
  active: boolean;
};

/**
 * Desktop: Catalogue opens a panel of categories on hover, or on the chevron
 * for touch and keyboard. The word itself still goes to the full catalogue.
 */
export function CatalogueMenu({ label, active }: Props) {
  const t = useTranslations("nav");
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const closeTimer = useRef<number | undefined>(undefined);
  /* Set when hover opened the panel, so the click that follows keeps it open. */
  const hoverOpened = useRef(false);
  const { plantCount } = useCatalogue();
  const panelId = useId();

  useEffect(() => {
    if (!open) return;
    const onPointer = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        rootRef.current?.querySelector<HTMLButtonElement>("button")?.focus();
      }
    };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  useEffect(() => () => window.clearTimeout(closeTimer.current), []);

  const show = () => {
    window.clearTimeout(closeTimer.current);
    if (!open) hoverOpened.current = true;
    setOpen(true);
  };
  /* A short grace period, so the pointer can cross the gap into the panel. */
  const hide = () => {
    window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(() => {
      hoverOpened.current = false;
      setOpen(false);
    }, 140);
  };

  return (
    <div
      ref={rootRef}
      className="relative flex items-center"
      onPointerEnter={(event) => {
        if (event.pointerType === "mouse") show();
      }}
      onPointerLeave={(event) => {
        if (event.pointerType === "mouse") hide();
      }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
          setOpen(false);
        }
      }}
    >
      <Link
        href="/catalogue"
        aria-current={active ? "page" : undefined}
        onClick={() => setOpen(false)}
        className={cn(
          "inline-flex min-h-9 items-center rounded-full ps-3.5 pe-1 text-[14px] transition-colors duration-[160ms]",
          active ? "bg-ink text-chalk" : "text-slate hover:bg-lichen hover:text-ink",
        )}
      >
        {label}
      </Link>
      <button
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        aria-label={t("categories")}
        onClick={() => {
          if (hoverOpened.current) {
            hoverOpened.current = false;
            setOpen(true);
          } else {
            setOpen((value) => !value);
          }
        }}
        className="inline-flex h-8 w-7 items-center justify-center rounded-full text-slate transition-colors duration-[120ms] hover:text-ink"
      >
        <ChevronDown
          aria-hidden="true"
          strokeWidth={1.8}
          className={cn(
            "h-3.5 w-3.5 transition-transform duration-[160ms]",
            open && "rotate-180",
          )}
        />
      </button>

      <div
        id={panelId}
        hidden={!open}
        className="absolute start-[-1.25rem] top-full z-50 pt-3"
      >
        <div className="anim-dialog w-[min(560px,calc(100vw-2rem))] overflow-hidden rounded-lg border border-rule bg-paper shadow-lift">
          <div className="flex items-baseline justify-between border-b border-rule px-4 py-2.5">
            <span className="mono-label">{t("categories")}</span>
            <Link
              href="/catalogue"
              onClick={() => setOpen(false)}
              className="text-[12px] text-slate underline decoration-rule decoration-1 underline-offset-4 hover:text-ink hover:decoration-forest"
            >
              {t("allPlants", { count: formatNumber(plantCount) })}
            </Link>
          </div>
          <CategoryLinks onPick={() => setOpen(false)} />
        </div>
      </div>
    </div>
  );
}

/** The menu's links, shared by the desktop panel and the mobile drawer. */
export function CategoryLinks({
  onPick,
  variant = "panel",
}: {
  onPick?: () => void;
  variant?: "panel" | "drawer";
}) {
  const t = useTranslations("nav");
  const drawer = variant === "drawer";
  const catalogue = useCatalogue();
  /*
   * The twelve growing categories. The indigenous category is reached through
   * "Native to UAE", which is the wider native-only filter across every category.
   */
  const menuCategories = catalogue.categories.filter(
    (category) => category.slug !== "indigenous-plants-of-uae",
  );

  return (
    <div>
      <ul
        className={cn(
          "grid",
          drawer ? "grid-cols-2 gap-x-4" : "grid-cols-2 gap-x-2 p-2 sm:grid-cols-3",
        )}
      >
        {menuCategories.map((category) => {
          const tone = ACCENT[CATEGORY_ACCENT[category.slug]];
          return (
            <li key={category.slug}>
              <Link
                href={categoryHref(category.slug)}
                onClick={onPick}
                className={cn(
                  "flex items-center gap-2 rounded-md text-ink transition-colors duration-[120ms]",
                  drawer
                    ? "min-h-11 text-[15px]"
                    : "min-h-9 px-2 text-[13px] hover:bg-lichen",
                )}
              >
                <CategoryIcon
                  slug={category.slug}
                  className={cn("h-3.5 w-3.5 shrink-0", tone.text)}
                />
                <span className="min-w-0 flex-1 truncate">{category.name}</span>
                <span className="num text-[10px] text-slate">{category.count}</span>
              </Link>
            </li>
          );
        })}
      </ul>
      <Link
        href={NATIVE_HREF}
        onClick={onPick}
        className={cn(
          "flex items-center gap-2 border-t border-rule bg-sand/60 text-ink transition-colors duration-[120ms] hover:bg-sand",
          drawer ? "mt-1 min-h-12 px-2 text-[15px]" : "min-h-11 px-4 text-[13px]",
        )}
      >
        <Leaf
          aria-hidden="true"
          strokeWidth={1.6}
          className="h-4 w-4 shrink-0 text-sand-ink"
        />
        <span className="flex-1 font-medium">{t("nativeToUae")}</span>
        <span className="num text-[10px] text-slate">{catalogue.nativeLineCount}</span>
      </Link>
    </div>
  );
}
