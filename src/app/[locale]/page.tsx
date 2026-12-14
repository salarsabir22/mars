import { getTranslations, setRequestLocale } from "next-intl/server";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { getCatalogue } from "@/lib/catalogue/server";
import { site } from "@/config/site";
import { categoryPhotos, photos } from "@/config/photos";
import { BotanicalName } from "@/components/BotanicalName";
import { speciesSlug } from "@/lib/species-slug";
import { JsonLd } from "@/components/site/JsonLd";
import { pageSchema } from "@/lib/metadata";
import { HomeSearch } from "@/components/site/HomeSearch";
import { Photo } from "@/components/site/Photo";
import { Button } from "@/components/ui/button";
import { cn, formatNumber } from "@/lib/utils";

const SECTION = "px-5 py-16 md:px-10 md:py-28";
const SECTION_TITLE =
  "font-display max-w-[18ch] text-[clamp(2.4rem,5vw,4.5rem)] leading-[0.98] tracking-[-0.015em] text-ink";
const KICKER = "text-[13px] font-medium uppercase tracking-[0.18em] text-slate";

/** Species featured in the native panel, if the dashboard lists them. */
const NATIVE_FEATURED = [
  "Prosopis cineraria",
  "Ziziphus spina-christi",
  "Acacia tortilis",
];

/** The indigenous range leads the index as one large tile. */
const FEATURE_CATEGORY = "indigenous-plants-of-uae";
/**
 * The indoor range, when the catalogue has it, is the second large tile. It
 * sits bottom right so the other twelve fill the grid around the two.
 */
const SECOND_FEATURE = "indoor-plants";

