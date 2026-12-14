import {
  Building2,
  Droplets,
  Mountain,
  Sprout,
  Sun,
  TreeDeciduous,
  Waves,
  Wheat,
  type LucideIcon,
} from "lucide-react";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { pageMetadata, pageSchema } from "@/lib/metadata";
import type { NativeGroupKey, NativePaletteKey } from "@/data/native-groups";
import { getCatalogue } from "@/lib/catalogue/server";
import { PageHeader } from "@/components/site/PageHeader";
import { ACCENT, type AccentKey } from "@/components/site/category-visuals";
import { JsonLd } from "@/components/site/JsonLd";
import { BotanicalName } from "@/components/BotanicalName";
import { AddControl } from "@/features/catalogue/AddControl";
import { PaletteButton } from "@/features/native/PaletteButton";
import { Button } from "@/components/ui/button";
import { cn, formatNumber } from "@/lib/utils";

const SECTION = "px-5 py-14 md:px-10 md:py-20";
const SECTION_TITLE =
  "max-w-[24ch] text-[clamp(1.85rem,3vw,2.75rem)] font-semibold leading-[1.04] tracking-[-0.025em] text-ink";

/* Each palette and group keeps one colour and one mark across the page. */
const PALETTE_VISUAL: Record<NativePaletteKey, { icon: LucideIcon; accent: AccentKey }> =
  {
    street: { icon: Building2, accent: "sun" },
    coastal: { icon: Waves, accent: "wadi" },
    desert: { icon: Sun, accent: "sand" },
  };

const GROUP_VISUAL: Record<NativeGroupKey, { icon: LucideIcon; accent: AccentKey }> = {
  trees: { icon: TreeDeciduous, accent: "forest" },
  shrubs: { icon: Sprout, accent: "bloom" },
  grasses: { icon: Wheat, accent: "sun" },
  halophytes: { icon: Droplets, accent: "wadi" },
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  return pageMetadata({ locale, path: "/uae-native", namespace: "meta.native" });
}

export default async function NativePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("native");
  const plantCatalogue = await getCatalogue();
  const meta = await getTranslations("meta.native");
  const catalogue = await getTranslations("catalogue");

  return (
    <div className="mx-auto max-w-[1680px]">
      <JsonLd
        data={pageSchema({
          locale,
          path: "/uae-native",
          type: "CollectionPage",
          name: meta("title"),
          description: meta("description"),
        })}
      />

      <PageHeader
        title={t("title")}
        intro={t("intro")}
        icon={<Mountain aria-hidden="true" strokeWidth={1.6} className="h-5 w-5" />}
        accent="sand"
        actions={
          <>
            <Button asChild>
              <Link href="/catalogue?native=1">{catalogue("browse")}</Link>
            </Button>
            <p className="text-[13px] leading-5 text-slate">
              {t("count", { count: formatNumber(plantCatalogue.nativeSpeciesCount) })}
            </p>
          </>
        }
      />

      <section aria-labelledby="palettes-title" className={SECTION}>
        <h2 id="palettes-title" className={SECTION_TITLE}>
          {t("palettesTitle")}
        </h2>
        <p className="mt-3 max-w-[56ch] text-[15px] leading-[1.65] text-slate">
          {t("palettesIntro")}
        </p>

        <div className="mt-9 grid grid-cols-1 gap-x-10 gap-y-10 md:grid-cols-3">
          {plantCatalogue.nativePalettes.map((palette) => {
            const { icon: Icon, accent } = PALETTE_VISUAL[palette.key];
            const tone = ACCENT[accent];
            return (
              <article key={palette.key} className={cn("border-t-2 pt-4", tone.top)}>
                <h3 className="flex items-center gap-2 text-[18px] font-medium leading-snug text-ink">
                  <Icon
                    aria-hidden="true"
                    strokeWidth={1.6}
                    className={cn("h-4 w-4 shrink-0", tone.text)}
                  />
                  {t(`palette.${palette.key}`)}
                </h3>
                <p className="mt-2 text-[14px] leading-[1.6] text-slate">
                  {t(`palette.${palette.key}Note`)}
                </p>
                <ul className="mt-4 border-t border-rule">
                  {palette.plants.slice(0, 4).map((plant) => (
                    <li key={plant.id} className="border-b border-rule/70 py-2">
                      <BotanicalName name={plant.botanical} className="text-[14px]" />
                    </li>
                  ))}
                </ul>
                {palette.plants.length > 4 ? (
                  <p className="mt-2 text-[12px] text-slate">
                    {t("paletteMore", { count: palette.plants.length - 4 })}
                  </p>
                ) : null}
                <div className="mt-4">
                  <PaletteButton
                    plants={palette.plants}
                    name={t(`palette.${palette.key}`)}
                  />
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section aria-labelledby="schedule-title" className={`${SECTION} pb-6 md:pb-8`}>
        <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
          <h2 id="schedule-title" className={SECTION_TITLE}>
            {t("listTitle")}
          </h2>
          <p className="num text-[12px] text-slate">
            {formatNumber(plantCatalogue.nativePlants.length)}
          </p>
        </div>

        {plantCatalogue.nativeGroups.map((group) => {
          const { icon: Icon, accent } = GROUP_VISUAL[group.key];
          const tone = ACCENT[accent];
          return (
            <div key={group.key} className="mt-10 first:mt-8">
              <div className="flex items-baseline justify-between gap-4 border-b border-ink pb-2">
                <h3 className="flex items-center gap-2 text-[15px] font-medium text-ink">
                  <Icon
                    aria-hidden="true"
                    strokeWidth={1.6}
                    className={cn("h-4 w-4 shrink-0", tone.text)}
                  />
                  {t(`grouping.${group.key}`)}
                </h3>
                <span className="num text-[12px] text-slate">
                  {formatNumber(group.plants.length)}
                </span>
              </div>
              <ul>
                {group.plants.map((plant) => (
                  <li
                    key={plant.id}
                    className="flex items-center justify-between gap-4 border-b border-rule/60 py-2 transition-colors duration-[120ms] hover:bg-chalk"
                  >
                    <Link
                      href={`/catalogue?q=${encodeURIComponent(plant.botanical)}`}
                      className="min-w-0"
                    >
                      <BotanicalName name={plant.botanical} className="text-[15px]" />
                      {plant.commonName ? (
                        <span className="ms-3 text-[12px] text-slate">
                          {plant.commonName}
                        </span>
                      ) : null}
                    </Link>
                    <AddControl plant={plant} />
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </section>

      <section className="border-b border-rule px-5 py-10 md:px-10">
        <p className="max-w-2xl text-[14px] leading-[1.65] text-slate">
          {t("groupingNote")} {catalogue("nativeLegend")}
        </p>
        <Button asChild variant="link" className="mt-3 px-0">
          <Link href="/catalogue?native=1&group=0">{catalogue("filters")}</Link>
        </Button>
      </section>
    </div>
  );
}
