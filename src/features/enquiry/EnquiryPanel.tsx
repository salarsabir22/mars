"use client";

import { ClipboardPaste, Search, Undo2 } from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { incompleteLines } from "@/lib/enquiry-types";
import { totalPlants } from "@/lib/enquiry-message";
import { useEnquiryStore } from "@/store/enquiry";
import { cn } from "@/lib/utils";
import { EnquiryLines } from "./EnquiryLines";
import { EnquiryDetailsForm } from "./EnquiryDetailsForm";
import { EnquiryReview } from "./EnquiryReview";

type Props = {
  onPasteList: () => void;
  onFocusSearch: () => void;
  /** Shown at the top of step 1: the enquiry page's plant search. */
  search?: ReactNode;
  className?: string;
};

export function EnquiryPanel({ onPasteList, onFocusSearch, search, className }: Props) {
  const t = useTranslations("enquiry");
  const common = useTranslations("common");
  const lines = useEnquiryStore((state) => state.lines);
  const step = useEnquiryStore((state) => state.step);
  const setStep = useEnquiryStore((state) => state.setStep);
  const undo = useEnquiryStore((state) => state.undo);

  // Removal is undone from the panel, not from a toast: a bottom toast would sit
  // behind the full-width sheet on a phone, outside the dialog for screen
  // readers, and would vanish with the list when the last line goes.
  const [removed, setRemoved] = useState<string | null>(null);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const rememberRemoval = (name: string) => {
    setRemoved(name);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setRemoved(null), 8000);
  };

  const revertRemoval = () => {
    window.clearTimeout(timer.current);
    setRemoved(null);
    undo();
  };

  const incomplete = incompleteLines(lines);
  const plants = totalPlants(lines);
  const steps = [t("steps.plants"), t("steps.details"), t("steps.review")] as const;

  return (
    <div className={cn("flex flex-col bg-paper", className)}>
      <div className="shrink-0 border-b border-rule px-4 pb-2 pt-3">
        <div className="flex items-baseline justify-between gap-2">
          <h2 className="text-[15px] font-semibold text-ink">{t("title")}</h2>
          <span className="mono-label">{t("step", { current: step })}</span>
        </div>
        <p className="mt-0.5 text-[11px] text-slate">{t("saved")}</p>

        <ol className="mt-2 grid grid-cols-3 gap-1" aria-label={t("title")}>
          {steps.map((label, index) => {
            const value = (index + 1) as 1 | 2 | 3;
            const current = step === value;
            const locked = value > 1 && lines.length === 0;
            return (
              <li key={label}>
                <Button
                  variant="quiet"
                  aria-current={current ? "step" : undefined}
                  disabled={locked}
                  onClick={() => setStep(value)}
                  className={cn(
                    "h-auto w-full justify-start gap-1 rounded-none border-b-2 px-0 pb-1 pt-0 text-start text-[11px] hover:bg-transparent",
                    current
                      ? "border-forest font-medium text-ink"
                      : "border-transparent text-slate hover:text-ink",
                  )}
                >
                  <span className="num text-[9px]">{value}</span>
                  {label}
                </Button>
              </li>
            );
          })}
        </ol>
      </div>

      {step === 1 && removed ? (
        <div className="flex shrink-0 items-center justify-between gap-3 border-b border-rule bg-lichen px-4 py-2">
          <p role="status" className="min-w-0 truncate text-[12px] text-ink">
            <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-slate">
              {t("notify.removed")}
            </span>{" "}
            {removed}
          </p>
          {/* Focus follows the offer, so the next keystroke can take it back. */}
          <Button
            variant="link"
            autoFocus
            onClick={revertRemoval}
            className="h-auto min-h-0 shrink-0 gap-1 p-0 font-mono text-[11px] uppercase tracking-[0.08em]"
          >
            <Undo2 aria-hidden="true" className="h-3 w-3" strokeWidth={2} />
            {t("notify.undo")}
          </Button>
        </div>
      ) : null}

      <div className="flex-1">
        {step === 1 && search ? (
          <div className="border-b border-rule px-4 pb-2 pt-4">{search}</div>
        ) : null}
        {step === 1 ? (
          lines.length === 0 ? (
            <div className="px-4 py-8">
              <p className="text-[14px] font-medium text-ink">{t("emptyTitle")}</p>
              <p className="mt-1 text-[12px] leading-relaxed text-slate">
                {t("emptyBody")}
              </p>
              <div className="mt-4 grid grid-cols-1 gap-2">
                <Button
                  variant="secondary"
                  onClick={onFocusSearch}
                  className="h-10 text-[13px]"
                >
                  <Search aria-hidden="true" className="h-4 w-4" strokeWidth={1.6} />
                  {t("emptySearch")}
                </Button>
                <Button
                  variant="secondary"
                  onClick={onPasteList}
                  className="h-10 border-rule text-[13px] font-normal"
                >
                  <ClipboardPaste
                    aria-hidden="true"
                    className="h-4 w-4"
                    strokeWidth={1.6}
                  />
                  {t("emptyPaste")}
                </Button>
              </div>
            </div>
          ) : (
            <EnquiryLines onRemoved={rememberRemoval} />
          )
        ) : null}

        {step === 2 ? <EnquiryDetailsForm /> : null}
        {step === 3 ? <EnquiryReview /> : null}
      </div>

      {step === 1 && lines.length > 0 ? (
        <div className="shrink-0 border-t border-rule bg-paper p-3">
          <p className="mono-label">
            {incomplete.length > 0
              ? t("footerIncomplete", {
                  lines: lines.length,
                  incomplete: incomplete.length,
                })
              : t("footerReady", {
                  lines: lines.length,
                  plants,
                })}
          </p>
          <Button onClick={() => setStep(2)} className="mt-2 h-10 w-full text-[13px]">
            {t("continueToDetails")}
          </Button>
          <p className="mt-1.5 text-center text-[10px] text-slate">
            {common("noPriceNote")}
          </p>
        </div>
      ) : null}
    </div>
  );
}
