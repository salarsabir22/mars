"use client";

import { useTranslations } from "next-intl";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { useRouter } from "@/i18n/navigation";
import { useEnquiryStore } from "@/store/enquiry";
import type { Plant } from "@/data/plants.generated";

/**
 * Adds a whole planting palette in one press, at quantity one per line. The
 * toast offers the jump to the enquiry list so the list is never changed
 * silently behind the user.
 */
export function PaletteButton({
  plants,
  name,
}: {
  plants: readonly Plant[];
  name: string;
}) {
  const t = useTranslations("native");
  const catalogue = useTranslations("catalogue");
  const common = useTranslations("common");
  const addPlants = useEnquiryStore((state) => state.addPlants);
  const router = useRouter();

  if (plants.length === 0) return null;

  return (
    <Button
      variant="link"
      onClick={() => {
        addPlants(plants.map((plant) => ({ plant, qty: 1 })));
        toast.success(t("addPalette"), {
          description: `${name} · ${plants.length} ${common("plants")}`,
          action: {
            label: catalogue("list"),
            onClick: () => router.push("/catalogue?enquiry=1"),
          },
        });
      }}
      className="h-auto min-h-9 p-0 text-[12px] decoration-1 underline-offset-4"
    >
      {t("addPalette")}
    </Button>
  );
}
