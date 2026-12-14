"use client";

import { site } from "@/config/site";
import { formatSpecs, totalPlants } from "@/lib/enquiry-message";
import { useEnquiryStore } from "@/store/enquiry";

/**
 * Print-only sheet. The enquiry panel is the screen view; this is what a
 * contractor gets when they choose "Print / Save as PDF".
 */
export function EnquiryPrintSheet() {
  const lines = useEnquiryStore((state) => state.lines);
  const details = useEnquiryStore((state) => state.details);

  if (lines.length === 0) return null;

  const meta: Array<[string, string]> = [
    ["Project", details.project],
    ["Company", details.company],
    ["Contact", details.contact],
    ["Phone", details.phone],
    ["Email", details.email],
    ["Delivery", details.site],
    ["Required by", details.requiredBy],
    [
      "Order in hand",
      details.orderStage === "in-hand"
        ? "Confirmed / in hand"
        : details.orderStage === "pricing"
          ? "Pricing / tender"
          : "Not stated",
    ],
  ];

  return (
    <div className="hidden print:block" data-print="sheet">
      <header className="mb-4 border-b border-ink pb-2">
        <p className="font-mono text-[10px] uppercase tracking-[0.12em]">
          {site.shortName} · Plant enquiry
        </p>
        <h1 className="mt-1 text-[18px] font-semibold">Plant enquiry</h1>
      </header>

      <dl className="mb-4 grid grid-cols-2 gap-x-6 gap-y-1 text-[11px]">
        {meta
          .filter(([, value]) => value.trim())
          .map(([label, value]) => (
            <div key={label} className="flex gap-2">
              <dt className="w-24 shrink-0 text-slate">{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
      </dl>

      <table className="w-full border-collapse text-[11px]">
        <thead>
          <tr className="border-y border-ink text-start">
            <th className="w-6 py-1 text-start font-medium">#</th>
            <th className="py-1 text-start font-medium">Plant</th>
            <th className="w-10 py-1 text-end font-medium">Qty</th>
            <th className="py-1 text-start font-medium">Specification</th>
            <th className="py-1 text-start font-medium">Notes</th>
          </tr>
        </thead>
        <tbody>
          {lines.map((line, index) => (
            <tr key={line.id} className="border-b border-rule">
              <td className="py-1 align-top font-mono">{index + 1}</td>
              <td className="py-1 align-top">
                <span className="italic">{line.botanical}</span>
                {line.commonName ? ` (${line.commonName})` : ""}
              </td>
              <td className="py-1 text-end align-top font-mono">{line.qty}</td>
              <td className="py-1 align-top">{formatSpecs(line.specs)}</td>
              <td className="py-1 align-top">{line.note ?? ""}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <p className="mt-3 text-[11px]">
        {lines.length} lines · {totalPlants(lines)} plants. No prices are shown; a
        quotation follows the schedule.
      </p>
      <p className="mt-1 font-mono text-[9px] text-slate">
        {site.name} · {site.address.line} · {site.phoneDisplay} · {site.email}
      </p>
    </div>
  );
}
