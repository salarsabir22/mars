import {
  ArrowRight,
  Briefcase,
  Building2,
  Flower2,
  Home,
  Landmark,
  Scissors,
  Shovel,
  Sprout,
  Store,
  type LucideIcon,
} from "lucide-react";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { pageMetadata, pageSchema } from "@/lib/metadata";
import { PageHeader } from "@/components/site/PageHeader";
import { ACCENT, type AccentKey } from "@/components/site/category-visuals";
import { JsonLd } from "@/components/site/JsonLd";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { cn } from "@/lib/utils";

const SECTION = "px-5 py-14 md:px-10 md:py-20";
const SECTION_TITLE =
  "max-w-[24ch] text-[clamp(1.85rem,3vw,2.75rem)] font-semibold leading-[1.04] tracking-[-0.025em] text-ink";

type Href = "/contact" | "/enquiry";

const SERVICES: Array<{
  key: "b2b" | "maintenance" | "landscaping" | "plants";
  icon: LucideIcon;
  accent: AccentKey;
  href: Href;
}> = [
  { key: "b2b", icon: Briefcase, accent: "forest", href: "/enquiry" },
  { key: "maintenance", icon: Scissors, accent: "wadi", href: "/contact" },
  { key: "landscaping", icon: Shovel, accent: "clay", href: "/contact" },
  { key: "plants", icon: Flower2, accent: "bloom", href: "/enquiry" },
];

const PROJECTS: Array<{
  key: "commercial" | "retreat" | "corporate" | "greenery";
  icon: LucideIcon;
  accent: AccentKey;
}> = [
  { key: "commercial", icon: Building2, accent: "sun" },
  { key: "retreat", icon: Home, accent: "sand" },
  { key: "corporate", icon: Landmark, accent: "forest" },
  { key: "greenery", icon: Store, accent: "wadi" },
];

const FAQ_KEYS = [
  "types",
  "schedule",
  "design",
  "payment",
  "maintenance",
  "quote",
  "areas",
  "eco",
  "bulk",
] as const;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  return pageMetadata({ locale, path: "/services", namespace: "meta.services" });
}

