import { Suspense } from "react";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { JsonLd } from "@/components/site/JsonLd";
import { EnquiryView } from "@/features/enquiry/EnquiryView";
import { pageMetadata, pageSchema } from "@/lib/metadata";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  return pageMetadata({ locale, path: "/enquiry", namespace: "meta.enquiry" });
}

export default async function EnquiryPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const meta = await getTranslations("meta.enquiry");

  return (
    <>
      <JsonLd
        data={pageSchema({
          locale,
          path: "/enquiry",
          type: "WebPage",
          name: meta("title"),
          description: meta("description"),
        })}
      />
      <Suspense>
        <EnquiryView />
      </Suspense>
    </>
  );
}
