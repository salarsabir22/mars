"use client";

import { useMemo, useState } from "react";
import { Copy, Download, Mail, MessageCircle, Printer } from "lucide-react";
import { useTranslations } from "next-intl";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { mailtoLink, whatsappLink } from "@/config/site";
import {
  enquiryCsv,
  enquirySubject,
  formatEnquiryMessage,
  totalPlants,
} from "@/lib/enquiry-message";
import { incompleteLines } from "@/lib/enquiry-types";
import { recordEnquiry, type EnquiryChannel } from "@/lib/record";
import { useEnquiryStore } from "@/store/enquiry";

export function EnquiryReview() {
  const t = useTranslations("enquiry");
  const common = useTranslations("common");
  const lines = useEnquiryStore((state) => state.lines);
  const details = useEnquiryStore((state) => state.details);
  const enquiryId = useEnquiryStore((state) => state.enquiryId);
  const clear = useEnquiryStore((state) => state.clear);
  const setStep = useEnquiryStore((state) => state.setStep);
  const [confirming, setConfirming] = useState(false);

  const message = useMemo(
    () => formatEnquiryMessage({ lines, details }),
    [lines, details],
  );
  const subject = useMemo(() => enquirySubject(details), [details]);
  const whatsapp = useMemo(() => whatsappLink(message), [message]);
  const email = useMemo(() => mailtoLink(subject, message), [subject, message]);
  const incomplete = incompleteLines(lines);

  const rows: Array<[string, string]> = [
    [t("review.project"), details.project.trim() || t("review.notStated")],
    [t("review.contact"), details.contact.trim() || t("review.notStated")],
    [t("review.phone"), details.phone.trim() || t("review.notStated")],
    [t("review.email"), details.email.trim() || t("review.notStated")],
    [t("review.site"), details.site.trim() || t("review.notStated")],
    [t("review.requiredBy"), details.requiredBy.trim() || t("review.notStated")],
    [
      t("review.orderStage"),
      details.orderStage === "in-hand"
        ? t("details.inHand")
        : details.orderStage === "pricing"
          ? t("details.pricing")
          : t("review.notStated"),
    ],
  ];

  const record = (channel: EnquiryChannel) =>
    recordEnquiry({ id: enquiryId, channel, lines, details });

  const copy = async () => {
    record("copy");
    try {
      await navigator.clipboard.writeText(message);
      toast(t("review.copiedToast"));
    } catch {
      toast(t("review.copyFailed"));
    }
  };

  const download = () => {
    record("csv");
    const csv = enquiryCsv(lines, details);
    const blob = new Blob([`\ufeff${csv}`], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = `mars-enquiry-${new Date().toISOString().slice(0, 10)}.csv`;
    anchor.click();
    URL.revokeObjectURL(url);
  };

  const button = "h-10 px-3 text-[12px]";

  return (
    <div className="px-4 py-4">
      <p className="text-[12px] leading-relaxed text-slate">{t("review.intro")}</p>

      <dl className="mt-3 divide-y divide-rule border-y border-rule">
        {rows.map(([label, value]) => (
          <div key={label} className="flex items-baseline justify-between gap-3 py-1.5">
            <dt className="mono-label">{label}</dt>
            <dd className="min-w-0 truncate text-end text-[12px] text-ink" dir="auto">
              {value}
            </dd>
          </div>
        ))}
        <div className="flex items-baseline justify-between gap-3 py-1.5">
          <dt className="mono-label">{t("title")}</dt>
          <dd className="text-end text-[12px] text-ink">
            {t("totals", {
              lines: lines.length,
              plants: totalPlants(lines),
            })}
          </dd>
        </div>
      </dl>

      {incomplete.length > 0 ? (
        <p className="mt-3 border border-warning bg-warning-bg px-2.5 py-2 text-[11px] leading-relaxed text-warning">
          {t("review.incompletePrompt")}
        </p>
      ) : null}

      <h3 className="mono-label mt-4">{t("review.message")}</h3>
      <pre
        dir="ltr"
        className="mt-1 whitespace-pre-wrap break-words border border-rule bg-chalk p-3 font-mono text-[11px] leading-5 text-ink"
      >
        {message}
      </pre>

      <div className="mt-3 grid grid-cols-1 gap-2">
        <Button asChild className={button}>
          <a
            href={whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => record("whatsapp")}
          >
            <MessageCircle aria-hidden="true" className="h-4 w-4" strokeWidth={1.6} />
            {t("review.sendWhatsapp")}
          </a>
        </Button>
        <Button asChild variant="secondary" className={button}>
          <a href={email} onClick={() => record("email")}>
            <Mail aria-hidden="true" className="h-4 w-4" strokeWidth={1.6} />
            {t("review.sendEmail")}
          </a>
        </Button>
        <div className="grid grid-cols-3 gap-2">
          <Button variant="secondary" onClick={copy} className={`${button} border-rule`}>
            <Copy aria-hidden="true" className="h-3.5 w-3.5" strokeWidth={1.6} />
            {common("copy")}
          </Button>
          <Button
            variant="secondary"
            onClick={download}
            className={`${button} border-rule`}
          >
            <Download aria-hidden="true" className="h-3.5 w-3.5" strokeWidth={1.6} />
            {common("download")}
          </Button>
          <Button
            variant="secondary"
            onClick={() => {
              record("print");
              window.print();
            }}
            className={`${button} border-rule`}
          >
            <Printer aria-hidden="true" className="h-3.5 w-3.5" strokeWidth={1.6} />
            {common("print")}
          </Button>
        </div>
      </div>

      <p className="mt-3 text-[11px] leading-relaxed text-slate">
        {t("review.honest")} {t("review.notSubmitted")}
      </p>

      <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-rule pt-3">
        <Button
          variant="link"
          onClick={() => setStep(1)}
          className="h-auto min-h-0 p-0 text-[12px] decoration-1 underline-offset-2"
        >
          {t("review.toPlants")}
        </Button>
        <Button
          variant="link"
          onClick={() => setStep(2)}
          className="h-auto min-h-0 p-0 text-[12px] decoration-1 underline-offset-2"
        >
          {t("review.toDetails")}
        </Button>
        <div className="ms-auto">
          {confirming ? (
            <span className="inline-flex items-center gap-2">
              <Button
                variant="link"
                onClick={() => {
                  clear();
                  setStep(1);
                  setConfirming(false);
                  toast(common("clearAll"));
                }}
                className="h-auto min-h-0 p-0 text-[12px] text-danger"
              >
                {t("review.startNew")}
              </Button>
              <Button
                variant="link"
                onClick={() => setConfirming(false)}
                className="h-auto min-h-0 p-0 text-[12px] text-slate hover:text-ink"
              >
                {common("cancel")}
              </Button>
            </span>
          ) : (
            <Button
              variant="link"
              onClick={() => setConfirming(true)}
              className="h-auto min-h-0 p-0 text-[12px] text-slate hover:text-ink"
            >
              {t("review.startNew")}
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
