"use client";

import { useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { ArrowUpRight, ClipboardList, ClipboardPaste, MessageCircle } from "lucide-react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Button } from "@/components/ui/button";
import { site, whatsappLink } from "@/config/site";
import { BoqDialog } from "@/features/catalogue/BoqDialog";
import { EnquiryPanel } from "./EnquiryPanel";
import { EnquiryPrintSheet } from "./EnquiryPrintSheet";
import { PlantSuggest } from "./PlantSuggest";

/**
 * The enquiry on its own page: the three steps, with a plant search that
 * suggests catalogue lines as you type. The list itself lives in the device
 * store, so it is the same list the catalogue's Add buttons write to.
 */
export function EnquiryView() {
  const t = useTranslations("enquiry");
  const page = useTranslations("enquiry.page");
  const common = useTranslations("common");
  const contact = useTranslations("contact");
  const searchRef = useRef<HTMLInputElement>(null);
  const searchParams = useSearchParams();
  /* Links elsewhere on the site ask for the paste dialog with ?paste=1. */
  const [boqOpen, setBoqOpen] = useState(() => searchParams.get("paste") === "1");

  const focusSearch = () => {
    searchRef.current?.focus();
    searchRef.current?.scrollIntoView({ block: "center", behavior: "smooth" });
  };

  return (
    <div className="mx-auto max-w-[1680px]">
      <div className="print:hidden">
        <header className="band-deep px-4 pb-8 pt-8 md:px-8 md:pb-12 md:pt-12">
          <h1 className="rise flex items-center gap-3 text-[clamp(2.2rem,4.4vw,3.6rem)] font-semibold leading-none tracking-[-0.03em] text-on-deep">
            <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-lime text-on-lime">
              <ClipboardList aria-hidden="true" strokeWidth={1.6} className="h-5 w-5" />
            </span>
            {t("title")}
          </h1>
          <p className="rise mt-4 max-w-[62ch] text-[14px] leading-[1.6] text-on-deep-muted [--rise-delay:60ms] md:text-[16px]">
            {page("intro")}
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12">
          <section
            aria-label={t("title")}
            className="min-w-0 border-b border-rule lg:col-span-8 lg:border-b-0 lg:border-e"
          >
            <EnquiryPanel
              onPasteList={() => setBoqOpen(true)}
              onFocusSearch={focusSearch}
              search={<PlantSuggest inputRef={searchRef} />}
              className="min-h-[60vh]"
            />
          </section>

          <aside className="lg:col-span-4">
            <div className="space-y-8 px-5 py-8 md:px-8 lg:sticky lg:top-16">
              <div>
                <h2 className="text-[15px] font-semibold text-ink">
                  {page("pasteTitle")}
                </h2>
                <p className="mt-1 text-[13px] leading-[1.6] text-slate">
                  {page("pasteBody")}
                </p>
                <Button
                  variant="secondary"
                  onClick={() => setBoqOpen(true)}
                  className="mt-3 h-10 text-[13px]"
                >
                  <ClipboardPaste
                    aria-hidden="true"
                    className="h-4 w-4"
                    strokeWidth={1.6}
                  />
                  {t("emptyPaste")}
                </Button>
              </div>

              <div className="border-t border-rule pt-6">
                <h2 className="text-[15px] font-semibold text-ink">
                  {page("browseTitle")}
                </h2>
                <p className="mt-1 text-[13px] leading-[1.6] text-slate">
                  {page("browseBody")}
                </p>
                <Link
                  href="/catalogue"
                  className="mt-3 inline-flex items-center gap-1 text-[13px] text-ink underline decoration-rule decoration-1 underline-offset-4 hover:decoration-forest"
                >
                  {common("catalogue")}
                  <ArrowUpRight
                    aria-hidden="true"
                    className="h-3.5 w-3.5"
                    strokeWidth={1.6}
                  />
                </Link>
              </div>

              <div className="border-t border-rule pt-6">
                <h2 className="text-[15px] font-semibold text-ink">
                  {page("helpTitle")}
                </h2>
                <p className="mt-1 text-[13px] leading-[1.6] text-slate">
                  {page("helpBody")}
                </p>
                <a
                  href={whatsappLink(contact("whatsappMessage"))}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="mt-3 inline-flex items-center gap-1.5 text-[13px] text-ink underline decoration-rule decoration-1 underline-offset-4 hover:decoration-forest"
                >
                  <MessageCircle
                    aria-hidden="true"
                    className="h-3.5 w-3.5"
                    strokeWidth={1.6}
                  />
                  {common("whatsapp")} · {site.phoneDisplay}
                </a>
                <p className="mt-4 text-[11px] text-slate">{common("noPriceNote")}</p>
              </div>
            </div>
          </aside>
        </div>
      </div>

      <EnquiryPrintSheet />
      <BoqDialog open={boqOpen} onOpenChange={setBoqOpen} />
    </div>
  );
}
