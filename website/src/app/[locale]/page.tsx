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
import { getCatalogue } from "@/lib/catalogue/server";
import { site } from "@/config/site";
import { BotanicalName } from "@/components/BotanicalName";
import { speciesSlug } from "@/lib/species-slug";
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

const SECTION = "px-5 py-10 md:px-10 md:py-20";
const SECTION_TITLE =
  "max-w-[22ch] text-(length:--text-section) font-semibold leading-[1.02] tracking-[-0.025em] text-ink";
const BODY = "text-[15px] leading-[1.65] text-slate";

/** Species featured in the native panel, if the dashboard lists them. */
const NATIVE_FEATURED = [
  "Prosopis cineraria",
  "Ziziphus spina-christi",
  "Acacia tortilis",
];

/** The icon mosaic beside the hero title: decoration only. */
const HERO_TILES = [
  "palms",
  "trees",
  "shrubs",
  "succulents",
  "indigenous-plants-of-uae",
  "grasses",
  "fruit-trees",
  "aquatics",
  "seasonal",
] as const;

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("home");
  const plantCatalogue = await getCatalogue();
  const meta = await getTranslations("meta.home");
  const catalogue = await getTranslations("catalogue");
  const common = await getTranslations("common");

  const facts = [
    {
      value: formatNumber(plantCatalogue.plantCount),
      label: t("facts.lines"),
      icon: Layers,
      accent: "forest" as const,
    },
    {
      value: String(plantCatalogue.categories.length),
      label: t("facts.categories"),
      icon: Grid2x2,
      accent: "sun" as const,
    },
    {
      value: String(plantCatalogue.nativeSpeciesCount),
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

  // Featured in the native panel, looked up in the live catalogue: a species
  // the dashboard no longer lists simply drops out.
  const native = NATIVE_FEATURED.flatMap((name) => {
    const species = plantCatalogue.speciesBySlug.get(speciesSlug(name));
    return species ? [species] : [];
  });

  return (
    <div className="mx-auto max-w-[1680px]">
      <JsonLd
        data={pageSchema({
          locale,
          path: "/",
          type: "WebPage",
          name: meta("title"),
          description: meta("description"),
        })}
      />

      <section
        aria-labelledby="hero-title"
        className="band-deep relative overflow-hidden px-5 pb-10 pt-14 md:px-10 md:pb-12 md:pt-24"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute end-10 top-24 hidden grid-cols-3 gap-3 xl:grid"
        >
          {HERO_TILES.map((slug, index) => (
            <span
              key={slug}
              style={{ animationDelay: `${200 + index * 50}ms` }}
              className={cn(
                "rise flex h-28 w-28 items-center justify-center rounded-lg border border-deep-rule",
                index % 4 === 0
                  ? "bg-lime text-on-lime"
                  : "bg-deep-raised/80 text-on-deep-muted",
                index % 3 === 1 && "translate-y-8",
              )}
            >
              <CategoryIcon slug={slug} className="h-9 w-9" />
            </span>
          ))}
        </div>
        <div className="relative max-w-5xl">
          <p className="rise inline-flex items-center gap-2 rounded-full border border-deep-rule bg-deep-raised/70 px-3 py-1.5 mono-label-accent text-lime">
            <Sprout aria-hidden="true" className="h-3.5 w-3.5" strokeWidth={1.8} />
            {t("eyebrow")}
          </p>
          <h1
            id="hero-title"
            className="rise mt-6 max-w-[14ch] text-(length:--text-hero) font-semibold leading-[0.94] tracking-[-0.035em] text-on-deep [--rise-delay:60ms]"
          >
            {t("title")}
          </h1>
          <p className="rise mt-7 max-w-[56ch] text-[16px] leading-[1.65] text-on-deep-muted [--rise-delay:120ms] md:text-[19px]">
            {t("intro")}
          </p>
          <div className="rise mt-9 max-w-2xl [--rise-delay:180ms]">
            <HomeSearch />
          </div>
          <div className="rise mt-5 flex flex-wrap items-center gap-x-6 gap-y-3 [--rise-delay:220ms]">
            <Link
              href="/catalogue"
              className="group inline-flex min-h-11 items-center gap-2 text-[15px] font-medium text-on-deep"
            >
              {common("catalogue")}
              <ArrowRight
                aria-hidden="true"
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1 rtl:rotate-180"
                strokeWidth={1.8}
              />
            </Link>
            <Link
              href="/trade"
              className="inline-flex min-h-11 items-center text-[15px] text-on-deep-muted underline decoration-deep-rule underline-offset-4 transition-colors hover:text-on-deep hover:decoration-lime"
            >
              {t("howItWorks")}
            </Link>
          </div>
        </div>

        <dl className="rise mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-lg bg-deep-rule [--rise-delay:280ms] md:mt-20 lg:grid-cols-4">
          {facts.map((fact) => {
            const Icon = fact.icon;
            return (
              <div
                key={fact.label}
                className="flex flex-col-reverse gap-2 bg-deep-raised/95 p-5 md:p-6"
              >
                <dt className="flex items-center gap-2 text-[13px] leading-5 text-on-deep-muted">
                  <Icon
                    aria-hidden="true"
                    strokeWidth={1.6}
                    className="h-4 w-4 shrink-0 text-lime"
                  />
                  {fact.label}
                </dt>
                <dd className="num text-[clamp(2rem,3.6vw,3.25rem)] font-medium leading-none tracking-[-0.03em] text-on-deep">
                  {fact.value}
                </dd>
              </div>
            );
          })}
        </dl>
      </section>

      <section aria-labelledby="index-title" className={SECTION}>
        <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-3">
          <div>
            <p className="mono-label-accent text-forest">
              {formatNumber(plantCatalogue.plantCount)} {t("facts.lines")} ·{" "}
              {plantCatalogue.categories.length} {t("facts.categories")}
            </p>
            <h2 id="index-title" className={cn(SECTION_TITLE, "mt-3")}>
              {t("indexTitle")}
            </h2>
          </div>
          <Button asChild variant="secondary">
            <Link href="/catalogue">
              {common("catalogue")}
              <ArrowRight
                aria-hidden="true"
                className="h-4 w-4 rtl:rotate-180"
                strokeWidth={1.8}
              />
            </Link>
          </Button>
        </div>
        <ul className="mt-10 grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4 xl:grid-cols-4">
          {plantCatalogue.categories.map((category) => {
            const accent = ACCENT[CATEGORY_ACCENT[category.slug]];
            const feature = category.slug === "indigenous-plants-of-uae";
            return (
              <li
                key={category.slug}
                className={cn(
                  "min-w-0",
                  feature && "col-span-2 md:col-span-3 xl:col-span-4",
                )}
              >
                <Link
                  href={`/catalogue?cat=${category.slug}`}
                  className={cn(
                    "lift group flex h-full flex-col rounded-lg border p-4 hover:border-transparent md:p-5",
                    feature ? "border-transparent bg-sand" : "border-rule bg-paper",
                  )}
                >
                  <span className="flex items-start justify-between gap-3">
                    <span
                      className={cn(
                        "flex h-11 w-11 items-center justify-center rounded-md transition-transform duration-300 group-hover:scale-105",
                        accent.soft,
                        accent.text,
                      )}
                    >
                      <CategoryIcon slug={category.slug} className="h-5 w-5" />
                    </span>
                    <span
                      className={cn(
                        "num rounded-full px-2 py-0.5 text-[12px] tabular-nums",
                        accent.soft,
                        accent.text,
                      )}
                    >
                      {category.count}
                    </span>
                  </span>
                  <span className="mt-5 flex items-center gap-1.5 text-[16px] font-semibold leading-tight text-ink md:text-[18px]">
                    {category.name}
                    <ArrowRight
                      aria-hidden="true"
                      strokeWidth={1.8}
                      className="h-4 w-4 shrink-0 -translate-x-1 text-slate opacity-0 transition duration-200 group-hover:translate-x-0 group-hover:opacity-100 rtl:rotate-180"
                    />
                  </span>
                  <span className="mt-1.5 line-clamp-2 hidden text-[13px] leading-[1.55] text-slate sm:block">
                    {category.description}
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </section>

      <section aria-labelledby="grower-title" className={SECTION}>
        <div className="grid grid-cols-1 gap-6 rounded-xl bg-lichen p-5 md:grid-cols-12 md:gap-12 md:p-12">
          <div className="md:col-span-5">
            <h2 id="grower-title" className={SECTION_TITLE}>
              {t("growerTitle")}
            </h2>
            <Button asChild variant="primary" className="mt-6">
              <Link href="/about">
                {t("growerLink")}
                <ArrowRight
                  aria-hidden="true"
                  className="h-4 w-4 rtl:rotate-180"
                  strokeWidth={1.8}
                />
              </Link>
            </Button>
          </div>
          <ul className="grid gap-2 sm:grid-cols-2 sm:gap-3 md:col-span-7">
            {grower.map((point) => (
              <li
                key={point}
                className="flex gap-3 rounded-lg bg-paper p-3.5 text-[14px] leading-[1.55] text-ink shadow-soft md:p-4"
              >
                <BadgeCheck
                  aria-hidden="true"
                  strokeWidth={1.8}
                  className="mt-0.5 h-5 w-5 shrink-0 text-forest"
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
        <ol className="mt-8 grid grid-cols-2 gap-3 md:mt-10 md:gap-4 lg:grid-cols-4">
          {process.map((item, index) => {
            const Icon = item.icon;
            const accent = ACCENT[item.accent];
            return (
              <li
                key={item.title}
                className="relative overflow-hidden rounded-lg border border-rule bg-paper p-4 md:p-6"
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    "num pointer-events-none absolute -top-3 end-3 text-[5.5rem] font-semibold leading-none opacity-15",
                    accent.text,
                  )}
                >
                  {index + 1}
                </span>
                <span
                  className={cn(
                    "relative flex h-11 w-11 items-center justify-center rounded-md",
                    accent.soft,
                    accent.text,
                  )}
                >
                  <Icon aria-hidden="true" strokeWidth={1.6} className="h-5 w-5" />
                </span>
                <p className="relative mt-4 text-[15px] font-semibold leading-snug text-ink md:mt-6 md:text-[17px]">
                  <span className="sr-only">{index + 1}. </span>
                  {item.title}
                </p>
                <p className="relative mt-1.5 text-[13px] leading-[1.55] text-slate md:text-[14px]">
                  {item.note}
                </p>
              </li>
            );
          })}
        </ol>
      </section>

      <section aria-labelledby="supply-title" className={SECTION}>
        <h2 id="supply-title" className={SECTION_TITLE}>
          {t("supplyTitle")}
        </h2>
        <dl className="mt-8 grid grid-cols-1 gap-3 md:mt-10 md:grid-cols-3 md:gap-4">
          {supply.map((item) => {
            const Icon = item.icon;
            const accent = ACCENT[item.accent];
            return (
              <div
                key={item.title}
                className={cn(
                  "rounded-lg border border-rule border-t-4 bg-paper p-5 md:p-6",
                  accent.top,
                )}
              >
                <dt className="flex items-center gap-3 text-[17px] font-semibold leading-snug text-ink">
                  <span
                    className={cn(
                      "flex h-10 w-10 shrink-0 items-center justify-center rounded-md",
                      accent.soft,
                      accent.text,
                    )}
                  >
                    <Icon aria-hidden="true" strokeWidth={1.6} className="h-5 w-5" />
                  </span>
                  {item.title}
                </dt>
                <dd className={cn("mt-4", BODY)}>{item.note}</dd>
              </div>
            );
          })}
        </dl>
      </section>

      <section aria-labelledby="native-title" className={SECTION}>
        <div className="grid grid-cols-1 gap-6 rounded-xl bg-sand p-5 md:grid-cols-12 md:gap-12 md:p-12">
          <div className="md:col-span-7">
            <span className="inline-flex h-12 w-12 items-center justify-center rounded-md bg-sand-ink text-sand">
              <Mountain aria-hidden="true" strokeWidth={1.6} className="h-6 w-6" />
            </span>
            <h2
              id="native-title"
              className="mt-5 max-w-[18ch] text-(length:--text-section) font-semibold leading-[1.02] tracking-[-0.025em]"
            >
              {t("nativeTitle")}
            </h2>
            <p className="mt-4 max-w-xl text-[16px] leading-[1.65] text-ink">
              {t("nativeBody")}
            </p>
          </div>
          <div className="md:col-span-5 md:w-full md:max-w-[24rem] md:justify-self-end">
            <ul className="overflow-hidden rounded-lg bg-paper/70">
              {native.map((species) => (
                <li
                  key={species.slug}
                  className="border-b border-sand-ink/15 last:border-b-0"
                >
                  <Link
                    href={`/catalogue/${species.slug}`}
                    className="flex items-baseline justify-between gap-6 px-4 py-3 transition-colors duration-[120ms] hover:bg-paper"
                  >
                    <BotanicalName name={species.botanical} className="text-[15px]" />
                    <span className="text-[12px] text-sand-ink">
                      {species.commonName ?? ""}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
            <Button asChild variant="primary" className="mt-5">
              <Link href="/uae-native">
                {t("nativeLink")}
                <ArrowRight
                  aria-hidden="true"
                  className="h-4 w-4 rtl:rotate-180"
                  strokeWidth={1.8}
                />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="px-5 pb-12 md:px-10 md:pb-24">
        <div className="band-deep grid grid-cols-1 items-end gap-8 overflow-hidden rounded-xl px-6 py-12 md:grid-cols-12 md:px-12 md:py-16">
          <div className="md:col-span-7">
            <h2 className="max-w-[18ch] text-(length:--text-section) font-semibold leading-[1.02] tracking-[-0.025em] text-on-deep">
              {t("closingTitle")}
            </h2>
            <p className="mt-4 max-w-xl text-[16px] leading-[1.65] text-on-deep-muted">
              {t("closingBody")}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 md:col-span-5 md:justify-self-end">
            <Button asChild variant="lime" size="lg">
              <Link href="/enquiry?paste=1">{catalogue("pasteList")}</Link>
            </Button>
            <Button asChild variant="onDeep" size="lg">
              <Link href="/catalogue">
                {common("catalogue")}
                <ArrowRight
                  aria-hidden="true"
                  className="h-4 w-4 rtl:rotate-180"
                  strokeWidth={1.8}
                />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
