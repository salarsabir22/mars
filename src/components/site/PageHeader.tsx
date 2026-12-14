import type { ReactNode } from "react";
import { ACCENT, type AccentKey } from "@/components/site/category-visuals";
import { cn } from "@/lib/utils";

type Props = {
  title: ReactNode;
  intro?: ReactNode;
  actions?: ReactNode;
  /** A single mark that names the kind of page. */
  icon?: ReactNode;
  /** A short label above the title. */
  eyebrow?: ReactNode;
  accent?: AccentKey;
  /** "lead" is for pages that open with a statement rather than a title. */
  size?: "lead" | "default";
  /** Anything that belongs on the band under the intro, such as key figures. */
  children?: ReactNode;
  className?: string;
};

/**
 * The opening of a page: a deep band with one statement, one paragraph and
 * optional actions. The accent tints the icon tile so each page keeps the
 * identity colour it had before.
 */
export function PageHeader({
  title,
  intro,
  actions,
  icon,
  eyebrow,
  accent = "forest",
  size = "default",
  children,
  className,
}: Props) {
  const tone = ACCENT[accent];

  return (
    <header
      className={cn(
        "band-deep relative overflow-hidden px-5 pb-12 pt-12 md:px-10 md:pb-16 md:pt-16",
        className,
      )}
    >
      {icon || eyebrow ? (
        <div className="rise mb-6 flex items-center gap-3">
          {icon ? (
            <span
              className={cn(
                "inline-flex h-11 w-11 items-center justify-center rounded-md",
                tone.soft,
                tone.text,
              )}
            >
              {icon}
            </span>
          ) : null}
          {eyebrow ? (
            <span className="mono-label-accent text-lime">{eyebrow}</span>
          ) : null}
        </div>
      ) : null}
      <h1
        className={cn(
          "rise font-semibold tracking-[-0.03em] text-on-deep [--rise-delay:60ms]",
          size === "lead"
            ? "max-w-[20ch] text-(length:--text-display) leading-[0.98]"
            : "max-w-[22ch] text-[clamp(2.2rem,4.2vw,3.6rem)] leading-[1.02]",
        )}
      >
        {title}
      </h1>
      {intro ? (
        <p className="rise mt-6 max-w-[56ch] text-[16px] leading-[1.65] text-on-deep-muted [--rise-delay:120ms] md:text-[18px]">
          {intro}
        </p>
      ) : null}
      {actions ? (
        <div className="rise mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 [--rise-delay:180ms]">
          {actions}
        </div>
      ) : null}
      {children ? (
        <div className="rise mt-10 [--rise-delay:240ms]">{children}</div>
      ) : null}
    </header>
  );
}
