"use client";

import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import type { Plant } from "@/lib/catalogue/types";
import { useEnquiryStore } from "@/store/enquiry";

type Props = {
  plants: Plant[];
};

/**
 * A species page can carry a dozen lines. This adds the ones that are not in
 * the enquiry yet, so a second click cannot double the quantities, and turns
 * into a plain status line once every line is listed.
 */
export function AddAllControl({ plants }: Props) {
  const t = useTranslations("catalogue");
  const lines = useEnquiryStore((state) => state.lines);
  const addPlants = useEnquiryStore((state) => state.addPlants);

  const listed = new Set(lines.map((line) => line.plantId));
  const missing = plants.filter((plant) => !listed.has(plant.id));

  if (missing.length === 0) {
    return (
      <p className="text-[13px] leading-5 text-on-deep-muted" aria-live="polite">
        {t("detail.allAdded", { count: plants.length })}
      </p>
    );
  }

  return (
    <Button
      type="button"
      variant="lime"
      onClick={() => addPlants(missing.map((plant) => ({ plant })))}
      className="h-11 px-5 text-[14px]"
    >
      {missing.length === plants.length
        ? t("detail.addAll", { count: missing.length })
        : t("detail.addRest", { count: missing.length })}
    </Button>
  );
}
