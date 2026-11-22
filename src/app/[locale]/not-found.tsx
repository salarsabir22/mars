"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  const t = useTranslations("notFound");

  return (
    <div className="mx-auto max-w-[1680px] border-x border-rule">
      <div className="px-5 py-16 md:px-10 md:py-24">
        <h1 className="max-w-[18ch] text-[clamp(2rem,4.6vw,3.5rem)] font-semibold leading-[1.02] tracking-[-0.02em] text-ink">
          {t("title")}
        </h1>
        <p className="mt-5 max-w-[46ch] text-[16px] leading-[1.65] text-slate">
          {t("body")}
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
          <Button asChild>
            <Link href="/catalogue">{t("catalogue")}</Link>
          </Button>
          <Button asChild variant="link" className="px-0">
            <Link href="/">{t("home")}</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
