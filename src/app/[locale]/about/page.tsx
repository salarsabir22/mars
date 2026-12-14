import {
  BadgeCheck,
  CalendarDays,
  MapPin,
  Ruler,
  ShieldCheck,
  Sprout,
  Users,
} from "lucide-react";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { pageMetadata, pageSchema } from "@/lib/metadata";
import { site } from "@/config/site";
import { getCatalogue } from "@/lib/catalogue/server";
import { PageHeader } from "@/components/site/PageHeader";
import { ACCENT } from "@/components/site/category-visuals";
import { JsonLd } from "@/components/site/JsonLd";
import { Button } from "@/components/ui/button";
import { cn, formatNumber } from "@/lib/utils";

const SECTION = "px-5 py-14 md:px-10 md:py-20";
const SECTION_TITLE =
  "max-w-[24ch] text-[clamp(1.85rem,3vw,2.75rem)] font-semibold leading-[1.04] tracking-[-0.025em] text-ink";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  return pageMetadata({ locale, path: "/about", namespace: "meta.about" });
}

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("about");
  const catalogue = await getCatalogue();
  const meta = await getTranslations("meta.about");
  const common = await getTranslations("common");
  const home = await getTranslations("home");

  const facts = [
    {
      label: t("facts.location"),
      value: site.address.line,
      icon: MapPin,
      accent: "forest" as const,
    },
    {
      label: t("facts.founded"),
      value: t("placeholder"),
      confirmed: false,
      icon: CalendarDays,
      accent: "sun" as const,
    },
    {
      label: t("facts.size"),
      value: t("placeholder"),
      confirmed: false,
      icon: Ruler,
      accent: "wadi" as const,
    },
    {
      label: t("facts.team"),
      value: t("placeholder"),
      confirmed: false,
      icon: Users,
      accent: "bloom" as const,
    },
    {
      label: t("facts.certifications"),
      value: t("placeholder"),
      confirmed: false,
      icon: ShieldCheck,
      accent: "clay" as const,
    },
  ];

  return (
    <div className="mx-auto max-w-[1680px]">
      <JsonLd
        data={pageSchema({
          locale,
          path: "/about",
          type: "AboutPage",
          name: meta("title"),
          description: meta("description"),
        })}
      />

      <PageHeader
        size="lead"
        title={t("title")}
        intro={t("intro")}
        icon={<Sprout aria-hidden="true" strokeWidth={1.6} className="h-5 w-5" />}
      />

      <section className={SECTION}>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:gap-12">
          <div className="md:col-span-5">
            <h2 className={SECTION_TITLE}>{t("storyTitle")}</h2>
            <dl className="mt-6 flex flex-wrap gap-x-10 gap-y-4">
              <div>
                <dt className="text-[13px] text-slate">{home("facts.lines")}</dt>
                <dd className="num mt-1 text-[22px] font-medium leading-none tabular-nums text-ink">
                  {formatNumber(catalogue.plantCount)}
                </dd>
              </div>
              <div>
                <dt className="text-[13px] text-slate">{home("facts.categories")}</dt>
                <dd className="num mt-1 text-[22px] font-medium leading-none tabular-nums text-ink">
                  {catalogue.categoryCount}
                </dd>
              </div>
            </dl>
          </div>
          <div className="md:col-span-7">
            <p className="max-w-[58ch] text-[16px] leading-[1.7] text-ink">
              {t("storyBody")}
            </p>
          </div>
        </div>
      </section>

      <section aria-labelledby="nursery-facts" className={SECTION}>
        <h2 id="nursery-facts" className={SECTION_TITLE}>
          {t("factsTitle")}
        </h2>
        <dl className="mt-8 grid grid-cols-1 gap-x-10 gap-y-6 sm:grid-cols-2 lg:grid-cols-5">
          {facts.map((fact) => {
            const Icon = fact.icon;
            const tone = ACCENT[fact.accent];
            return (
              <div key={fact.label} className={cn("border-t-2 pt-3", tone.top)}>
                <dt className="flex items-center gap-1.5 text-[12px] text-slate">
                  <Icon
                    aria-hidden="true"
                    strokeWidth={1.6}
                    className={cn("h-3.5 w-3.5 shrink-0", tone.text)}
                  />
                  {fact.label}
                </dt>
                <dd
                  className={
                    fact.confirmed === false
                      ? "mt-1 text-[12px] leading-[1.5] text-slate"
                      : "mt-1 text-[14px] leading-[1.5] text-ink"
                  }
                >
                  {fact.value}
                </dd>
              </div>
            );
          })}
        </dl>
      </section>

      <section className={SECTION}>
        <div className="grid grid-cols-1 gap-x-12 gap-y-8 sm:grid-cols-2">
          <div>
            <h2 className="flex items-center gap-2 text-[17px] font-medium text-ink">
              <Users
                aria-hidden="true"
                strokeWidth={1.6}
                className="h-4 w-4 shrink-0 text-forest"
              />
              {t("teamTitle")}
            </h2>
            <p className="mt-2 max-w-[46ch] text-[15px] leading-[1.65] text-slate">
              {t("teamBody")}
            </p>
          </div>
          <div>
            <h2 className="flex items-center gap-2 text-[17px] font-medium text-ink">
              <BadgeCheck
                aria-hidden="true"
                strokeWidth={1.6}
                className="h-4 w-4 shrink-0 text-clay"
              />
              {t("qualityTitle")}
            </h2>
            <p className="mt-2 max-w-[46ch] text-[15px] leading-[1.65] text-slate">
              {t("qualityBody")}
            </p>
          </div>
        </div>
        <div className="mt-9 flex flex-wrap items-center gap-3">
          <Button asChild>
            <Link href="/catalogue">{common("catalogue")}</Link>
          </Button>
          <Button asChild variant="secondary">
            <Link href="/enquiry">{common("startEnquiry")}</Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
