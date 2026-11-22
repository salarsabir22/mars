"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { useRouter } from "@/i18n/navigation";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { PLANT_COUNT } from "@/data/plants.generated";
import { formatNumber } from "@/lib/utils";

export function HomeSearch() {
  const t = useTranslations("home");
  const router = useRouter();
  const [value, setValue] = useState("");

  return (
    <form
      role="search"
      className="mt-8 flex flex-col gap-2 sm:flex-row"
      onSubmit={(event) => {
        event.preventDefault();
        const query = value.trim();
        router.push(query ? `/catalogue?q=${encodeURIComponent(query)}` : "/catalogue");
      }}
    >
      <label htmlFor="home-search" className="sr-only">
        {t("searchLabel")}
      </label>
      <Input
        id="home-search"
        name="q"
        value={value}
        onChange={(event) => setValue(event.target.value)}
        placeholder={t("searchPlaceholder", { count: formatNumber(PLANT_COUNT) })}
        autoComplete="off"
        className="h-12 flex-1"
      />
      <Button type="submit" size="lg" className="sm:w-auto">
        {t("searchLabel")}
      </Button>
    </form>
  );
}