export default async function ServicesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("services");
  const meta = await getTranslations("meta.services");
  const common = await getTranslations("common");

  return (
    <div className="mx-auto max-w-[1680px]">
      <JsonLd
        data={pageSchema({
          locale,
          path: "/services",
          type: "WebPage",
          name: meta("title"),
          description: meta("description"),
        })}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: FAQ_KEYS.map((key) => ({
            "@type": "Question",
            name: t(`faq.${key}.q`),
            acceptedAnswer: { "@type": "Answer", text: t(`faq.${key}.a`) },
          })),
        }}
      />

      <PageHeader
        title={t("title")}
        intro={t("intro")}
        icon={<Sprout aria-hidden="true" strokeWidth={1.6} className="h-5 w-5" />}
        accent="wadi"
        actions={
          <>
            <Button asChild variant="lime" size="lg">
              <Link href="/contact">{t("quoteButton")}</Link>
            </Button>
            <Button asChild variant="onDeep" size="lg">
              <Link href="/enquiry">{common("startEnquiry")}</Link>
            </Button>
          </>
        }
      />

      <section aria-labelledby="services-title" className={SECTION}>
        <p className="mono-label">{t("servicesEyebrow")}</p>
        <h2 id="services-title" className={cn(SECTION_TITLE, "mt-2")}>
          {t("servicesTitle")}
        </h2>
        <ul className="mt-9 grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {SERVICES.map(({ key, icon: Icon, accent, href }) => {
            const tone = ACCENT[accent];
            return (
              <li
                key={key}
                className={cn(
                  "lift flex flex-col overflow-hidden rounded-lg border border-rule border-t-4 bg-paper",
                  tone.top,
                )}
              >
                <div className="flex flex-1 flex-col p-5">
                  <span
                    className={cn(
                      "inline-flex h-11 w-11 items-center justify-center rounded-md",
                      tone.soft,
                      tone.text,
                    )}
                  >
                    <Icon aria-hidden="true" strokeWidth={1.6} className="h-5 w-5" />
                  </span>
                  <h3 className="mt-5 text-[18px] font-medium leading-[1.25] text-ink">
                    {t(`services.${key}.title`)}
                  </h3>
                  <p className="mt-2 text-[14px] leading-[1.65] text-slate">
                    {t(`services.${key}.body`)}
                  </p>
                </div>
                <div className="border-t border-rule/70 px-5 py-3">
                  <Link
                    href={href}
                    className="inline-flex items-center gap-1.5 text-[13px] font-medium text-ink underline decoration-rule decoration-1 underline-offset-4 hover:decoration-forest"
                  >
                    {t("readDetails")}
                    <ArrowRight
                      aria-hidden="true"
                      className="h-3.5 w-3.5"
                      strokeWidth={1.8}
                    />
                    <span className="sr-only">: {t(`services.${key}.title`)}</span>
                  </Link>
                </div>
              </li>
            );
          })}
        </ul>
      </section>

      <section aria-labelledby="projects-title" className={SECTION}>
        <p className="mono-label">{t("projectsEyebrow")}</p>
        <h2 id="projects-title" className={cn(SECTION_TITLE, "mt-2")}>
          {t("projectsTitle")}
        </h2>
        <ul className="mt-9 grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {PROJECTS.map(({ key, icon: Icon, accent }, index) => {
            const tone = ACCENT[accent];
            return (
              <li
                key={key}
                className="lift flex flex-col overflow-hidden rounded-lg border border-rule bg-paper"
              >
                <div
                  className={cn(
                    "flex aspect-[16/9] items-end justify-between border-b border-rule p-4",
                    tone.soft,
                  )}
                >
                  <span className={cn("num text-[11px]", tone.text)}>0{index + 1}</span>
                  <Icon
                    aria-hidden="true"
                    strokeWidth={1.2}
                    className={cn("h-12 w-12", tone.text)}
                  />
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="text-[18px] font-medium leading-[1.25] text-ink">
                    {t(`projects.${key}.title`)}
                  </h3>
                  <p className="mt-2 text-[14px] leading-[1.65] text-slate">
                    {t(`projects.${key}.body`)}
                  </p>
                </div>
                <div className="border-t border-rule/70 px-5 py-3">
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-1.5 text-[13px] font-medium text-ink underline decoration-rule decoration-1 underline-offset-4 hover:decoration-forest"
                  >
                    {t("contactUs")}
                    <ArrowRight
                      aria-hidden="true"
                      className="h-3.5 w-3.5"
                      strokeWidth={1.8}
                    />
                    <span className="sr-only">: {t(`projects.${key}.title`)}</span>
                  </Link>
                </div>
              </li>
            );
          })}
        </ul>
      </section>

      <section aria-labelledby="faq-title" className={SECTION}>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:gap-12">
          <div className="md:col-span-4">
            <p className="mono-label">{t("faqEyebrow")}</p>
            <h2 id="faq-title" className={cn(SECTION_TITLE, "mt-2")}>
              {t("faqTitle")}
            </h2>
            <p className="mt-3 max-w-[40ch] text-[15px] leading-[1.65] text-slate">
              {t("faqIntro")}
            </p>
          </div>
          <div className="md:col-span-8">
            <Accordion type="single" collapsible className="border-t border-rule">
              {FAQ_KEYS.map((key) => (
                <AccordionItem key={key} value={key}>
                  <AccordionTrigger>{t(`faq.${key}.q`)}</AccordionTrigger>
                  <AccordionContent>{t(`faq.${key}.a`)}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </section>

      <section
        aria-labelledby="services-cta"
        className="mx-5 mb-16 rounded-xl bg-wadi-soft md:mx-10 md:mb-24 px-6 py-12 md:px-12 md:py-16"
      >
        <div className="grid grid-cols-1 items-end gap-8 md:grid-cols-12">
          <div className="md:col-span-8">
            <h2
              id="services-cta"
              className="max-w-[24ch] text-[clamp(1.6rem,2.6vw,2.2rem)] font-semibold leading-[1.08] tracking-[-0.01em] text-ink"
            >
              {t("ctaTitle")}
            </h2>
            <p className="mt-3 max-w-xl text-[15px] leading-[1.65] text-ink">
              {t("ctaBody")}
            </p>
          </div>
          <div className="flex flex-wrap gap-3 md:col-span-4 md:justify-self-end">
            <Button asChild>
              <Link href="/contact">{t("contactUs")}</Link>
            </Button>
            <Button asChild variant="secondary">
              <Link href="/enquiry">{common("startEnquiry")}</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
