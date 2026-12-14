import { Suspense } from "react";
import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { CatalogueView } from "@/features/catalogue/CatalogueView";
import { JsonLd } from "@/components/site/JsonLd";
import { Skeleton } from "@/components/ui/skeleton";
import { pageSchema } from "@/lib/metadata";
import { getCatalogue } from "@/lib/catalogue/server";
import { formatNumber } from "@/lib/utils";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "meta.catalogue" });
  const catalogue = await getCatalogue();

  return {
    title: t("title"),
    description: t("description", { count: formatNumber(catalogue.plantCount) }),
    alternates: {
      canonical: "/catalogue",
    },
    openGraph: {
      title: t("title"),
      description: t("description", { count: formatNumber(catalogue.plantCount) }),
      url: "/catalogue",
    },
  };
}

function CatalogueFallback() {
  return (
    <div className="mx-auto max-w-[1680px]" aria-busy="true">
      <div className="border-b border-rule px-4 pb-4 pt-6 md:px-5 md:pb-5 md:pt-8">
        <Skeleton className="h-8 w-56" />
        <Skeleton className="mt-3 h-3 w-full max-w-2xl" />
        <div className="mt-4 h-11 w-full border border-rule bg-paper" />
      </div>
      <div className="border-b border-rule px-3 py-2">
        <Skeleton className="h-4 w-40" />
      </div>
      <div className="grid grid-cols-1 gap-3 p-3 sm:grid-cols-2 sm:p-4 2xl:grid-cols-3">
        {Array.from({ length: 6 }, (_, index) => (
          <Skeleton key={index} className="h-32" />
        ))}
      </div>
    </div>
  );
}

export default async function CataloguePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const catalogue = await getCatalogue();
  const meta = await getTranslations("meta.catalogue");

  return (
    <>
      <JsonLd
        data={pageSchema({
          locale,
          path: "/catalogue",
          type: "CollectionPage",
          name: meta("title"),
          description: meta("description", { count: formatNumber(catalogue.plantCount) }),
        })}
      />
      <Suspense fallback={<CatalogueFallback />}>
        <CatalogueView speciesCount={catalogue.speciesCount} />
      </Suspense>
    </>
  );
}
