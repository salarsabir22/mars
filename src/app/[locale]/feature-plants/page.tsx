import { Scissors, TreeDeciduous } from "lucide-react";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { pageMetadata, pageSchema } from "@/lib/metadata";
import { PageHeader } from "@/components/site/PageHeader";
import { ACCENT } from "@/components/site/category-visuals";
import { JsonLd } from "@/components/site/JsonLd";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const SECTION = "border-b border-rule px-5 py-12 md:px-10 md:py-16";
const SECTION_TITLE =
  "text-[clamp(1.5rem,2.1vw,1.95rem)] font-semibold tracking-[-0.01em] text-ink";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  return pageMetadata({ locale, path: "/feature-plants", namespace: "meta.featured" });
}

export default async function FeaturePlantsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("featured");
  const meta = await getTranslations("meta.featured");
  const common = await getTranslations("common");

  return (
    <div className="mx-auto max-w-[1680px] border-x border-rule">
      <JsonLd
        data={pageSchema({
          locale,
          path: "/feature-plants",
          type: "CollectionPage",
          name: meta("title"),
          description: meta("description"),
        })}
      />

      <PageHeader
        title={t("title")}
        intro={t("intro")}
        icon={<Scissors aria-hidden="true" strokeWidth={1.6} className="h-5 w-5" />}
        accent="clay"
      />

      <section aria-label={t("shapedTitle")} className={SECTION}>
        <div className="grid grid-cols-1 gap-x-12 gap-y-12 md:grid-cols-2">
          <div className={cn("flex flex-col border-t-2 pt-5", ACCENT.clay.top)}>
            <h2 className={cn(SECTION_TITLE, "flex items-center gap-2.5")}>
              <Scissors
                aria-hidden="true"
                strokeWidth={1.6}
                className="h-5 w-5 shrink-0 text-clay"
              />
              {t("shapedTitle")}
            </h2>
            <p className="mt-3 max-w-[46ch] text-[15px] leading-[1.65] text-slate">
              {t("shapedBody")}
            </p>
            <div className="mt-auto pt-6">
              <Button asChild variant="link" className="px-0">
                <Link href="/catalogue?cat=shaped-plants">{t("shapedLink")}</Link>
              </Button>
            </div>
          </div>
          <div className={cn("flex flex-col border-t-2 pt-5", ACCENT.forest.top)}>
            <h2 className={cn(SECTION_TITLE, "flex items-center gap-2.5")}>
              <TreeDeciduous
                aria-hidden="true"
                strokeWidth={1.6}
                className="h-5 w-5 shrink-0 text-forest"
              />
              {t("specimenTitle")}
            </h2>
            <p className="mt-3 max-w-[46ch] text-[15px] leading-[1.65] text-slate">
              {t("specimenBody")}
            </p>
            <div className="mt-auto pt-6">
              <Button asChild variant="link" className="px-0">
                <Link href="/catalogue?type=structural">{t("specimenLink")}</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-rule">
        <div className="grid grid-cols-1 items-center gap-6 px-5 py-10 md:grid-cols-12 md:px-10">
          <p className="max-w-[54ch] text-[15px] leading-[1.65] text-ink md:col-span-8">
            {t("note")}
          </p>
          <div className="md:col-span-4 md:justify-self-end">
            <Button asChild>
              <Link href="/catalogue">{common("startEnquiry")}</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
