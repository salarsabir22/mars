"use client";

import { Minus, Plus } from "lucide-react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import type { Plant } from "@/lib/catalogue/types";
import { useEnquiryStore } from "@/store/enquiry";
import { cn } from "@/lib/utils";

type Props = {
  plant: Plant;
  className?: string;
  /** Compact is used inside table rows, default inside cards. */
  size?: "sm" | "md";
};

/**
 * One control, three states: add, then a stepper. The quantity shown is the
 * total of every line for that plant, whatever size each line carries.
 */
export function AddControl({ plant, className, size = "sm" }: Props) {
  const t = useTranslations("enquiry");
  const common = useTranslations("common");
  const lines = useEnquiryStore((state) => state.lines);
  const addPlant = useEnquiryStore((state) => state.addPlant);
  const adjustQty = useEnquiryStore((state) => state.adjustQty);

  const matching = lines.filter((line) => line.plantId === plant.id);
  const total = matching.reduce((sum, line) => sum + line.qty, 0);
  const first = matching[0];

  const height = size === "sm" ? "h-8" : "h-10";
  const width = size === "sm" ? "w-8" : "w-10";

  if (!first) {
    return (
      <Button
        type="button"
        variant="secondary"
        onClick={() => addPlant(plant)}
        aria-label={`${common("add")} ${plant.botanical}`}
        className={cn(
          "gap-1.5 border-transparent bg-lichen px-3 text-[12px] text-forest hover:border-forest hover:bg-forest hover:text-on-forest",
          height,
          size === "sm" ? "min-h-0" : "min-h-10 px-4 text-[13px]",
          className,
        )}
      >
        <Plus aria-hidden="true" className="h-3.5 w-3.5 shrink-0" strokeWidth={2} />
        <span>{common("add")}</span>
      </Button>
    );
  }

  return (
    <div
      className={cn(
        "inline-flex items-center justify-between overflow-hidden rounded-full border border-forest bg-lichen text-ink",
        height,
        className,
      )}
    >
      <Button
        type="button"
        variant="quiet"
        size="icon"
        onClick={() => adjustQty(first.id, -1)}
        aria-label={
          total === 1
            ? t("remove", { name: plant.botanical })
            : t("qtyLabel", { name: plant.botanical })
        }
        className={cn("h-full min-h-0 px-0 text-ink", width)}
      >
        <Minus aria-hidden="true" className="h-3.5 w-3.5" strokeWidth={2} />
      </Button>
      <span
        aria-live="polite"
        className={cn(
          "num min-w-6 text-center text-[12px] font-medium",
          size === "md" && "min-w-7 text-[14px]",
        )}
      >
        {total}
      </span>
      <Button
        type="button"
        variant="quiet"
        size="icon"
        onClick={() => adjustQty(first.id, 1)}
        aria-label={t("qtyLabel", { name: plant.botanical })}
        className={cn("h-full min-h-0 px-0 text-ink", width)}
      >
        <Plus aria-hidden="true" className="h-3.5 w-3.5" strokeWidth={2} />
      </Button>
    </div>
  );
}
