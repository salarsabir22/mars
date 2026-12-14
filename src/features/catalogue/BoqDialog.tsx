"use client";

import { useMemo, useRef, useState } from "react";
import { FileUp, Search, SkipForward, X } from "lucide-react";
import { useTranslations } from "next-intl";
import { toast } from "sonner";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { BotanicalName } from "@/components/BotanicalName";
import { useCatalogue } from "@/lib/catalogue/client";
import { matchBoq, parseBoq, type BoqMatch } from "@/lib/boq-parser";
import { useEnquiryStore } from "@/store/enquiry";
import type { SpecValues } from "@/lib/enquiry-types";
import { cn, formatNumber } from "@/lib/utils";

type Props = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

type ReviewItem = {
  match: BoqMatch;
  plantId: string | null;
  qty: number;
  skip: boolean;
};

const STATUS_TONE: Record<BoqMatch["status"], string> = {
  matched: "text-success",
  ambiguous: "text-warning",
  unmatched: "text-danger",
};

/** "3 m CT" -> clear trunk; "80 mm" -> trunk diameter; "40 cm" -> height. */
function specsFromHint(hint?: string): SpecValues {
  if (!hint) return {};
  const specs: SpecValues = {};
  const trunk =
    hint.match(/(\d+(?:[.,]\d+)?)\s*m\s*(?:ct|clear\s*trunk)/i) ??
    hint.match(/(?:ct|clear\s*trunk)\s*[:=]?\s*(\d+(?:[.,]\d+)?)/i);
  if (trunk?.[1]) specs.clearTrunk = trunk[1].replace(",", ".");
  const dia = hint.match(/(\d+)\s*mm/i);
  if (dia?.[1]) specs.trunkDia = dia[1];
  const height = hint.match(/(\d+)\s*cm/i);
  if (height?.[1]) specs.heightCm = height[1];
  const overall = hint.match(/(\d+(?:[.,]\d+)?)\s*m\s*(?:ht|height)/i);
  if (overall?.[1] && !specs.clearTrunk)
    specs.overallHeight = overall[1].replace(",", ".");
  return specs;
}

