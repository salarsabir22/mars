import {
  BadgeCheck,
  ClipboardList,
  ClipboardPaste,
  FileText,
  Flower2,
  Handshake,
  PackageCheck,
  Sprout,
  Tag,
  TreeDeciduous,
  TreePalm,
  Truck,
  type LucideIcon,
} from "lucide-react";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { pageMetadata, pageSchema } from "@/lib/metadata";
import { whatsappLink } from "@/config/site";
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

const PROCESS_KEYS = ["one", "two", "three", "four", "five"] as const;

const SPEC_KEYS = ["palm", "tree", "shrub", "groundcover"] as const;

const FAQ_KEYS = [
  "lead",
  "minimum",
  "visit",
  "deliveryQ",
  "substitutions",
  "nativeQ",
  "topiary",
  "certifications",
] as const;

const PROCESS_VISUAL: Record<
  (typeof PROCESS_KEYS)[number],
  { icon: LucideIcon; accent: AccentKey }
> = {
  one: { icon: ClipboardList, accent: "clay" },
  two: { icon: PackageCheck, accent: "wadi" },
  three: { icon: FileText, accent: "sun" },
  four: { icon: Tag, accent: "bloom" },
  five: { icon: Truck, accent: "forest" },
};

const SPEC_VISUAL: Record<
  (typeof SPEC_KEYS)[number],
  { icon: LucideIcon; accent: AccentKey }
> = {
  palm: { icon: TreePalm, accent: "sun" },
  tree: { icon: TreeDeciduous, accent: "forest" },
  shrub: { icon: Flower2, accent: "bloom" },
  groundcover: { icon: Sprout, accent: "wadi" },
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  return pageMetadata({ locale, path: "/trade", namespace: "meta.trade" });
}