/** Sets the second sentence of a two-sentence title in italic. */
function Headline({ text }: { text: string }) {
  const split = text.indexOf(". ");
  if (split === -1) return <>{text}</>;
  return (
    <>
      {text.slice(0, split + 1)} <em>{text.slice(split + 2)}</em>
    </>
  );
}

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
    { value: formatNumber(plantCatalogue.plantCount), label: t("facts.lines") },
    { value: String(plantCatalogue.categories.length), label: t("facts.categories") },
    { value: String(plantCatalogue.nativeSpeciesCount), label: t("facts.native") },
    { value: String(site.importCountries), label: t("facts.countries") },
  ];

  const process = [
    { title: t("process.one"), note: t("process.oneNote") },
    { title: t("process.two"), note: t("process.twoNote") },
    { title: t("process.three"), note: t("process.threeNote") },
    { title: t("process.four"), note: t("process.fourNote") },
  ];

  const supply = [
    {
      title: t("supply.contractors"),
      note: t("supply.contractorsNote"),
      photo: photos.gardening,
    },
    { title: t("supply.main"), note: t("supply.mainNote"), photo: photos.villaPool },
    {
      title: t("supply.architects"),
      note: t("supply.architectsNote"),
      photo: photos.villaNight,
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

  // The feature tile first, then the rest in catalogue order.
  const categories = [
    ...plantCatalogue.categories.filter((c) => c.slug === FEATURE_CATEGORY),
    ...plantCatalogue.categories.filter((c) => c.slug !== FEATURE_CATEGORY),
  ];

  return (
    <div>
      <JsonLd
        data={pageSchema({
          locale,
          path: "/",
          type: "WebPage",
          name: meta("title"),
          description: meta("description"),
        })}
      />

      {/* Hero: one full-bleed photograph, the statement set over it. */}
      <section
        aria-labelledby="hero-title"
        className="relative isolate flex min-h-[calc(100svh-4rem)] flex-col justify-end overflow-hidden bg-deep text-on-deep"
      >
        <Photo
          photo={photos.hero}
          sizes="100vw"
          preload
          decorative
          className="-z-20 animate-[slowZoom_24s_ease-out_both] motion-reduce:animate-none"
        />
        <div aria-hidden="true" className="photo-scrim absolute inset-0 -z-10" />

        <div className="mx-auto w-full max-w-[1680px] px-5 pb-10 pt-28 md:px-10 md:pb-14">
          <p className="rise text-[13px] font-medium uppercase tracking-[0.22em] text-lime">
            {t("eyebrow")}
          </p>
          <h1
            id="hero-title"
            className="rise font-display mt-5 max-w-[13ch] text-[clamp(3.4rem,9vw,8.5rem)] leading-[0.92] tracking-[-0.02em] [--rise-delay:60ms]"
          >
            <Headline text={t("title")} />
          </h1>
          <div className="mt-8 grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="rise max-w-[54ch] text-[16px] leading-[1.65] text-on-deep/85 [--rise-delay:120ms] md:text-[18px]">
                {t("intro")}
              </p>
              <div className="rise mt-8 max-w-2xl [--rise-delay:180ms]">
                <HomeSearch />
              </div>
              <div className="rise mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 [--rise-delay:220ms]">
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
                  className="inline-flex min-h-11 items-center text-[15px] text-on-deep/75 underline decoration-on-deep/30 underline-offset-4 transition-colors hover:text-on-deep hover:decoration-lime"
                >
                  {t("howItWorks")}
                </Link>
              </div>
            </div>

            <dl className="rise grid grid-cols-2 gap-x-8 gap-y-6 border-t border-on-deep/20 pt-6 [--rise-delay:280ms] lg:col-span-5">
              {facts.map((fact) => (
                <div key={fact.label} className="flex flex-col-reverse gap-1">
                  <dt className="text-[13px] leading-5 text-on-deep/70">{fact.label}</dt>
                  <dd className="font-display text-[clamp(2.6rem,4vw,3.75rem)] leading-none">
                    {fact.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-[1680px]">
        {/* Category index: a photograph for each part of the range. */}
        <section aria-labelledby="index-title" className={SECTION}>
          <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-5">
            <div>
              <p className={KICKER}>
                {formatNumber(plantCatalogue.plantCount)} {t("facts.lines")} ·{" "}
                {plantCatalogue.categories.length} {t("facts.categories")}
              </p>
              <h2 id="index-title" className={cn(SECTION_TITLE, "mt-4")}>
                {t("indexTitle")}
              </h2>
            </div>
            <Button asChild variant="secondary">
              <Link href="/catalogue">
                {common("catalogue")}
                <ArrowRight aria-hidden="true" className="h-4 w-4 rtl:rotate-180" strokeWidth={1.8} />
              </Link>
            </Button>
          </div>

          <ul className="mt-12 grid auto-rows-[15rem] grid-cols-2 gap-2 sm:auto-rows-[17rem] md:grid-cols-4 md:gap-3 lg:auto-rows-[19rem]">
            {categories.map((category) => {
              const second = category.slug === SECOND_FEATURE;
              const feature = category.slug === FEATURE_CATEGORY || second;
              return (
                <li
                  key={category.slug}
                  className={cn(
                    "min-w-0",
                    feature && "col-span-2 row-span-2",
                    second && "md:col-start-3 md:row-start-4",
                  )}
                >
                  <Link
                    href={`/catalogue?cat=${category.slug}`}
                    className="group relative isolate flex h-full flex-col justify-end overflow-hidden rounded-lg bg-deep p-4 text-on-deep md:p-5"
                  >
                    <Photo
                      photo={categoryPhotos[category.slug]}
                      sizes={feature ? "(min-width: 768px) 50vw, 100vw" : "(min-width: 768px) 25vw, 50vw"}
                      decorative
                      className="-z-20 transition-transform duration-[900ms] ease-out group-hover:scale-[1.06]"
                    />
                    <span aria-hidden="true" className="photo-scrim-soft absolute inset-0 -z-10" />
                    <span className="absolute end-4 top-4 rounded-full bg-deep/55 px-2.5 py-1 text-[12px] tabular-nums backdrop-blur-sm md:end-5 md:top-5">
                      {category.count}
                    </span>
                    <span
                      className={cn(
                        "font-display flex items-end justify-between gap-3 leading-[1.02]",
                        feature ? "text-[clamp(2rem,4vw,3.5rem)]" : "text-[clamp(1.35rem,2vw,1.85rem)]",
                      )}
                    >
                      {category.name}
                      <ArrowUpRight
                        aria-hidden="true"
                        strokeWidth={1.6}
                        className="mb-1 h-5 w-5 shrink-0 opacity-0 transition duration-300 group-hover:opacity-100 rtl:-scale-x-100"
                      />
                    </span>
                    {feature ? (
                      <span className="mt-3 hidden max-w-[48ch] text-[14px] leading-[1.6] text-on-deep/80 sm:block">
                        {category.description}
                      </span>
                    ) : null}
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>

        {/* The grower: photograph and points side by side. */}
        <section aria-labelledby="grower-title" className="px-5 pb-16 md:px-10 md:pb-28">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-16">
            <div className="relative min-h-[22rem] overflow-hidden rounded-lg md:col-span-6 md:min-h-[38rem]">
              <Photo photo={photos.handsSoil} sizes="(min-width: 768px) 50vw, 100vw" />
            </div>
            <div className="flex flex-col justify-center md:col-span-6">
              <p className={KICKER}>{t("growerKicker")}</p>
              <h2 id="grower-title" className={cn(SECTION_TITLE, "mt-4")}>
                {t("growerTitle")}
              </h2>
              <ol className="mt-10 border-t border-rule">
                {grower.map((point, index) => (
                  <li
                    key={point}
                    className="flex gap-6 border-b border-rule py-5 text-[16px] leading-[1.6] text-ink"
                  >
                    <span aria-hidden="true" className="font-display w-8 shrink-0 text-[22px] leading-none text-slate">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    {point}
                  </li>
                ))}
              </ol>
              <div>
                <Button asChild variant="primary" size="lg" className="mt-10">
                  <Link href="/about">
                    {t("growerLink")}
                    <ArrowRight aria-hidden="true" className="h-4 w-4 rtl:rotate-180" strokeWidth={1.8} />
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* Process: four steps on the deep band, numbered in the display face. */}
      <section aria-labelledby="process-title" className="band-deep">
        <div className="mx-auto max-w-[1680px] px-5 py-16 md:px-10 md:py-28">
          <div className="grid gap-10 md:grid-cols-12">
            <h2
              id="process-title"
              className="font-display max-w-[14ch] text-[clamp(2.4rem,5vw,4.5rem)] leading-[0.98] tracking-[-0.015em] md:col-span-5"
            >
              {t("processTitle")}
            </h2>
            <div className="md:col-span-7 md:self-end md:justify-self-end">
              <Button asChild variant="lime" size="lg">
                <Link href="/enquiry?paste=1">{catalogue("pasteList")}</Link>
              </Button>
            </div>
          </div>
          <ol className="mt-14 grid grid-cols-1 gap-y-10 sm:grid-cols-2 sm:gap-x-8 lg:grid-cols-4">
            {process.map((item, index) => (
              <li key={item.title} className="border-t border-deep-rule pt-6">
                <span aria-hidden="true" className="font-display block text-[4.5rem] leading-none text-lime">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <p className="mt-6 text-[18px] font-semibold leading-snug">
                  <span className="sr-only">{index + 1}. </span>
                  {item.title}
                </p>
                <p className="mt-2 max-w-[32ch] text-[15px] leading-[1.6] text-on-deep-muted">
                  {item.note}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <div className="mx-auto max-w-[1680px]">
        {/* Who we supply: three photo cards. */}
        <section aria-labelledby="supply-title" className={SECTION}>
          <h2 id="supply-title" className={SECTION_TITLE}>
            {t("supplyTitle")}
          </h2>
          <ul className="mt-12 grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-6">
            {supply.map((item) => (
              <li key={item.title} className="group">
                <div className="relative aspect-[4/5] overflow-hidden rounded-lg bg-deep">
                  <Photo
                    photo={item.photo}
                    sizes="(min-width: 768px) 33vw, 100vw"
                    className="transition-transform duration-[900ms] ease-out group-hover:scale-[1.04]"
                  />
                </div>
                <h3 className="font-display mt-6 text-[clamp(1.6rem,2.4vw,2.1rem)] leading-[1.05] text-ink">
                  {item.title}
                </h3>
                <p className="mt-3 max-w-[44ch] text-[15px] leading-[1.65] text-slate">{item.note}</p>
              </li>
            ))}
          </ul>
        </section>
      </div>

      {/* Native range: the desert, full bleed. */}
      <section
        aria-labelledby="native-title"
        className="relative isolate overflow-hidden bg-deep text-on-deep"
      >
        <Photo photo={photos.dunes} sizes="100vw" decorative className="-z-20" />
        <div aria-hidden="true" className="photo-scrim absolute inset-0 -z-10" />
        <div className="mx-auto grid max-w-[1680px] grid-cols-1 gap-12 px-5 py-20 md:grid-cols-12 md:px-10 md:py-36">
          <div className="md:col-span-7">
            <p className="text-[13px] font-medium uppercase tracking-[0.18em] text-lime">
              {t("facts.native")}
            </p>
            <h2
              id="native-title"
              className="font-display mt-4 max-w-[14ch] text-[clamp(2.6rem,6vw,5.5rem)] leading-[0.95] tracking-[-0.015em]"
            >
              {t("nativeTitle")}
            </h2>
            <p className="mt-6 max-w-[46ch] text-[17px] leading-[1.65] text-on-deep/85">
              {t("nativeBody")}
            </p>
          </div>
          <div className="self-end md:col-span-5 md:justify-self-end md:w-full md:max-w-[26rem]">
            <ul className="overflow-hidden rounded-lg border border-on-deep/15 bg-deep/40 backdrop-blur-md">
              {native.map((species) => (
                <li key={species.slug} className="border-b border-on-deep/15 last:border-b-0">
                  <Link
                    href={`/catalogue/${species.slug}`}
                    className="flex items-baseline justify-between gap-6 px-5 py-4 transition-colors duration-150 hover:bg-on-deep/10"
                  >
                    <BotanicalName name={species.botanical} className="text-[16px] text-on-deep" />
                    <span className="text-[13px] text-on-deep/70">{species.commonName ?? ""}</span>
                  </Link>
                </li>
              ))}
            </ul>
            <Button asChild variant="lime" size="lg" className="mt-6">
              <Link href="/uae-native">
                {t("nativeLink")}
                <ArrowRight aria-hidden="true" className="h-4 w-4 rtl:rotate-180" strokeWidth={1.8} />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Closing: the city the plants are grown for. */}
      <section className="mx-auto max-w-[1680px] px-5 py-16 md:px-10 md:py-24">
        <div className="relative isolate overflow-hidden rounded-xl bg-deep text-on-deep">
          <Photo photo={photos.dubai} sizes="100vw" decorative className="-z-20" />
          <div aria-hidden="true" className="photo-scrim absolute inset-0 -z-10" />
          <div className="grid grid-cols-1 items-end gap-8 px-6 pb-12 pt-40 md:grid-cols-12 md:px-14 md:pb-16 md:pt-64">
            <div className="md:col-span-7">
              <h2 className="font-display max-w-[16ch] text-[clamp(2.4rem,5vw,4.5rem)] leading-[0.98] tracking-[-0.015em]">
                {t("closingTitle")}
              </h2>
              <p className="mt-5 max-w-xl text-[17px] leading-[1.65] text-on-deep/85">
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
                  <ArrowRight aria-hidden="true" className="h-4 w-4 rtl:rotate-180" strokeWidth={1.8} />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
