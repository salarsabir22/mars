"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { useRouter } from "@/i18n/navigation";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useCatalogue } from "@/lib/catalogue/client";
import { formatNumber } from "@/lib/utils";

export function HomeSearch() {
  const t = useTranslations("home");
  const router = useRouter();
  const [value, setValue] = useState("");
  const { plantCount } = useCatalogue();

  return (
    <form
      role="search"
      className="flex flex-col gap-2 rounded-xl bg-paper/10 p-2 ring-1 ring-deep-rule backdrop-blur-sm sm:flex-row sm:rounded-full"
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
        placeholder={t("searchPlaceholder", { count: formatNumber(plantCount) })}
        autoComplete="off"
        className="h-12 w-full rounded-full border-transparent px-5 text-[16px] sm:flex-1"
      />
      <Button type="submit" size="lg" variant="lime" className="sm:w-auto">
        {t("searchLabel")}
      </Button>
    </form>
  );
}