export default async function TradePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("trade");
  const meta = await getTranslations("meta.trade");
  const types = await getTranslations("catalogue.customTypes");
  const common = await getTranslations("common");
  const contactMessage = (await getTranslations("contact"))("whatsappMessage");

  return (
    <div className="mx-auto max-w-[1680px]">
      <JsonLd
        data={pageSchema({
          locale,
          path: "/trade",
          type: "WebPage",
          name: meta("title"),
          description: meta("description"),
        })}
      />

      <PageHeader
        title={t("title")}
        intro={t("intro")}
        icon={<Handshake aria-hidden="true" strokeWidth={1.6} className="h-5 w-5" />}
        actions={
          <>
            <Button asChild variant="lime" size="lg">
              <Link href="/enquiry?paste=1">
                <ClipboardPaste
                  aria-hidden="true"
                  strokeWidth={1.6}
                  className="h-3.5 w-3.5"
                />
                {t("boqLink")}
              </Link>
            </Button>
            <Button asChild variant="onDeep" size="lg">
              <a
                href={whatsappLink(contactMessage)}
                target="_blank"
                rel="noreferrer noopener"
              >
                {common("whatsapp")}
              </a>
            </Button>
          </>
        }
      />

      <section aria-labelledby="process-title" className={SECTION}>
        <h2 id="process-title" className={SECTION_TITLE}>
          {t("processTitle")}
        </h2>
        <ol className="mt-9 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-5">
          {PROCESS_KEYS.map((key, index) => {
            const { icon: Icon, accent } = PROCESS_VISUAL[key];
            const tone = ACCENT[accent];
            return (
              <li key={key} className={cn("border-t-2 pt-4", tone.top)}>
                <p className={cn("num text-[11px]", tone.text)}>0{index + 1}</p>
                <p className="mt-1.5 flex items-center gap-2 text-[16px] font-medium text-ink">
                  <Icon
                    aria-hidden="true"
                    strokeWidth={1.6}
                    className={cn("h-4 w-4 shrink-0", tone.text)}
                  />
                  {t(`process.${key}`)}
                </p>
                <p className="mt-1.5 text-[13px] leading-[1.6] text-slate">
                  {t(`process.${key}Note`)}
                </p>
              </li>
            );
          })}
        </ol>
      </section>

      <section aria-label={t("availabilityTitle")} className={SECTION}>
        <div className="grid grid-cols-1 gap-x-10 gap-y-8 md:grid-cols-2">
          {[
            {
              title: t("availabilityTitle"),
              body: t("availabilityBody"),
              icon: PackageCheck,
              accent: "wadi" as const,
            },
            {
              title: t("inspectionTitle"),
              body: t("inspectionBody"),
              icon: BadgeCheck,
              accent: "clay" as const,
            },
          ].map((block) => {
            const Icon = block.icon;
            const tone = ACCENT[block.accent];
            return (
              <div key={block.title} className={cn("border-t-2 pt-4", tone.top)}>
                <h3 className="flex items-center gap-2 text-[16px] font-medium text-ink">
                  <Icon
                    aria-hidden="true"
                    strokeWidth={1.6}
                    className={cn("h-4 w-4 shrink-0", tone.text)}
                  />
                  {block.title}
                </h3>
                <p className="mt-2 text-[14px] leading-[1.65] text-slate">{block.body}</p>
              </div>
            );
          })}
        </div>
      </section>

      <section aria-labelledby="spec-title" className={SECTION}>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:gap-12">
          <div className="md:col-span-5">
            <h2 id="spec-title" className={SECTION_TITLE}>
              {t("specTitle")}
            </h2>
            <p className="mt-3 max-w-[46ch] text-[15px] leading-[1.65] text-slate">
              {t("specIntro")}
            </p>
            <p className="mt-4 max-w-[46ch] text-[13px] leading-[1.6] text-slate">
              {common("noPriceNote")}
            </p>
          </div>
          <dl className="md:col-span-7">
            {SPEC_KEYS.map((key) => {
              const { icon: Icon, accent } = SPEC_VISUAL[key];
              const tone = ACCENT[accent];
              return (
                <div
                  key={key}
                  className="grid gap-1 border-b border-rule py-3 sm:grid-cols-[9rem_1fr] sm:gap-6"
                >
                  <dt className="flex items-center gap-2 text-[13px] font-medium text-ink">
                    <Icon
                      aria-hidden="true"
                      strokeWidth={1.6}
                      className={cn("h-3.5 w-3.5 shrink-0", tone.text)}
                    />
                    {types(key)}
                  </dt>
                  <dd className="max-w-2xl text-[14px] leading-[1.65] text-slate">
                    {t(`spec.${key}`)}
                  </dd>
                </div>
              );
            })}
          </dl>
        </div>
      </section>

      <section aria-labelledby="faq-title" className={SECTION}>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:gap-12">
          <div className="md:col-span-4">
            <h2 id="faq-title" className={SECTION_TITLE}>
              {t("faqTitle")}
            </h2>
          </div>
          <div className="md:col-span-8">
            <Accordion type="single" collapsible className="border-t border-rule">
              {FAQ_KEYS.map((key) => {
                const answerKey = `${key.replace(/Q$/, "")}Answer`;
                return (
                  <AccordionItem key={key} value={key}>
                    <AccordionTrigger>{t(`faq.${key}`)}</AccordionTrigger>
                    <AccordionContent>{t(`faq.${answerKey}`)}</AccordionContent>
                  </AccordionItem>
                );
              })}
            </Accordion>
          </div>
        </div>
      </section>

      <section
        aria-labelledby="boq-title"
        className="mx-5 mb-16 rounded-xl bg-sun-soft md:mx-10 md:mb-24 px-6 py-12 md:px-12 md:py-16"
      >
        <div className="grid grid-cols-1 items-end gap-8 md:grid-cols-12">
          <div className="md:col-span-8">
            <p className="mono-label-accent mb-3 flex items-center gap-1.5 text-sun">
              <ClipboardList
                aria-hidden="true"
                strokeWidth={1.6}
                className="h-3.5 w-3.5"
              />
              {t("process.one")}
            </p>
            <h2
              id="boq-title"
              className="max-w-[24ch] text-[clamp(1.6rem,2.6vw,2.2rem)] font-semibold leading-[1.08] tracking-[-0.01em]"
            >
              {t("boqTitle")}
            </h2>
            <p className="mt-3 max-w-xl text-[15px] leading-[1.65] text-ink">
              {t("boqBody")}
            </p>
          </div>
          <div className="md:col-span-4 md:justify-self-end">
            <Button asChild>
              <Link href="/enquiry?paste=1">
                <ClipboardPaste
                  aria-hidden="true"
                  strokeWidth={1.6}
                  className="h-3.5 w-3.5"
                />
                {t("boqLink")}
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
