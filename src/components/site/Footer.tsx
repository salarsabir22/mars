"use client";

import { Globe2, Mail, MapPin, MessageCircle, Phone, TreePalm } from "lucide-react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { site } from "@/config/site";

export function Footer() {
  const t = useTranslations("footer");
  const nav = useTranslations("nav");

  return (
    <footer data-print="hide" className="band-deep mt-8">
      <div className="mx-auto max-w-[1680px]">
        <div className="grid grid-cols-1 gap-y-10 border-b border-deep-rule px-5 py-14 sm:grid-cols-3 sm:gap-x-10 md:px-10 md:py-16">
          <div>
            <span className="flex h-11 w-11 items-center justify-center rounded-md bg-lime text-on-lime">
              <TreePalm aria-hidden="true" strokeWidth={1.6} className="h-5 w-5" />
            </span>
            <p className="mt-5 text-[20px] font-semibold tracking-[-0.01em] text-on-deep">
              {site.name}
            </p>
            <p className="mt-1 text-[14px] text-on-deep-muted">{t("grown")}</p>
          </div>
          <div>
            <p className="flex items-center gap-1.5 text-[13px] text-on-deep-muted">
              <MapPin aria-hidden="true" strokeWidth={1.6} className="h-3.5 w-3.5" />
              {t("location")}
            </p>
            <p className="mt-1 text-[14px] leading-[1.5] text-on-deep">
              {site.address.line}
            </p>
          </div>
          <div>
            <p className="flex items-center gap-1.5 text-[13px] text-on-deep-muted">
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
                className="flex items-center gap-2 text-on-deep underline-offset-4 hover:underline hover:decoration-lime"
              >
                <Phone
                  aria-hidden="true"
                  strokeWidth={1.6}
                  className="h-3.5 w-3.5 text-on-deep-muted"
                />
                {site.phoneDisplay}
              </a>
              <a
                href={`mailto:${site.email}`}
                className="flex items-center gap-2 text-on-deep underline-offset-4 hover:underline hover:decoration-lime"
              >
                <Mail
                  aria-hidden="true"
                  strokeWidth={1.6}
                  className="h-3.5 w-3.5 text-on-deep-muted"
                />
                {site.email}
              </a>
              <a
                href={`https://wa.me/${site.whatsapp}`}
                className="flex items-center gap-2 text-on-deep underline-offset-4 hover:underline hover:decoration-lime"
              >
                <MessageCircle
                  aria-hidden="true"
                  strokeWidth={1.6}
                  className="h-3.5 w-3.5 text-on-deep-muted"
                />
                WhatsApp
              </a>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-4 border-b border-deep-rule px-5 py-6 md:flex-row md:items-center md:justify-between md:px-10">
          <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-2">
            <Link
              href="/catalogue"
              className="text-[13px] text-on-deep-muted hover:text-on-deep"
            >
              {nav("catalogue")}
            </Link>
            <Link
              href="/uae-native"
              className="text-[13px] text-on-deep-muted hover:text-on-deep"
            >
              {nav("native")}
            </Link>
            <Link
              href="/feature-plants"
              className="text-[13px] text-on-deep-muted hover:text-on-deep"
            >
              {nav("featured")}
            </Link>
            <Link
              href="/projects"
              className="text-[13px] text-on-deep-muted hover:text-on-deep"
            >
              {nav("projects")}
            </Link>
            <Link
              href="/services"
              className="text-[13px] text-on-deep-muted hover:text-on-deep"
            >
              {nav("services")}
            </Link>
            <Link
              href="/trade"
              className="text-[13px] text-on-deep-muted hover:text-on-deep"
            >
              {nav("trade")}
            </Link>
            <Link
              href="/about"
              className="text-[13px] text-on-deep-muted hover:text-on-deep"
            >
              {nav("about")}
            </Link>
            <Link
              href="/contact"
              className="text-[13px] text-on-deep-muted hover:text-on-deep"
            >
              {nav("contact")}
            </Link>
          </nav>
          <p className="max-w-[42ch] text-[12px] leading-[1.6] text-on-deep-muted">
            {t("note")}
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-5 md:px-10">
          <p className="text-[12px] text-on-deep-muted">
            © {new Date().getFullYear()} {t("copyright")}
          </p>
          <p className="flex items-center gap-1.5 text-[12px] text-on-deep-muted">
            <Globe2 aria-hidden="true" strokeWidth={1.6} className="h-3.5 w-3.5" />
            {site.domain}
          </p>
        </div>
      </div>
    </footer>
  );
}
