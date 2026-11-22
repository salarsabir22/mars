import {
  Clock,
  Globe2,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  type LucideIcon,
} from "lucide-react";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { pageMetadata, pageSchema } from "@/lib/metadata";
import { site, whatsappLink } from "@/config/site";
import { PageHeader } from "@/components/site/PageHeader";
import { ACCENT, type AccentKey } from "@/components/site/category-visuals";
import { JsonLd } from "@/components/site/JsonLd";
import { Button } from "@/components/ui/button";
import { ContactForm } from "@/features/contact/ContactForm";
import { cn } from "@/lib/utils";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  return pageMetadata({ locale, path: "/contact", namespace: "meta.contact" });
}

export default async function ContactPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("contact");
  const meta = await getTranslations("meta.contact");
  const common = await getTranslations("common");

  const details: {
    label: string;
    value: string;
    href?: string;
    icon: LucideIcon;
    accent: AccentKey;
  }[] = [
    {
      label: t("address"),
      value: site.address.line,
      icon: MapPin,
      accent: "sand",
    },
    {
      label: t("hours"),
      value: site.hours ?? t("placeholder"),
      icon: Clock,
      accent: "sun",
    },
    {
      label: t("phone"),
      value: site.phoneDisplay,
      href: `tel:${site.phoneE164}`,
      icon: Phone,
      accent: "forest",
    },
    {
      label: t("email"),
      value: site.email,
      href: `mailto:${site.email}`,
      icon: Mail,
      accent: "clay",
    },
    {
      label: t("website"),
      value: site.domain,
      href: site.url,
      icon: Globe2,
      accent: "wadi",
    },
  ];

  return (
    <div className="mx-auto max-w-[1680px] border-x border-rule">
      <JsonLd
        data={pageSchema({
          locale,
          path: "/contact",
          type: "ContactPage",
          name: meta("title"),
          description: meta("description"),
        })}
      />

      <PageHeader
        title={t("title")}
        intro={t("intro")}
        icon={<MessageCircle aria-hidden="true" strokeWidth={1.6} className="h-5 w-5" />}
        accent="bloom"
        actions={
          <>
            <Button asChild>
              <a
                href={whatsappLink(t("whatsappMessage"))}
                target="_blank"
                rel="noreferrer noopener"
              >
                {common("whatsapp")}
              </a>
            </Button>
            <Button asChild variant="secondary">
              <a href={`mailto:${site.email}`}>{common("email")}</a>
            </Button>
          </>
        }
      />

      <div className="grid grid-cols-1 md:grid-cols-12">
        <section
          aria-labelledby="contact-details"
          className="border-b border-rule md:col-span-4 md:border-b-0 md:border-e md:pe-8"
        >
          <div className="px-5 py-10 md:ps-10 md:pe-0">
            <div>
              <h2 id="contact-details" className="sr-only">
                {t("address")}
              </h2>
              <dl className="space-y-5">
                {details.map((item) => {
                  const Icon = item.icon;
                  const tone = ACCENT[item.accent];
                  return (
                    <div key={item.label} className="flex gap-2.5">
                      <Icon
                        aria-hidden="true"
                        strokeWidth={1.6}
                        className={cn("mt-0.5 h-4 w-4 shrink-0", tone.text)}
                      />
                      <div className="min-w-0">
                        <dt className="text-[13px] text-slate">{item.label}</dt>
                        <dd className="mt-1 text-[15px] leading-[1.5] text-ink">
                          {item.href ? (
                            <a
                              href={item.href}
                              className="underline decoration-rule decoration-1 underline-offset-4 hover:decoration-signal-text"
                              {...(item.href.startsWith("http")
                                ? { target: "_blank", rel: "noreferrer noopener" }
                                : {})}
                            >
                              {item.value}
                            </a>
                          ) : (
                            item.value
                          )}
                        </dd>
                      </div>
                    </div>
                  );
                })}
              </dl>
            </div>
            <p className="mt-10 max-w-[34ch] text-[13px] leading-[1.6] text-slate">
              {t("visitNote")}
            </p>
          </div>
        </section>

        <section
          aria-labelledby="contact-form"
          className="border-b border-rule px-5 py-10 md:col-span-8 md:px-10 md:py-12"
        >
          <h2
            id="contact-form"
            className="text-[clamp(1.4rem,2.1vw,1.75rem)] font-semibold tracking-[-0.01em] text-ink"
          >
            {t("formTitle")}
          </h2>
          <p className="mt-2 max-w-[50ch] text-[14px] leading-[1.65] text-slate">
            {t("formIntro")}
          </p>
          <div className="mt-8">
            <ContactForm />
          </div>
        </section>
      </div>

      <section className="border-y border-rule border-t-2 border-t-bloom bg-bloom-soft">
        <div className="flex flex-col gap-5 px-5 py-10 md:flex-row md:items-center md:justify-between md:px-10 md:py-12">
          <div>
            <h2 className="flex items-center gap-2 text-[clamp(1.3rem,2vw,1.65rem)] font-semibold tracking-[-0.01em] text-ink">
              <MessageCircle
                aria-hidden="true"
                strokeWidth={1.6}
                className="h-5 w-5 shrink-0 text-bloom"
              />
              {t("enquiryTitle")}
            </h2>
            <p className="mt-2 max-w-[52ch] text-[15px] leading-[1.6] text-ink">
              {t("enquiryBody")}
            </p>
          </div>
          <Button asChild className="shrink-0">
            <Link href="/catalogue">{t("enquiryButton")}</Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
