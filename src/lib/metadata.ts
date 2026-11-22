import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { site } from "@/config/site";
import { routing } from "@/i18n/routing";

export function localePath(locale: string, path: string): string {
  const clean = path === "/" ? "" : path;
  return locale === routing.defaultLocale ? clean || "/" : `/${locale}${clean}`;
}

export function absoluteUrl(locale: string, path: string): string {
  return `${site.url}${localePath(locale, path)}`;
}

/**
 * One page of the drawing set, described for search engines. The site-wide
 * LocalBusiness node is emitted once by the locale layout; this adds the page
 * itself and its position in the site.
 */
export function pageSchema({
  locale,
  path,
  type,
  name,
  description,
}: {
  locale: string;
  path: string;
  type: "WebPage" | "AboutPage" | "ContactPage" | "CollectionPage" | "FAQPage";
  name: string;
  description: string;
}) {
  const url = absoluteUrl(locale, path);
  return {
    "@context": "https://schema.org",
    "@type": type,
    name,
    description,
    url,
    inLanguage: "en",
    isPartOf: {
      "@type": "WebSite",
      name: site.name,
      url: site.url,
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
        ...(path === "/" ? [] : [{ "@type": "ListItem", position: 2, name, item: url }]),
      ],
    },
  };
}

/**
 * Per-page metadata. The title template and metadataBase come from the locale
 * layout; everything here only varies by page and by language.
 */
export async function pageMetadata({
  locale,
  path,
  namespace,
}: {
  locale: string;
  path: string;
  namespace: string;
}): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace });
  const canonical = localePath(locale, path);

  return {
    title: t("title"),
    description: t("description"),
    alternates: { canonical },
    openGraph: {
      type: "website",
      siteName: site.name,
      title: `${t("title")} | ${site.shortName}`,
      description: t("description"),
      url: `${site.url}${canonical}`,
      locale: "en_AE",
    },
  };
}
