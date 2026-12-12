"use client";

import { Globe2, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { site } from "@/config/site";

export function Footer() {
  const t = useTranslations("footer");
  const nav = useTranslations("nav");

  return (
    <footer data-print="hide" className="mt-16 border-t-2 border-t-forest bg-chalk">
      <div className="mx-auto max-w-[1680px]">
        <div className="flex h-1" aria-hidden="true">
          <span className="flex-1 bg-forest" />
          <span className="flex-1 bg-sun" />
          <span className="flex-1 bg-clay" />
          <span className="flex-1 bg-wadi" />
          <span className="flex-1 bg-bloom" />
        </div>
        <div className="grid grid-cols-1 gap-y-8 border-b border-rule px-5 py-10 sm:grid-cols-3 sm:gap-x-10 md:px-10">
          <div>
            <p className="text-[15px] font-medium text-ink">{site.name}</p>
            <p className="mt-1 text-[13px] text-slate">{t("grown")}</p>
          </div>
          <div>
            <p className="flex items-center gap-1.5 text-[13px] text-slate">
              <MapPin aria-hidden="true" strokeWidth={1.6} className="h-3.5 w-3.5" />
              {t("location")}
            </p>
            <p className="mt-1 text-[14px] leading-[1.5] text-ink">{site.address.line}</p>
          </div>
          <div>
            <p className="flex items-center gap-1.5 text-[13px] text-slate">
              <MessageCircle
                aria-hidden="true"
                strokeWidth={1.6}
                className="h-3.5 w-3.5"
              />
              {t("contact")}
            </p>
            <div className="mt-1 flex flex-col gap-0.5 text-[14px] leading-[1.5]">
              <a
                href={`tel:${site.phoneE164}`}
                className="flex items-center gap-2 text-ink hover:underline"
              >
                <Phone
                  aria-hidden="true"
                  strokeWidth={1.6}
                  className="h-3.5 w-3.5 text-slate"
                />
                {site.phoneDisplay}
              </a>
              <a
                href={`mailto:${site.email}`}
                className="flex items-center gap-2 text-ink hover:underline"
              >
                <Mail
                  aria-hidden="true"
                  strokeWidth={1.6}
                  className="h-3.5 w-3.5 text-slate"
                />
                {site.email}
              </a>
              <a
                href={`https://wa.me/${site.whatsapp}`}
                className="flex items-center gap-2 text-ink hover:underline"
              >
                <MessageCircle
                  aria-hidden="true"
                  strokeWidth={1.6}
                  className="h-3.5 w-3.5 text-slate"
                />
                WhatsApp
              </a>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-4 border-b border-rule px-5 py-5 md:flex-row md:items-center md:justify-between md:px-10">
          <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-2">
            <Link href="/catalogue" className="text-[13px] text-slate hover:text-ink">
              {nav("catalogue")}
            </Link>
            <Link href="/uae-native" className="text-[13px] text-slate hover:text-ink">
              {nav("native")}
            </Link>
            <Link
              href="/feature-plants"
              className="text-[13px] text-slate hover:text-ink"
            >
              {nav("featured")}
            </Link>
            <Link href="/projects" className="text-[13px] text-slate hover:text-ink">
              {nav("projects")}
            </Link>
            <Link href="/services" className="text-[13px] text-slate hover:text-ink">
              {nav("services")}
            </Link>
            <Link href="/trade" className="text-[13px] text-slate hover:text-ink">
              {nav("trade")}
            </Link>
            <Link href="/about" className="text-[13px] text-slate hover:text-ink">
              {nav("about")}
            </Link>
            <Link href="/contact" className="text-[13px] text-slate hover:text-ink">
              {nav("contact")}
            </Link>
          </nav>
          <p className="max-w-[42ch] text-[12px] leading-[1.6] text-slate">{t("note")}</p>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-5 md:px-10">
          <p className="text-[12px] text-slate">
            © {new Date().getFullYear()} {t("copyright")}
          </p>
          <p className="flex items-center gap-1.5 text-[12px] text-slate">
            <Globe2 aria-hidden="true" strokeWidth={1.6} className="h-3.5 w-3.5" />
            {site.domain}
          </p>
        </div>
      </div>
    </footer>
  );
}