export function BoqDialog({ open, onOpenChange }: Props) {
  const t = useTranslations("boq");
  const common = useTranslations("common");
  const addPlants = useEnquiryStore((state) => state.addPlants);
  const addCustomPlant = useEnquiryStore((state) => state.addCustomPlant);

  const [text, setText] = useState("");
  const [items, setItems] = useState<ReviewItem[] | null>(null);
  const [picking, setPicking] = useState<number | null>(null);
  const [pickerQuery, setPickerQuery] = useState("");
  const fileRef = useRef<HTMLInputElement>(null);
  const catalogue = useCatalogue();
  const { getPlant, searchPlants } = catalogue;

  const results = useMemo(
    () => (pickerQuery.trim() ? searchPlants(pickerQuery).slice(0, 6) : []),
    [pickerQuery, searchPlants],
  );

  const reset = () => {
    setText("");
    setItems(null);
    setPicking(null);
    setPickerQuery("");
  };

  const run = (value: string) => {
    const rows = parseBoq(value);
    if (rows.length === 0) {
      toast(t("empty"));
      return;
    }
    const matches = matchBoq(rows, catalogue);
    setItems(
      matches.map((match) => ({
        match,
        plantId: match.plantId ?? null,
        qty: match.row.quantity > 0 ? match.row.quantity : 1,
        skip: false,
      })),
    );
    setPicking(null);
  };

  const readFile = async (file: File) => {
    try {
      if (/\.xlsx?$/i.test(file.name)) {
        const XLSX = await import("xlsx");
        const buffer = await file.arrayBuffer();
        const workbook = XLSX.read(buffer, { type: "array" });
        const sheet = workbook.Sheets[workbook.SheetNames[0] ?? ""];
        if (!sheet) throw new Error("empty workbook");
        const csv = XLSX.utils.sheet_to_csv(sheet, { FS: "\t" });
        setText(csv);
        run(csv);
      } else {
        const Papa = (await import("papaparse")).default;
        const raw = await file.text();
        const parsed = Papa.parse<string[]>(raw, { skipEmptyLines: true });
        const tsv = parsed.data.map((row) => row.join("\t")).join("\n");
        setText(tsv);
        run(raw.includes("\t") ? raw : tsv);
      }
    } catch {
      toast(t("noFile"));
    }
  };

  const chosen = (item: ReviewItem) =>
    item.plantId ? getPlant(item.plantId) : undefined;

  const addable = (items ?? []).filter((item) => !item.skip && item.plantId);

  const confirm = () => {
    const entries = addable
      .map((item) => {
        const plant = item.plantId ? getPlant(item.plantId) : undefined;
        if (!plant) return null;
        return { plant, qty: item.qty, specs: specsFromHint(item.match.row.sizeHint) };
      })
      .filter((entry): entry is NonNullable<typeof entry> => Boolean(entry));
    if (entries.length === 0) return;
    addPlants(entries);
    toast(t("addLines", { count: formatNumber(entries.length) }));
    onOpenChange(false);
    reset();
  };

  const keepCustom = (item: ReviewItem) => {
    addCustomPlant({
      name: item.match.row.name,
      specType: "other",
      qty: item.qty,
      note: item.match.row.raw,
    });
    setItems((current) =>
      current
        ? current.map((entry) => (entry === item ? { ...entry, skip: true } : entry))
        : current,
    );
    toast(t("keepCustom"));
  };

  return (
    <Dialog
      open={open}
      onOpenChange={(next) => {
        if (!next) reset();
        onOpenChange(next);
      }}
    >
      <DialogContent
        side="center"
        title={t("title")}
        closeLabel={common("close")}
        className="flex max-h-[min(92dvh,48rem)] w-[min(96vw,54rem)] flex-col p-0"
      >
        <div className="shrink-0 border-b border-rule px-4 py-3 pe-14">
          <h2 className="text-[16px] font-semibold text-ink">
            {items ? t("reviewTitle") : t("title")}
          </h2>
          <p className="mt-1 text-[12px] leading-relaxed text-slate">
            {items ? t("reviewIntro") : t("intro")}
          </p>
        </div>

        {items === null ? (
          <>
            <div className="min-h-0 flex-1 overflow-y-auto px-4 py-3">
              <label htmlFor="boq-text" className="mono-label block">
                {t("textareaLabel")}
              </label>
              <Textarea
                id="boq-text"
                value={text}
                onChange={(event) => setText(event.target.value)}
                placeholder={t("placeholder")}
                rows={10}
                className="mt-1 px-2.5 py-2 font-mono text-[12px] leading-5"
              />
              <div className="mt-2 flex flex-wrap items-center gap-2">
                <input
                  ref={fileRef}
                  type="file"
                  accept=".csv,.txt,.tsv,.xlsx,.xls"
                  className="sr-only"
                  onChange={(event) => {
                    const file = event.target.files?.[0];
                    if (file) void readFile(file);
                    event.target.value = "";
                  }}
                />
                <Button
                  variant="secondary"
                  onClick={() => fileRef.current?.click()}
                  className="h-9 px-3 text-[12px]"
                >
                  <FileUp aria-hidden="true" className="h-3.5 w-3.5" strokeWidth={1.6} />
                  {t("chooseFile")}
                </Button>
                <span className="text-[11px] text-slate">{t("dropHint")}</span>
              </div>
            </div>
            <div className="shrink-0 border-t border-rule px-4 py-3">
              <Button onClick={() => run(text)} className="h-10 w-full text-[13px]">
                {t("parse")}
              </Button>
            </div>
          </>
        ) : (
          <>
            <div className="shrink-0 border-b border-rule px-4 py-2">
              <p className="mono-label">
                {t("lineCount", { count: formatNumber(items.length) })} ·{" "}
                {t("matchedCount", { count: formatNumber(addable.length) })}
              </p>
            </div>
            <ul className="min-h-0 flex-1 overflow-y-auto">
              {items.map((item, index) => {
                const plant = chosen(item);
                return (
                  <li
                    key={`${item.match.row.lineNumber}-${index}`}
                    className={cn(
                      "border-b border-rule px-4 py-2",
                      item.skip && "opacity-50",
                    )}
                  >
                    <div className="flex items-start gap-2">
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-[12px] text-ink" dir="ltr">
                          {item.match.row.raw}
                        </p>
                        <p className="mt-0.5 flex flex-wrap gap-x-2 font-mono text-[10px] uppercase tracking-[0.06em]">
                          <span className={STATUS_TONE[item.match.status]}>
                            {t(item.match.status)}
                          </span>
                          <span className="text-slate">
                            {t(`confidence.${item.match.confidence}`)}
                          </span>
                          {item.match.row.sizeHint ? (
                            <span className="text-slate">{item.match.row.sizeHint}</span>
                          ) : null}
                        </p>
                      </div>
                      <label className="shrink-0">
                        <span className="sr-only">{common("quantity")}</span>
                        <Input
                          type="number"
                          min={1}
                          max={9999}
                          value={item.qty}
                          onChange={(event) => {
                            const qty = Number.parseInt(event.target.value, 10);
                            setItems((current) =>
                              current
                                ? current.map((entry, i) =>
                                    i === index
                                      ? { ...entry, qty: Number.isFinite(qty) ? qty : 1 }
                                      : entry,
                                  )
                                : current,
                            );
                          }}
                          className="num h-8 w-16 px-2 text-end text-[12px]"
                        />
                      </label>
                    </div>

                    <div className="mt-1 flex items-center gap-2">
                      <span className="min-w-0 flex-1 truncate text-[12px]">
                        {plant ? (
                          <BotanicalName name={plant.botanical} variant={plant.variant} />
                        ) : (
                          <span className="text-slate">{t("unmatched")}</span>
                        )}
                      </span>
                      <Button
                        variant="link"
                        onClick={() => {
                          setPicking(picking === index ? null : index);
                          setPickerQuery(item.match.row.name);
                        }}
                        className="h-auto min-h-0 p-0 text-[11px] decoration-1 underline-offset-2"
                      >
                        {t("change")}
                      </Button>
                      {item.match.status === "unmatched" ? (
                        <Button
                          variant="link"
                          onClick={() => keepCustom(item)}
                          className="h-auto min-h-0 p-0 text-[11px] text-slate decoration-1 underline-offset-2 hover:text-ink"
                        >
                          {t("keepCustom")}
                        </Button>
                      ) : (
                        <Button
                          variant="link"
                          onClick={() =>
                            setItems((current) =>
                              current
                                ? current.map((entry, i) =>
                                    i === index ? { ...entry, skip: !entry.skip } : entry,
                                  )
                                : current,
                            )
                          }
                          className="h-auto min-h-0 gap-1 p-0 text-[11px] text-slate decoration-1 underline-offset-2 hover:text-ink"
                        >
                          <SkipForward
                            aria-hidden="true"
                            className="h-3 w-3"
                            strokeWidth={1.6}
                          />
                          {t("skip")}
                        </Button>
                      )}
                    </div>

                    {picking === index ? (
                      <div className="mt-2 border border-rule bg-chalk p-2">
                        <div className="relative">
                          <Search
                            aria-hidden="true"
                            className="pointer-events-none absolute start-2 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate"
                            strokeWidth={1.6}
                          />
                          <Input
                            autoFocus
                            value={pickerQuery}
                            onChange={(event) => setPickerQuery(event.target.value)}
                            aria-label={t("searchPlant")}
                            className="h-8 ps-7 pe-2 text-[12px]"
                          />
                        </div>
                        <ul className="mt-1 max-h-40 overflow-y-auto">
                          {results.map((plant) => (
                            <li key={plant.id}>
                              <Button
                                variant="quiet"
                                onClick={() => {
                                  setItems((current) =>
                                    current
                                      ? current.map((entry, i) =>
                                          i === index
                                            ? { ...entry, plantId: plant.id, skip: false }
                                            : entry,
                                        )
                                      : current,
                                  );
                                  setPicking(null);
                                }}
                                className="h-auto min-h-0 w-full justify-between rounded-none px-2 py-1.5 text-[12px] font-normal"
                              >
                                <BotanicalName
                                  name={plant.botanical}
                                  variant={plant.variant}
                                />
                              </Button>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ) : null}
                  </li>
                );
              })}
            </ul>
            <div className="shrink-0 border-t border-rule px-4 py-3">
              <div className="flex items-center gap-2">
                <Button
                  variant="secondary"
                  onClick={() => setItems(null)}
                  className="h-10 gap-1.5 border-rule px-3 text-[12px]"
                >
                  <X aria-hidden="true" className="h-3.5 w-3.5" strokeWidth={1.6} />
                  {common("back")}
                </Button>
                <Button
                  onClick={confirm}
                  disabled={addable.length === 0}
                  className="h-10 flex-1 text-[13px]"
                >
                  {t("addLines", { count: formatNumber(addable.length) })}
                </Button>
              </div>
            </div>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
