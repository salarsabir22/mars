import { getTranslations, setRequestLocale } from "next-intl/server";
import {
  ArrowRight,
  BadgeCheck,
  Building2,
  ClipboardList,
  Globe2,
  Grid2x2,
  HardHat,
  Layers,
  Mountain,
  PackageCheck,
  Ruler,
  Sprout,
  Truck,
} from "lucide-react";
import { Link } from "@/i18n/navigation";
import { CATEGORIES, NATIVE_SPECIES_COUNT, PLANT_COUNT } from "@/data/plants.generated";
import { site } from "@/config/site";
import { BotanicalName } from "@/components/BotanicalName";
import { JsonLd } from "@/components/site/JsonLd";
import { pageSchema } from "@/lib/metadata";
import { HomeSearch } from "@/components/site/HomeSearch";
import {
  ACCENT,
  CATEGORY_ACCENT,
  CategoryIcon,
} from "@/components/site/category-visuals";
import { Button } from "@/components/ui/button";
import { cn, formatNumber } from "@/lib/utils";

const SECTION = "border-b border-rule px-5 py-12 md:px-10 md:py-16";
const SECTION_TITLE =
  "text-[clamp(1.5rem,2.1vw,1.95rem)] font-semibold tracking-[-0.01em] text-ink";
const BODY = "text-[15px] leading-[1.65] text-slate";

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("home");
  const meta = await getTranslations("meta.home");
  const catalogue = await getTranslations("catalogue");
  const common = await getTranslations("common");

  const facts = [
    {
      value: formatNumber(PLANT_COUNT),
      label: t("facts.lines"),
      icon: Layers,
      accent: "forest" as const,
    },
    {
      value: String(CATEGORIES.length),
      label: t("facts.categories"),
      icon: Grid2x2,
      accent: "sun" as const,
    },
    {
      value: String(NATIVE_SPECIES_COUNT),
      label: t("facts.native"),
      icon: Mountain,
      accent: "clay" as const,
    },
    {
      value: String(site.importCountries),
      label: t("facts.countries"),
      icon: Globe2,
      accent: "wadi" as const,
    },
  ];

  const process = [
    {
      title: t("process.one"),
      note: t("process.oneNote"),
      icon: ClipboardList,
      accent: "sun" as const,
    },
    {
      title: t("process.two"),
      note: t("process.twoNote"),
      icon: Sprout,
      accent: "forest" as const,
    },
    {
      title: t("process.three"),
      note: t("process.threeNote"),
      icon: PackageCheck,
      accent: "clay" as const,
    },
    {
      title: t("process.four"),
      note: t("process.fourNote"),
      icon: Truck,
      accent: "wadi" as const,
    },
  ];

  const supply = [
    {
      title: t("supply.contractors"),
      note: t("supply.contractorsNote"),
      icon: HardHat,
      accent: "clay" as const,
    },
    {
      title: t("supply.main"),
      note: t("supply.mainNote"),
      icon: Building2,
      accent: "wadi" as const,
    },
    {
      title: t("supply.architects"),
      note: t("supply.architectsNote"),
      icon: Ruler,
      accent: "sun" as const,
    },
  ];

  const grower = [
    t("growerPoints.own"),
    t("growerPoints.import"),
    t("growerPoints.quote"),
    t("growerPoints.native"),
  ];

  const native = [
    { name: "Prosopis cineraria", common: "Ghaf" },
    { name: "Ziziphus spina-christi", common: "Sidr" },
    { name: "Acacia tortilis", common: "Samr" },
  ];

  return (
    <div className="mx-auto max-w-[1680px] border-x border-rule">
      <JsonLd
        data={pageSchema({
          locale,
          path: "/",
          type: "WebPage",
          name: meta("title"),
          description: meta("description"),
        })}
      />

      <section aria-labelledby="hero-title" className={SECTION}>
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-12">
          <div className="md:col-span-7">
            <p className="mono-label-accent flex items-center gap-2 text-forest">
              <Sprout aria-hidden="true" className="h-3.5 w-3.5" strokeWidth={1.8} />
              {t("eyebrow")}
            </p>
            <h1
              id="hero-title"
              className="mt-4 max-w-[15ch] text-[clamp(2.6rem,5.6vw,4.6rem)] font-semibold leading-[0.99] tracking-[-0.02em]"
            >
              {t("title")}
            </h1>
            <p className="mt-6 max-w-[52ch] text-[16px] leading-[1.65] text-slate md:text-[17px]">
              {t("intro")}
            </p>
            <div className="mt-8 max-w-xl">
              <HomeSearch />
            </div>
            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
              <Button asChild>
                <Link href="/catalogue">
                  {common("catalogue")}
                  <ArrowRight aria-hidden="true" className="h-4 w-4" strokeWidth={1.8} />
                </Link>
              </Button>
              <Button asChild variant="link" className="px-0">
                <Link href="/trade">{t("howItWorks")}</Link>
              </Button>
            </div>
          </div>

          <dl className="border border-rule border-t-2 border-t-forest bg-paper p-5 md:col-span-5 md:w-full md:max-w-[22rem] md:justify-self-end">
            {facts.map((fact) => {
              const Icon = fact.icon;
              const accent = ACCENT[fact.accent];
              return (
                <div
                  key={fact.label}
                  className="flex items-center justify-between gap-4 border-b border-rule py-3 first:pt-0 last:border-b-0 last:pb-0"
                >
                  <dt className="flex items-center gap-2.5 text-[13px] leading-5 text-slate">
                    <Icon
                      aria-hidden="true"
                      strokeWidth={1.6}
                      className={cn("h-4 w-4 shrink-0", accent.text)}
                    />
                    {fact.label}
                  </dt>
                  <dd className="num text-[22px] font-medium leading-none tabular-nums text-ink">
                    {fact.value}
                  </dd>
                </div>
              );
            })}
          </dl>
        </div>
      </section>

      <section aria-labelledby="index-title" className={SECTION}>
        <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
          <h2 id="index-title" className={SECTION_TITLE}>
            {t("indexTitle")}
          </h2>
          <p className="text-[13px] text-slate">
            {formatNumber(PLANT_COUNT)} {t("facts.lines")} · {CATEGORIES.length}{" "}
            {t("facts.categories")}
          </p>
        </div>
        <ul className="mt-8 grid grid-cols-1 border-t border-rule sm:grid-cols-2 sm:gap-x-12">
          {CATEGORIES.map((category) => {
            const accent = ACCENT[CATEGORY_ACCENT[category.slug]];
            return (
              <li key={category.slug} className="border-b border-rule">
                <Link
                  href={`/catalogue?cat=${category.slug}`}
                  className="group grid grid-cols-[auto_1fr_auto] items-start gap-x-3 py-3.5 transition-colors duration-[120ms] hover:bg-lichen/50"
                >
                  <span
                    className={cn(
                      "mt-0.5 flex h-9 w-9 items-center justify-center border border-rule",
                      accent.soft,
                      accent.text,
                    )}
                  >
                    <CategoryIcon slug={category.slug} className="h-4 w-4" />
                  </span>
                  <span className="min-w-0">
                    <span className="flex items-center gap-2 text-[17px] font-medium text-ink">
                      {category.name}
                      <ArrowRight
                        aria-hidden="true"
                        strokeWidth={1.8}
                        className="h-3.5 w-3.5 -translate-x-1 text-slate opacity-0 transition duration-[120ms] group-hover:translate-x-0 group-hover:opacity-100"
                      />
                    </span>
                    <span className="mt-0.5 block text-[13px] leading-[1.5] text-slate">
                      {category.description}
                    </span>
                  </span>
                  <span className={cn("num pt-1 text-[13px] tabular-nums", accent.text)}>
                    {category.count}
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </section>

      <section aria-labelledby="grower-title" className={SECTION}>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:gap-12">
          <div className="md:col-span-5">
            <h2 id="grower-title" className={SECTION_TITLE}>
              {t("growerTitle")}
            </h2>
            <Button asChild variant="link" className="mt-4 px-0">
              <Link href="/about">{t("growerLink")}</Link>
            </Button>
          </div>
          <ul className="grid gap-x-10 gap-y-5 sm:grid-cols-2 md:col-span-7">
            {grower.map((point) => (
              <li
                key={point}
                className="flex gap-2.5 border-t border-rule pt-3 text-[14px] leading-[1.65] text-ink"
              >
                <BadgeCheck
                  aria-hidden="true"
                  strokeWidth={1.8}
                  className="mt-0.5 h-4 w-4 shrink-0 text-forest"
                />
                {point}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="process-title" className={SECTION}>
        <h2 id="process-title" className={SECTION_TITLE}>
          {t("processTitle")}
        </h2>
        <ol className="mt-8 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {process.map((item, index) => {
            const Icon = item.icon;
            const accent = ACCENT[item.accent];
            return (
              <li key={item.title} className={cn("border-t-2 pt-4", accent.top)}>
                <div className="flex items-center justify-between">
                  <span
                    className={cn(
                      "flex h-9 w-9 items-center justify-center",
                      accent.soft,
                      accent.text,
                    )}
                  >
                    <Icon aria-hidden="true" strokeWidth={1.6} className="h-4 w-4" />
                  </span>
                  <span className="num text-[11px] tabular-nums text-slate">
                    0{index + 1}
                  </span>
                </div>
                <p className="mt-3 text-[16px] font-medium text-ink">{item.title}</p>
                <p className="mt-1.5 text-[13px] leading-[1.6] text-slate">{item.note}</p>
              </li>
            );
          })}
        </ol>
      </section>

      <section aria-labelledby="supply-title" className={SECTION}>
        <h2 id="supply-title" className={SECTION_TITLE}>
          {t("supplyTitle")}
        </h2>
        <dl className="mt-8 border-t border-rule">
          {supply.map((item) => {
            const Icon = item.icon;
            const accent = ACCENT[item.accent];
            return (
              <div
                key={item.title}
                className="grid gap-2 border-b border-rule py-5 md:grid-cols-[15rem_1fr] md:gap-10"
              >
                <dt className="flex items-center gap-2.5 text-[16px] font-medium text-ink">
                  <span
                    className={cn(
                      "flex h-8 w-8 shrink-0 items-center justify-center",
                      accent.soft,
                      accent.text,
                    )}
                  >
                    <Icon aria-hidden="true" strokeWidth={1.6} className="h-4 w-4" />
                  </span>
                  {item.title}
                </dt>
                <dd className={`max-w-2xl ${BODY}`}>{item.note}</dd>
              </div>
            );
          })}
        </dl>
      </section>

      <section
        aria-labelledby="native-title"
        className="border-b border-rule bg-sand px-5 py-14 md:px-10 md:py-20"
      >
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-12">
          <div className="md:col-span-7">
            <span className="inline-flex h-11 w-11 items-center justify-center bg-sand-ink text-sand">
              <Mountain aria-hidden="true" strokeWidth={1.6} className="h-5 w-5" />
            </span>
            <h2
              id="native-title"
              className="mt-4 max-w-[20ch] text-[clamp(1.75rem,3vw,2.6rem)] font-semibold leading-[1.06] tracking-[-0.01em]"
            >
              {t("nativeTitle")}
            </h2>
            <p className="mt-4 max-w-xl text-[15px] leading-[1.65] text-ink">
              {t("nativeBody")}
            </p>
          </div>
          <div className="md:col-span-5 md:justify-self-end md:w-full md:max-w-[22rem]">
            <ul>
              {native.map((item) => (
                <li
                  key={item.name}
                  className="flex items-baseline justify-between gap-6 border-b border-sand-ink/25 py-2"
                >
                  <BotanicalName name={item.name} className="text-[15px]" />
                  <span className="text-[12px] text-slate">{item.common}</span>
                </li>
              ))}
            </ul>
            <Button asChild variant="link" className="mt-5 px-0">
              <Link href="/uae-native">{t("nativeLink")}</Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="border-b border-rule bg-forest px-5 py-14 text-on-forest md:px-10 md:py-20">
        <div className="grid grid-cols-1 items-end gap-8 md:grid-cols-12">
          <div className="md:col-span-7">
            <h2 className="max-w-[20ch] text-[clamp(1.9rem,3.4vw,2.8rem)] font-semibold leading-[1.05] tracking-[-0.01em] text-on-forest">
              {t("closingTitle")}
            </h2>
            <p className="mt-4 max-w-xl text-[15px] leading-[1.65] text-on-forest/75">
              {t("closingBody")}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 md:col-span-5 md:justify-self-end">
            <Button asChild className="bg-paper text-forest hover:bg-chalk">
              <Link href="/catalogue">
                {common("catalogue")}
                <ArrowRight aria-hidden="true" className="h-4 w-4" strokeWidth={1.8} />
              </Link>
            </Button>
            <Button
              asChild
              variant="secondary"
              className="border-on-forest/50 text-on-forest hover:bg-on-forest/10"
            >
              <Link href="/catalogue?paste=1">{catalogue("pasteList")}</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
