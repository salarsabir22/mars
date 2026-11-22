import { site } from "@/config/site";
import type { EnquiryDetails, EnquiryLine, SpecValues } from "@/lib/enquiry-types";
import { compactNumber } from "@/lib/utils";

/**
 * The message is always English: it is read by the nursery office and pasted
 * into WhatsApp, where mixed-direction text is hard to read.
 */

export function formatSpecs(specs: SpecValues): string {
  const parts: string[] = [];
  if (specs.clearTrunk?.trim()) {
    parts.push(`Clear trunk ${compactNumber(specs.clearTrunk)} m`);
  }
  if (specs.trunkDia?.trim()) {
    parts.push(`Trunk dia. ${compactNumber(specs.trunkDia)} mm`);
  }
  if (specs.overallHeight?.trim()) {
    parts.push(`Overall height ${compactNumber(specs.overallHeight)} m`);
  }
  if (specs.heightCm?.trim()) {
    parts.push(`Height ${compactNumber(specs.heightCm)} cm`);
  }
  return parts.join(" | ");
}

export function formatLine(line: EnquiryLine, index: number): string {
  const specs = formatSpecs(line.specs);
  const head = `${index + 1}. ${line.name}: Qty ${line.qty}${specs ? ` | ${specs}` : ""}`;
  return line.note?.trim() ? `${head}\n   Note: ${line.note.trim()}` : head;
}

function detail(value: string, fallback = "Not stated"): string {
  return value.trim() ? value.trim() : fallback;
}

export function formatEnquiryMessage(input: {
  lines: EnquiryLine[];
  details: EnquiryDetails;
}): string {
  const { lines, details } = input;
  const orderStage =
    details.orderStage === "in-hand"
      ? "Order confirmed / in hand"
      : details.orderStage === "pricing"
        ? "Pricing / tender stage"
        : "Not stated";

  const header = [
    `PLANT ENQUIRY: ${site.shortName} Garden`,
    `Project: ${detail(details.project)}`,
    `Company: ${detail(details.company)}   Contact: ${detail(details.contact, "-")}   Phone: ${detail(details.phone, "-")}   Email: ${detail(details.email)}`,
    `Order in hand: ${orderStage}`,
    `Delivery location: ${detail(details.site)}   Required by: ${detail(details.requiredBy)}`,
    "",
  ];

  const body = lines.map((line, index) => formatLine(line, index));
  const footer = [
    "",
    `Notes: ${detail(details.notes, "None")}`,
    "Sent from marsgarden.ae enquiry list",
  ];

  return [...header, ...body, ...footer].join("\n");
}

export function enquirySubject(details: EnquiryDetails): string {
  const project = details.project.trim() || "Plant enquiry";
  const company = details.company.trim();
  return company
    ? `Plant enquiry - ${project} - ${company}`
    : `Plant enquiry - ${project}`;
}

function csvCell(value: string | number | undefined): string {
  const text = value === undefined ? "" : String(value);
  return /[",\n]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text;
}

export function enquiryCsv(lines: EnquiryLine[], details: EnquiryDetails): string {
  const header = [
    "Line",
    "Plant",
    "Botanical name",
    "Quantity",
    "Clear trunk (m)",
    "Trunk diameter (mm)",
    "Overall height (m)",
    "Height (cm)",
    "Notes",
  ];
  const rows = lines.map((line, index) => [
    index + 1,
    line.name,
    line.botanical,
    line.qty,
    line.specs.clearTrunk ?? "",
    line.specs.trunkDia ?? "",
    line.specs.overallHeight ?? "",
    line.specs.heightCm ?? "",
    line.note ?? "",
  ]);
  const meta = [
    ["Project", details.project],
    ["Company", details.company],
    ["Contact", details.contact],
    ["Phone", details.phone],
    ["Email", details.email],
    ["Delivery location", details.site],
    ["Required by", details.requiredBy],
    ["Order in hand", details.orderStage],
    ["Notes", details.notes],
  ];
  return [
    ...meta.map((row) => row.map(csvCell).join(",")),
    "",
    header.map(csvCell).join(","),
    ...rows.map((row) => row.map(csvCell).join(",")),
  ].join("\n");
}

export function totalPlants(lines: EnquiryLine[]): number {
  return lines.reduce((total, line) => total + line.qty, 0);
}
