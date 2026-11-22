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
import { categoryBySlug } from "@/data/plants";
import { nativeGroupOf } from "@/data/native-groups";
import {
  SPECIES,
  moreInCategory,
  speciesBySlug,
  speciesNeighbours,
} from "@/data/species";
import { absoluteUrl, localePath } from "@/lib/metadata";
import { cn } from "@/lib/utils";
import { site, whatsappLink } from "@/config/site";

type Params = { locale: string; slug: string };

/** The set is the catalogue: any other slug is a 404, not a rendered shell. */
export const dynamicParams = false;

export function generateStaticParams() {
  return SPECIES.map((species) => ({ slug: species.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const species = speciesBySlug.get(slug);
  if (!species) return {};

  const t = await getTranslations({ locale, namespace: "meta.species" });
  const category = categoryBySlug.get(species.category);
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

  const species = speciesBySlug.get(slug);
  if (!species) notFound();

  const t = await getTranslations("catalogue");
  const meta = await getTranslations("meta.species");
  const common = await getTranslations("common");
  const category = categoryBySlug.get(species.category);
  const categoryName = category?.name ?? species.category;
  const accent = ACCENT[CATEGORY_ACCENT[species.category]];
  const { previous, next } = speciesNeighbours(species);
  const related = moreInCategory(species);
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
    <div className="mx-auto max-w-[1680px] border-x border-rule">
      <JsonLd data={schema} />

      <div
        className={cn(
          "border-b border-t-2 border-rule px-4 pb-7 pt-4 md:px-10 md:pb-9 md:pt-5",
          accent.top,
        )}
      >
        <nav
          aria-label={t("detail.breadcrumb")}
          className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] leading-4 text-slate"
        >
          <Link
            href="/catalogue"
            className="underline-offset-2 hover:text-ink hover:underline"
          >
            {t("detail.back")}
          </Link>
          <span aria-hidden="true">/</span>
          <Link
            href={`/catalogue?cat=${species.category}`}
            className="underline-offset-2 hover:text-ink hover:underline"
          >
            {categoryName}
          </Link>
          <span aria-hidden="true">/</span>
          <span className="min-w-0 truncate text-ink">{species.botanical}</span>
        </nav>

        <div className="mt-5 flex flex-wrap items-end justify-between gap-x-8 gap-y-5">
          <div className="min-w-0">
            <p className={cn("mono-label-accent flex items-center gap-1.5", accent.text)}>
              <CategoryIcon slug={species.category} className="h-3.5 w-3.5 shrink-0" />
              {t("detail.lineCount", { count: species.plants.length })} · {categoryName}
            </p>
            <h1 className="mt-2 max-w-[24ch] text-[clamp(1.9rem,3.4vw,2.9rem)] font-semibold leading-[1.04] tracking-[-0.02em]">
              <BotanicalName name={species.botanical} />
            </h1>
            {species.commonName ? (
              <p className="mt-2 text-[16px] leading-snug text-slate">
                {species.commonName}
              </p>
            ) : null}
            <div className="mt-4 flex flex-wrap items-center gap-2">
              {species.isNative ? (
                <Badge variant="native">{common("native")}</Badge>
              ) : null}
              <Badge variant="outline">{t(`customTypes.${species.specType}`)}</Badge>
              {species.plants.length > 1 ? (
                <Badge variant="plain">
                  {t("variants", { count: species.plants.length })}
                </Badge>
              ) : null}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {species.plants.length === 1 && species.plants[0] ? (
              <AddControl plant={species.plants[0]} size="md" />
            ) : (
              <AddAllControl plants={species.plants} />
            )}
            <Button asChild variant="secondary">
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
        <div className="min-w-0 flex-1 lg:border-e lg:border-rule">
          <section
            aria-labelledby="lines-title"
            className="border-b border-rule px-4 py-6 md:px-10 md:py-8"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
              <h2 id="lines-title" className="mono-label">
                {t("detail.linesTitle")}
              </h2>
              <p className="text-[11px] leading-4 text-slate">{t("detail.linesNote")}</p>
            </div>
            <ul className="mt-3 divide-y divide-rule border-y border-rule">
              {species.plants.map((plant) => (
                <li
                  key={plant.id}
                  className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 py-3"
                >
                  <div className="flex min-w-0 items-center gap-2.5">
                    {plant.swatch ? (
                      <span
                        aria-hidden="true"
                        className="h-3 w-3 shrink-0 border border-rule"
                        style={{ backgroundColor: plant.swatch }}
                      />
                    ) : null}
                    <div className="min-w-0">
                      <p className="truncate text-[14px] text-ink">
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
                          {categoryBySlug.get(plant.category)?.name ?? plant.category}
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
              className="px-4 py-6 md:px-10 md:py-8"
            >
              <h2 id="related-title" className="mono-label">
                {t("detail.related", { category: categoryName })}
              </h2>
              <ul className="mt-3 grid grid-cols-1 gap-x-8 border-t border-rule sm:grid-cols-2">
                {related.map((item) => (
                  <li key={item.slug} className="border-b border-rule">
                    <Link
                      href={`/catalogue/${item.slug}`}
                      className="flex items-baseline justify-between gap-3 py-2.5 transition-colors duration-[120ms] hover:bg-lichen/40"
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

        <aside className="w-full shrink-0 border-t border-rule px-4 py-6 md:px-10 md:py-8 lg:w-[392px] lg:border-t-0 lg:px-6">
          <h2 className="mono-label">{t("detail.facts")}</h2>
          <dl className="mt-2 border-t border-rule">
            <div className="border-b border-rule py-2.5">
              <dt className="mono-label">{t("detail.category")}</dt>
              <dd className="mt-1 flex flex-wrap gap-x-2 gap-y-1 text-[13px] leading-5 text-ink">
                {species.categories.map((slug, index) => (
                  <span key={slug}>
                    <Link
                      href={`/catalogue?cat=${slug}`}
                      className="underline-offset-2 hover:underline"
                    >
                      {categoryBySlug.get(slug)?.name ?? slug}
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

          <div
            className={cn(
              "mt-6 border border-rule border-t-2 p-3",
              accent.top,
              accent.soft,
            )}
          >
            <p className="text-[13px] font-medium text-ink">{t("detail.pasteTitle")}</p>
            <p className="mt-1 text-[12px] leading-relaxed text-slate">
              {t("detail.pasteBody")}
            </p>
            <Button asChild variant="secondary" className="mt-3 h-9 w-full text-[12px]">
              <Link href="/catalogue?paste=1">
                <ClipboardPaste
                  aria-hidden="true"
                  className="h-3.5 w-3.5"
                  strokeWidth={1.6}
                />
                {t("pasteList")}
              </Link>
            </Button>
          </div>
        </aside>
      </div>

      {previous || next ? (
        <nav
          aria-label={t("detail.browse")}
          className="grid grid-cols-1 border-t border-rule sm:grid-cols-2"
        >
          {previous ? (
            <Link
              href={`/catalogue/${previous.slug}`}
              className="flex min-w-0 items-center gap-3 border-b border-rule px-4 py-4 transition-colors duration-[120ms] hover:bg-lichen/40 sm:border-b-0 sm:border-e md:px-10"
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
              className="flex min-w-0 items-center justify-end gap-3 px-4 py-4 text-end transition-colors duration-[120ms] hover:bg-lichen/40 md:px-10"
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
