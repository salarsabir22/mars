import type { Metadata } from "next";
import type { ReactNode } from "react";
import { notFound } from "next/navigation";
import { IBM_Plex_Mono, Instrument_Serif, Schibsted_Grotesk } from "next/font/google";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { getMessages, getTranslations, setRequestLocale } from "next-intl/server";
import { routing } from "@/i18n/routing";
import { site } from "@/config/site";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeRestore } from "@/components/site/ThemeRestore";
import { StoreHydrator } from "@/hooks/use-hydrated";
import { CatalogueProvider } from "@/lib/catalogue/client";
import { getCatalogue } from "@/lib/catalogue/server";
import "../globals.css";

const sans = Schibsted_Grotesk({
  subsets: ["latin"],
  variable: "--font-schibsted",
  display: "swap",
});

const display = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument",
  display: "swap",
});

const mono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-plex-mono",
  display: "swap",
});

/**
 * Pages are static, refreshed when the dashboard publishes the catalogue and
 * at least hourly. Must stay a literal: see CATALOGUE_REVALIDATE_SECONDS.
 */
export const revalidate = 3600;

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "meta.home" });

  return {
    metadataBase: new URL(site.url),
    title: { default: t("title"), template: `%s | ${site.shortName}` },
    description: t("description"),
    applicationName: site.name,
    alternates: {
      canonical: "/",
    },
    openGraph: {
      type: "website",
      siteName: site.name,
      title: t("title"),
      description: t("description"),
      url: site.url,
      locale: "en_AE",
    },
    robots: { index: true, follow: true },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);

  const messages = await getMessages();
  const nav = await getTranslations("nav");
  const catalogue = await getCatalogue();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    additionalType: "https://schema.org/GardenStore",
    name: site.name,
    url: site.url,
    email: site.email,
    telephone: site.phoneE164,
    description: site.description,
    address: {
      "@type": "PostalAddress",
      streetAddress: site.address.street,
      addressLocality: site.address.locality,
      addressRegion: site.address.region,
      addressCountry: site.address.country,
    },
    areaServed: "United Arab Emirates",
  };

  return (
    <html
      lang="en"
      className={`${sans.variable} ${display.variable} ${mono.variable}`}
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html:
              "(function(){try{var t=localStorage.getItem('mars-theme');if(t==='dark'){document.documentElement.dataset.theme='dark'}}catch(e){}})();",
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-dvh bg-chalk font-sans text-ink antialiased">
        <NextIntlClientProvider messages={messages} locale={locale}>
          <CatalogueProvider data={catalogue.data}>
            <TooltipProvider delayDuration={200}>
              <StoreHydrator />
              <ThemeRestore />
              <a href="#main" className="skip-link">
                {nav("skip")}
              </a>
              <Nav />
              <main id="main" tabIndex={-1}>
                {children}
              </main>
              <Footer />
              <Toaster />
            </TooltipProvider>
          </CatalogueProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
