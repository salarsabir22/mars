"use client";

import { useEffect, useRef, useState, type RefObject } from "react";
import { useTranslations } from "next-intl";
import { cn } from "@/lib/utils";
import { ALPHABET } from "./state";

type Props = {
  /** The active letter, or "" for all. */
  value: string;
  /** Rows per letter under the other filters; a letter with none is dimmed. */
  counts: ReadonlyMap<string, number>;
  onChange: (letter: string) => void;
  /** The results area: the phone strip stays inside it, clear of the search. */
  areaRef: RefObject<HTMLElement | null>;
  /** The sticky toolbar this sits in: the phone strip starts below it. */
  toolbarRef: RefObject<HTMLElement | null>;
};

/**
 * The A to Z index. From sm up it is a bar in the sticky toolbar; on a phone it
 * is the contacts-style strip on the screen edge, which takes a tap or a
 * finger slid down the letters.
 */
export function AlphabetIndex({ value, counts, onChange, areaRef, toolbarRef }: Props) {
  const t = useTranslations("catalogue");

  const available = (letter: string) => (counts.get(letter) ?? 0) > 0;

  return (
    <>
      <nav
        aria-label={t("alphabet.label")}
        className="hidden border-b border-rule px-3 py-1.5 sm:block"
      >
        <ul className="flex flex-wrap items-center gap-0.5">
          <li>
            <button
              type="button"
              onClick={() => onChange("")}
              aria-pressed={value === ""}
              className={cn(
                "inline-flex h-7 items-center rounded-sm px-2 font-mono text-[11px] uppercase tracking-[0.08em] transition-colors duration-[120ms]",
                value === ""
                  ? "bg-forest text-on-forest"
                  : "text-slate hover:bg-lichen hover:text-ink",
              )}
            >
              {t("alphabet.all")}
            </button>
          </li>
          {ALPHABET.map((letter) => {
            const active = value === letter;
            const has = available(letter);
            return (
              <li key={letter}>
                <button
                  type="button"
                  onClick={() => onChange(active ? "" : letter)}
                  aria-pressed={active}
                  disabled={!has && !active}
                  aria-label={t("alphabet.letter", {
                    letter,
                    count: counts.get(letter) ?? 0,
                  })}
                  className={cn(
                    "inline-flex h-7 w-7 items-center justify-center rounded-sm font-mono text-[12px] transition-colors duration-[120ms]",
                    active
                      ? "bg-forest text-on-forest"
                      : has
                        ? "text-ink hover:bg-lichen"
                        : "cursor-default text-slate/40",
                  )}
                >
                  {letter}
                </button>
              </li>
            );
          })}
        </ul>
      </nav>

      <EdgeScrubber
        value={value}
        available={available}
        onChange={onChange}
        areaRef={areaRef}
        toolbarRef={toolbarRef}
      />
    </>
  );
}

const ITEMS = ["", ...ALPHABET];

function EdgeScrubber({
  value,
  available,
  onChange,
  areaRef,
  toolbarRef,
}: {
  value: string;
  available: (letter: string) => boolean;
  onChange: (letter: string) => void;
  areaRef: RefObject<HTMLElement | null>;
  toolbarRef: RefObject<HTMLElement | null>;
}) {
  const t = useTranslations("catalogue");
  const listRef = useRef<HTMLDivElement>(null);
  const [dragging, setDragging] = useState(false);
  const [bubble, setBubble] = useState<string | null>(null);
  const last = useRef<string | null>(null);
  const [layout, setLayout] = useState<{ top: number; item: number } | null>(null);

  /*
   * The strip lives inside the visible part of the results, between the sticky
   * toolbar and the enquiry bar (64px). Until the cards have room for a
   * usable strip it stays out of the way.
   */
  useEffect(() => {
    let frame = 0;
    const measure = () => {
      frame = 0;
      const rect = areaRef.current?.getBoundingClientRect();
      if (!rect) return setLayout(null);
      const toolbar = toolbarRef.current?.getBoundingClientRect().bottom ?? 64;
      const top = Math.max(rect.top, toolbar) + 8;
      const bottom = Math.min(rect.bottom - 8, window.innerHeight - 72);
      const space = bottom - top - 14;
      const item = Math.min(20, space / ITEMS.length);
      if (item < 12) return setLayout(null);
      setLayout({ top: top + (space - item * ITEMS.length) / 2, item });
    };
    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(measure);
    };
    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [areaRef, toolbarRef]);

  /** The letter under the finger, by position along the strip. */
  const pick = (clientY: number) => {
    const rect = listRef.current?.getBoundingClientRect();
    if (!rect || rect.height === 0) return;
    const ratio = (clientY - rect.top) / rect.height;
    const index = Math.min(
      ITEMS.length - 1,
      Math.max(0, Math.floor(ratio * ITEMS.length)),
    );
    const letter = ITEMS[index] ?? "";
    if (letter !== "" && !available(letter)) return;
    setBubble(letter === "" ? t("alphabet.all") : letter);
    if (last.current === letter) return;
    last.current = letter;
    onChange(letter);
  };

  /* Keep it mounted while a finger is on it, even if the page moves under it. */
  if (!layout && !dragging) return null;

  return (
    <div
      className="fixed end-0.5 z-30 sm:hidden"
      style={layout ? { top: layout.top } : undefined}
    >
      {bubble && dragging ? (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute end-9 top-1/2 flex h-14 min-w-14 -translate-y-1/2 items-center justify-center rounded-sm bg-forest px-2 font-mono text-[22px] text-on-forest shadow-lg"
        >
          {bubble}
        </span>
      ) : null}
      <div
        ref={listRef}
        role="group"
        aria-label={t("alphabet.label")}
        onPointerDown={(event) => {
          event.currentTarget.setPointerCapture(event.pointerId);
          last.current = null;
          setDragging(true);
          pick(event.clientY);
        }}
        onPointerMove={(event) => {
          if (dragging) pick(event.clientY);
        }}
        onPointerUp={() => setDragging(false)}
        onPointerCancel={() => setDragging(false)}
        className={cn(
          "flex touch-none select-none flex-col items-center rounded-full border border-rule px-0.5 py-1.5 transition-colors duration-[120ms]",
          dragging ? "bg-lichen" : "bg-chalk/90",
        )}
      >
        {ITEMS.map((letter) => {
          const active = value === letter;
          const has = letter === "" || available(letter);
          return (
            <button
              key={letter || "all"}
              type="button"
              tabIndex={-1}
              aria-pressed={active}
              aria-label={letter === "" ? t("alphabet.all") : letter}
              disabled={!has && !active}
              style={layout ? { height: layout.item } : undefined}
              className={cn(
                "pointer-events-none flex h-4 w-5 items-center justify-center rounded-full font-mono text-[10px] leading-none",
                active ? "bg-forest text-on-forest" : has ? "text-ink" : "text-slate/35",
              )}
            >
              {letter === "" ? "•" : letter}
            </button>
          );
        })}
      </div>
    </div>
  );
}
