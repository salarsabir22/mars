import type { ReactNode } from "react";
import type { PhotoSource } from "@/config/photos";
import { Photo } from "@/components/site/Photo";
import { cn } from "@/lib/utils";

type Props = {
  title: ReactNode;
  intro?: ReactNode;
  actions?: ReactNode;
  /** A short label above the title. */
  eyebrow?: ReactNode;
  /** The photograph behind the header. Without one the band is plain. */
  photo?: PhotoSource;
  /** "lead" is for pages that open with a statement rather than a title. */
  size?: "lead" | "default";
  /** Anything that belongs on the band under the intro, such as key figures. */
  children?: ReactNode;
  className?: string;
};

/**
 * The opening of a page: a photograph with one statement, one paragraph and
 * optional actions set over it.
 */
export function PageHeader({
  title,
  intro,
  actions,
  eyebrow,
  photo,
  size = "default",
  children,
  className,
}: Props) {
  return (
    <header
      className={cn(
        "band-deep relative isolate overflow-hidden",
        photo && "flex min-h-[34rem] flex-col justify-end md:min-h-[40rem]",
        className,
      )}
    >
      {photo ? (
        <>
          <Photo
            photo={photo}
            sizes="100vw"
            preload
            decorative
            className="-z-20 animate-[slowZoom_24s_ease-out_both] motion-reduce:animate-none"
          />
          <div aria-hidden="true" className="photo-scrim absolute inset-0 -z-10" />
        </>
      ) : null}
      <div className="mx-auto w-full max-w-[1680px] px-5 pb-12 pt-16 md:px-10 md:pb-16 md:pt-24">
        {eyebrow ? (
          <p className="rise mb-5 text-[13px] font-medium uppercase tracking-[0.2em] text-lime">
            {eyebrow}
          </p>
        ) : null}
        <h1
          className={cn(
            "rise font-display tracking-[-0.015em] text-on-deep [--rise-delay:60ms]",
            size === "lead"
              ? "max-w-[18ch] text-[clamp(3rem,7vw,6.5rem)] leading-[0.94]"
              : "max-w-[20ch] text-[clamp(2.8rem,6vw,5.5rem)] leading-[0.96]",
          )}
        >
          {title}
        </h1>
        {intro ? (
          <p className="rise mt-6 max-w-[56ch] text-[16px] leading-[1.65] text-on-deep/85 [--rise-delay:120ms] md:text-[18px]">
            {intro}
          </p>
        ) : null}
        {actions ? (
          <div className="rise mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 [--rise-delay:180ms]">
            {actions}
          </div>
        ) : null}
        {children ? <div className="rise mt-10 [--rise-delay:240ms]">{children}</div> : null}
      </div>
    </header>
  );
}
