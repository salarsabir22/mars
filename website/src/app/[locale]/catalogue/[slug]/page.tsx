import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { ArrowLeft, ArrowRight, ClipboardPaste } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { BotanicalName } from "@/components/BotanicalName";
import { JsonLd } from "@/components/site/JsonLd";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  ACCENT,
  CATEGORY_ACCENT,
  CategoryIcon,
} from "@/components/site/category-visuals";
import { AddControl } from "@/features/catalogue/AddControl";
import { AddAllControl } from "@/features/catalogue/AddAllControl";
import { nativeGroupOf } from "@/data/native-groups";
import { getCatalogue } from "@/lib/catalogue/server";
import { absoluteUrl, localePath } from "@/lib/metadata";
import { cn } from "@/lib/utils";
import { site, whatsappLink } from "@/config/site";

type Params = { locale: string; slug: string };

/**
 * Every species is prerendered. A species added in the dashboard since the
 * build renders on its first visit; a slug that is not in the live catalogue
 * is a 404.
 */
export const dynamicParams = true;

export async function generateStaticParams() {
  const catalogue = await getCatalogue();
  return catalogue.species.map((species) => ({ slug: species.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const catalogue = await getCatalogue();
  const species = catalogue.speciesBySlug.get(slug);
  if (!species) return {};

  const t = await getTranslations({ locale, namespace: "meta.species" });
  const category = catalogue.categoryBySlug.get(species.category);
  const canonical = localePath(locale, `/catalogue/${slug}`);
  const title = species.commonName
    ? t("titleWithCommon", { name: species.botanical, common: species.commonName })
    : t("title", { name: species.botanical });
  const description = t("description", {
    name: species.botanical,
    category: category?.name ?? "",
  });

  return {
    title,
    description,
    alternates: { canonical },
    openGraph: {
      type: "article",
      siteName: site.name,
      title: `${title} | ${site.shortName}`,
      description,
      url: `${site.url}${canonical}`,
      locale: "en_AE",
    },
  };
}

export default async function SpeciesPage({ params }: { params: Promise<Params> }) {
  const { locale, slug } = await params;
  setRequestLocale(locale);

  const catalogue = await getCatalogue();
  const species = catalogue.speciesBySlug.get(slug);
  if (!species) notFound();

  const t = await getTranslations("catalogue");
  const meta = await getTranslations("meta.species");
  const common = await getTranslations("common");
  const category = catalogue.categoryBySlug.get(species.category);
  const categoryName = category?.name ?? species.category;
  const accent = ACCENT[CATEGORY_ACCENT[species.category]];
  const { previous, next } = catalogue.speciesNeighbours(species);
  const related = catalogue.moreInCategory(species);
  const nativeGroup = species.isNative ? nativeGroupOf(species.botanical) : null;

  const writtenAs = [...species.names.slice(1), ...species.synonyms].filter(
    (value) => value !== species.botanical,
  );

  const url = absoluteUrl(locale, `/catalogue/${slug}`);
  const schema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: species.botanical,
    description: meta("description", {
      name: species.botanical,
      category: categoryName,
    }),
    url,
    inLanguage: "en",
    isPartOf: { "@type": "WebSite", name: site.name, url: site.url },
    about: {
      "@type": "Taxon",
      name: species.botanical,
      ...(species.commonName ? { alternateName: species.commonName } : {}),
    },
    breadcrumb: {
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: site.shortName,
          item: absoluteUrl(locale, "/"),
        },
        {
          "@type": "ListItem",
          position: 2,
          name: t("title"),
          item: absoluteUrl(locale, "/catalogue"),
        },
        {
          "@type": "ListItem",
          position: 3,
          name: categoryName,
          item: absoluteUrl(locale, `/catalogue?cat=${species.category}`),
        },
        {
          "@type": "ListItem",
          position: 4,
          name: species.botanical,
          item: url,
        },
      ],
    },
  };

  return (
    <div className="mx-auto max-w-[1680px]">
      <JsonLd data={schema} />

      <div className="band-deep relative overflow-hidden px-4 pb-10 pt-5 md:px-10 md:pb-14 md:pt-7">
        <CategoryIcon
          slug={species.category}
          className="pointer-events-none absolute -bottom-10 end-[-2rem] h-72 w-72 text-lime opacity-[0.07] md:end-10 md:h-96 md:w-96"
        />
        <nav
          aria-label={t("detail.breadcrumb")}
          className="relative flex flex-wrap items-center gap-x-2 gap-y-1 text-[12px] leading-4 text-on-deep-muted"
        >
          <Link
            href="/catalogue"
            className="underline-offset-2 hover:text-on-deep hover:underline"
          >
            {t("detail.back")}
          </Link>
          <span aria-hidden="true">/</span>
          <Link
            href={`/catalogue?cat=${species.category}`}
            className="underline-offset-2 hover:text-on-deep hover:underline"
          >
            {categoryName}
          </Link>
          <span aria-hidden="true">/</span>
          <span className="min-w-0 truncate text-on-deep">{species.botanical}</span>
        </nav>

        <div className="relative mt-8 flex flex-wrap items-end justify-between gap-x-8 gap-y-6 md:mt-12">
          <div className="min-w-0">
            <p className="rise mono-label-accent flex items-center gap-2.5 text-lime">
              <span
                className={cn(
                  "flex h-8 w-8 shrink-0 items-center justify-center rounded-sm",
                  accent.soft,
                  accent.text,
                )}
              >
                <CategoryIcon slug={species.category} className="h-4 w-4" />
              </span>
              {t("detail.lineCount", { count: species.plants.length })} · {categoryName}
            </p>
            <h1 className="rise mt-5 max-w-[20ch] text-[clamp(2.4rem,5vw,4.25rem)] font-semibold leading-[0.98] tracking-[-0.03em] [--rise-delay:60ms]">
              <BotanicalName name={species.botanical} className="text-on-deep" />
            </h1>
            {species.commonName ? (
              <p className="rise mt-3 text-[18px] leading-snug text-on-deep-muted [--rise-delay:100ms] md:text-[20px]">
                {species.commonName}
              </p>
            ) : null}
            <div className="rise mt-6 flex flex-wrap items-center gap-2 [--rise-delay:140ms]">
              {species.isNative ? (
                <Badge variant="native">{common("native")}</Badge>
              ) : null}
              <Badge variant="outline" className="border-deep-rule text-on-deep-muted">
                {t(`customTypes.${species.specType}`)}
              </Badge>
              {species.plants.length > 1 ? (
                <Badge variant="plain" className="text-on-deep-muted">
                  {t("variants", { count: species.plants.length })}
                </Badge>
              ) : null}
            </div>
          </div>

          <div className="rise flex flex-wrap items-center gap-2 [--rise-delay:180ms]">
            {species.plants.length === 1 && species.plants[0] ? (
              <AddControl plant={species.plants[0]} size="md" />
            ) : (
              <AddAllControl plants={species.plants} />
            )}
            <Button asChild variant="onDeep" className="min-h-11">
              <a
                href={whatsappLink(
                  t("detail.whatsappMessage", { name: species.botanical }),
                )}
                target="_blank"
                rel="noreferrer noopener"
              >
                {t("detail.whatsapp")}
              </a>
            </Button>
          </div>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row">
        <div className="min-w-0 flex-1">
          <section aria-labelledby="lines-title" className="px-4 py-8 md:px-10 md:py-12">
            <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
              <h2
                id="lines-title"
                className="text-[clamp(1.4rem,2.2vw,1.9rem)] font-semibold tracking-[-0.02em] text-ink"
              >
                {t("detail.linesTitle")}
              </h2>
              <p className="text-[13px] leading-5 text-slate">{t("detail.linesNote")}</p>
            </div>
            <ul className="mt-5 divide-y divide-rule overflow-hidden rounded-lg border border-rule bg-paper shadow-soft">
              {species.plants.map((plant) => (
                <li
                  key={plant.id}
                  className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 px-4 py-3.5 transition-colors duration-[120ms] hover:bg-chalk/70"
                >
                  <div className="flex min-w-0 items-center gap-2.5">
                    {plant.swatch ? (
                      <span
                        aria-hidden="true"
                        className="h-3.5 w-3.5 shrink-0 rounded-full border border-rule"
                        style={{ backgroundColor: plant.swatch }}
                      />
                    ) : null}
                    <div className="min-w-0">
                      <p className="truncate text-[15px] text-ink">
                        {plant.variant ?? plant.name}
                      </p>
                      {species.categories.length > 1 ? (
                        <p
                          className={cn(
                            "mono-label-accent mt-0.5 flex items-center gap-1",
                            ACCENT[CATEGORY_ACCENT[plant.category]].text,
                          )}
                        >
                          <CategoryIcon
                            slug={plant.category}
                            className="h-3 w-3 shrink-0"
                          />
                          {catalogue.categoryBySlug.get(plant.category)?.name ??
                            plant.category}
                        </p>
                      ) : null}
                    </div>
                  </div>
                  <AddControl plant={plant} />
                </li>
              ))}
            </ul>
          </section>

          {related.length > 0 ? (
            <section
              aria-labelledby="related-title"
              className="px-4 pb-10 md:px-10 md:pb-14"
            >
              <h2
                id="related-title"
                className="text-[clamp(1.2rem,1.8vw,1.5rem)] font-semibold tracking-[-0.02em] text-ink"
              >
                {t("detail.related", { category: categoryName })}
              </h2>
              <ul className="mt-5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                {related.map((item) => (
                  <li key={item.slug}>
                    <Link
                      href={`/catalogue/${item.slug}`}
                      className="lift flex items-baseline justify-between gap-3 rounded-md border border-rule bg-paper px-4 py-3 hover:border-forest/40"
                    >
                      <BotanicalName
                        name={item.botanical}
                        className="min-w-0 truncate text-[14px]"
                      />
                      <span className="shrink-0 truncate text-[12px] text-slate">
                        {item.commonName ?? ""}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          ) : null}
        </div>

        <aside className="w-full shrink-0 px-4 pb-10 md:px-10 lg:w-[420px] lg:ps-0 lg:pe-10 lg:pt-12">
          <div className="rounded-lg border border-rule bg-paper p-5 shadow-soft lg:sticky lg:top-24">
            <h2 className="text-[17px] font-semibold text-ink">{t("detail.facts")}</h2>
            <dl className="mt-3 border-t border-rule">
              <div className="border-b border-rule py-2.5">
                <dt className="mono-label">{t("detail.category")}</dt>
                <dd className="mt-1 flex flex-wrap gap-x-2 gap-y-1 text-[13px] leading-5 text-ink">
                  {species.categories.map((slug, index) => (
                    <span key={slug}>
                      <Link
                        href={`/catalogue?cat=${slug}`}
                        className="underline-offset-2 hover:underline"
                      >
                        {catalogue.categoryBySlug.get(slug)?.name ?? slug}
                      </Link>
                      {index < species.categories.length - 1 ? "," : null}
                    </span>
                  ))}
                </dd>
              </div>
              <div className="border-b border-rule py-2.5">
                <dt className="mono-label">{t("detail.plantType")}</dt>
                <dd className="mt-1 text-[13px] leading-5 text-ink">
                  {t(`customTypes.${species.specType}`)}
                </dd>
              </div>
              {nativeGroup ? (
                <div className="border-b border-rule py-2.5">
                  <dt className="mono-label">{t("detail.nativeGroup")}</dt>
                  <dd className="mt-1 text-[13px] leading-5 text-ink">
                    {t(`nativeGroups.${nativeGroup}`)}
                  </dd>
                </div>
              ) : null}
              {writtenAs.length > 0 ? (
                <div className="border-b border-rule py-2.5">
                  <dt className="mono-label">{t("detail.aka")}</dt>
                  <dd className="mt-1 text-[13px] leading-5 text-ink">
                    {writtenAs.join(", ")}
                  </dd>
                </div>
              ) : null}
            </dl>

            <div className={cn("mt-5 rounded-md p-4", accent.soft)}>
              <p className="text-[14px] font-semibold text-ink">
                {t("detail.pasteTitle")}
              </p>
              <p className="mt-1 text-[12px] leading-relaxed text-slate">
                {t("detail.pasteBody")}
              </p>
              <Button asChild variant="primary" className="mt-3 h-10 w-full text-[13px]">
                <Link href="/enquiry?paste=1">
                  <ClipboardPaste
                    aria-hidden="true"
                    className="h-3.5 w-3.5"
                    strokeWidth={1.6}
                  />
                  {t("pasteList")}
                </Link>
              </Button>
            </div>
          </div>
        </aside>
      </div>

      {previous || next ? (
        <nav
          aria-label={t("detail.browse")}
          className="grid grid-cols-1 gap-3 px-4 pb-12 sm:grid-cols-2 md:px-10 md:pb-16"
        >
          {previous ? (
            <Link
              href={`/catalogue/${previous.slug}`}
              className="lift flex min-w-0 items-center gap-3 rounded-lg border border-rule bg-paper px-5 py-4 hover:border-forest/40"
            >
              <ArrowLeft
                aria-hidden="true"
                className="h-4 w-4 shrink-0 text-slate"
                strokeWidth={1.6}
              />
              <span className="min-w-0">
                <span className="mono-label block">{t("detail.previous")}</span>
                <BotanicalName
                  name={previous.botanical}
                  className="mt-0.5 block truncate text-[14px]"
                />
              </span>
            </Link>
          ) : (
            <span className="hidden sm:block" />
          )}
          {next ? (
            <Link
              href={`/catalogue/${next.slug}`}
              className="lift flex min-w-0 items-center justify-end gap-3 rounded-lg border border-rule bg-paper px-5 py-4 text-end hover:border-forest/40"
            >
              <span className="min-w-0">
                <span className="mono-label block">{t("detail.next")}</span>
                <BotanicalName
                  name={next.botanical}
                  className="mt-0.5 block truncate text-[14px]"
                />
              </span>
              <ArrowRight
                aria-hidden="true"
                className="h-4 w-4 shrink-0 text-slate"
                strokeWidth={1.6}
              />
            </Link>
          ) : null}
        </nav>
      ) : null}
    </div>
  );
}
