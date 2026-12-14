"use client";

import { ChevronDown, ChevronUp, Plus, Trash2 } from "lucide-react";
import { useId } from "react";
import { useTranslations } from "next-intl";
import { BotanicalName } from "@/components/BotanicalName";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { isLineComplete } from "@/lib/enquiry-types";
import { specFieldsFor, missingSpecs } from "@/lib/specs";
import { useEnquiryStore } from "@/store/enquiry";
import { cn } from "@/lib/utils";

type Props = {
  /** The panel keeps the undo offer, because the list unmounts when it empties. */
  onRemoved: (name: string) => void;
};

export function EnquiryLines({ onRemoved }: Props) {
  const t = useTranslations("enquiry");
  // Two instances exist below xl (column and sheet); the ids must not collide.
  const uid = useId();
  const common = useTranslations("common");
  const lines = useEnquiryStore((state) => state.lines);
  const setQty = useEnquiryStore((state) => state.setQty);
  const setSpec = useEnquiryStore((state) => state.setSpec);
  const setNote = useEnquiryStore((state) => state.setNote);
  const removeLine = useEnquiryStore((state) => state.removeLine);
  const addSize = useEnquiryStore((state) => state.addSize);
  const moveLine = useEnquiryStore((state) => state.moveLine);

  const remove = (id: string, name: string) => {
    removeLine(id);
    onRemoved(name);
  };

  return (
    <ul>
      {lines.map((line, index) => {
        const fields = specFieldsFor(line.specType);
        const missing = missingSpecs(line.specType, line.specs);
        const complete = isLineComplete(line);

        return (
          <li key={line.id} className="border-b border-rule px-4 py-3">
            <div className="flex items-start gap-2">
              <span className="num mt-0.5 w-6 shrink-0 text-[10px] text-slate">
                {String(index + 1).padStart(2, "0")}
              </span>
              <div className="min-w-0 flex-1">
                <p className="flex flex-wrap items-baseline gap-x-2 text-[13px] leading-snug">
                  <BotanicalName name={line.botanical} className="font-medium" />
                  {line.custom ? (
                    <span className="text-[10px] text-warning">{t("custom")}</span>
                  ) : null}
                </p>
                {line.commonName ? (
                  <p className="mt-0.5 truncate text-[12px] text-slate">
                    {line.commonName}
                  </p>
                ) : null}
              </div>
              <div className="flex shrink-0 items-center">
                <Button
                  variant="quiet"
                  size="icon"
                  onClick={() => moveLine(line.id, -1)}
                  disabled={index === 0}
                  aria-label={t("moveUp")}
                  className="h-7 w-7 text-slate hover:text-ink"
                >
                  <ChevronUp aria-hidden="true" className="h-3.5 w-3.5" strokeWidth={2} />
                </Button>
                <Button
                  variant="quiet"
                  size="icon"
                  onClick={() => moveLine(line.id, 1)}
                  disabled={index === lines.length - 1}
                  aria-label={t("moveDown")}
                  className="h-7 w-7 text-slate hover:text-ink"
                >
                  <ChevronDown
                    aria-hidden="true"
                    className="h-3.5 w-3.5"
                    strokeWidth={2}
                  />
                </Button>
                <Button
                  variant="quiet"
                  size="icon"
                  onClick={() => remove(line.id, line.botanical)}
                  aria-label={t("remove", { name: line.botanical })}
                  className="h-7 w-7 text-slate hover:bg-danger-bg hover:text-danger"
                >
                  <Trash2 aria-hidden="true" className="h-3.5 w-3.5" strokeWidth={1.6} />
                </Button>
              </div>
            </div>

            <div className="mt-2 flex items-center gap-2 ps-8">
              <Label mono htmlFor={`${uid}qty-${line.id}`}>
                {t("qty")}
              </Label>
              <Input
                id={`${uid}qty-${line.id}`}
                type="number"
                inputMode="numeric"
                min={1}
                max={9999}
                value={line.qty}
                onChange={(event) => {
                  const next = Number.parseInt(event.target.value, 10);
                  setQty(line.id, Number.isFinite(next) ? next : 1);
                }}
                aria-label={t("qtyLabel", { name: line.botanical })}
                className="num h-8 w-16 px-2 text-end text-[13px]"
              />
              <span className="text-[11px] text-slate">{common("plants")}</span>
            </div>

            {fields.length > 0 ? (
              <div className="mt-2 grid grid-cols-2 gap-2 ps-8">
                {fields.map((field) => (
                  <div key={field.key}>
                    <Label mono htmlFor={`${uid}${field.key}-${line.id}`}>
                      {t(`specs.${field.label}`)} ({field.unit})
                      {field.required ? " *" : ""}
                    </Label>
                    <Input
                      id={`${uid}${field.key}-${line.id}`}
                      type="text"
                      inputMode={field.inputMode}
                      value={line.specs[field.key] ?? ""}
                      onChange={(event) =>
                        setSpec(
                          line.id,
                          field.key,
                          event.target.value.replace(/[^\d.,]/g, ""),
                        )
                      }
                      placeholder={field.placeholder}
                      aria-required={field.required}
                      aria-invalid={
                        field.required && !(line.specs[field.key] ?? "").trim()
                      }
                      className={cn(
                        "num mt-0.5 h-8 px-2 text-[13px]",
                        field.required &&
                          !(line.specs[field.key] ?? "").trim() &&
                          "border-warning",
                      )}
                    />
                  </div>
                ))}
              </div>
            ) : null}

            <div className="mt-2 ps-8">
              <label htmlFor={`${uid}note-${line.id}`} className="sr-only">
                {t("notes")}
              </label>
              <Input
                id={`${uid}note-${line.id}`}
                type="text"
                value={line.note ?? ""}
                onChange={(event) => setNote(line.id, event.target.value)}
                placeholder={t("notesPlaceholder")}
                className="h-8 border-transparent bg-transparent px-1 text-[12px] hover:border-rule focus:border-rule focus:bg-paper"
              />
            </div>

            <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 ps-8">
              <Button
                variant="link"
                onClick={() => addSize(line.id)}
                className="h-auto min-h-0 gap-1 p-0 text-[11px] decoration-1 underline-offset-2"
              >
                <Plus aria-hidden="true" className="h-3 w-3" strokeWidth={2} />
                {t("addAnotherSize")}
              </Button>
              {complete ? (
                <span className="text-[11px] text-success">{t("complete")}</span>
              ) : (
                <span className="text-[11px] text-warning">
                  {t("needs", {
                    fields: missing.map((field) => t(`specs.${field.label}`)).join(", "),
                  })}
                </span>
              )}
            </div>
          </li>
        );
      })}
    </ul>
  );
}
