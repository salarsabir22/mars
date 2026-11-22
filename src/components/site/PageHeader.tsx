import type { ReactNode } from "react";
import { ACCENT, type AccentKey } from "@/components/site/category-visuals";
import { cn } from "@/lib/utils";

type Props = {
  title: ReactNode;
  intro?: ReactNode;
  actions?: ReactNode;
  /** A single mark that names the kind of page. */
  icon?: ReactNode;
  accent?: AccentKey;
  /** "lead" is for pages that open with a statement rather than a title. */
  size?: "lead" | "default";
  className?: string;
};

/**
 * The opening of a page: one statement, one paragraph, optional actions.
 * The drawing-set sheet codes and revision marks that used to sit here were
 * decoration, and every page carried the same ones.
 */
export function PageHeader({
  title,
  intro,
  actions,
  icon,
  accent = "forest",
  size = "default",
  className,
}: Props) {
  const tone = ACCENT[accent];

  return (
    <header
      className={cn(
        "border-b border-rule px-5 pb-10 pt-10 md:px-10 md:pb-14 md:pt-14",
        className,
      )}
    >
      {icon ? (
        <span
          className={cn(
            "mb-5 inline-flex h-11 w-11 items-center justify-center border border-rule",
            tone.soft,
            tone.text,
          )}
        >
          {icon}
        </span>
      ) : null}
      <h1
        className={cn(
          "font-semibold tracking-[-0.02em] text-ink",
          size === "lead"
            ? "max-w-[22ch] text-[clamp(2.4rem,5vw,4rem)] leading-[1.01]"
            : "max-w-[24ch] text-[clamp(2rem,3.6vw,3.1rem)] leading-[1.03]",
        )}
      >
        {title}
      </h1>
      {intro ? (
        <p className="mt-5 max-w-[54ch] text-[16px] leading-[1.65] text-slate md:text-[17px]">
          {intro}
        </p>
      ) : null}
      {actions ? (
        <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">{actions}</div>
      ) : null}
    </header>
  );
}
