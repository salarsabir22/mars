import { ImageResponse } from "next/og";
import { site } from "@/config/site";
import { getCatalogue } from "@/lib/catalogue/server";
import { formatNumber } from "@/lib/utils";

export const alt = "MARS Evergreen Garden · Grown in Dubai, supplied to the trade";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/**
 * One share card for the whole set. It repeats the home page, not the old
 * drawing sheet: no sheet code, no revision, no scale bar. Brand name is set in
 * Latin script so the card renders identically for both locales.
 */
export default async function OpengraphImage() {
  const catalogue = await getCatalogue();
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        background: "#F5F4EF",
        color: "#0F1511",
        padding: "64px",
        borderTop: "12px solid #17402A",
      }}
    >
      <div style={{ display: "flex", flexDirection: "column" }}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontFamily: "monospace",
            fontSize: 18,
            letterSpacing: 2,
            textTransform: "uppercase",
            color: "#5B655E",
            borderBottom: "1px solid #D5D4CB",
            paddingBottom: 18,
          }}
        >
          <span>{site.name}</span>
          <span>Warsan 3, Dubai</span>
        </div>

        <div
          style={{
            display: "flex",
            fontSize: 78,
            fontWeight: 700,
            lineHeight: 1.02,
            letterSpacing: -2,
            marginTop: 48,
            maxWidth: 900,
          }}
        >
          Grown in Dubai. Supplied to the trade.
        </div>

        <div
          style={{
            display: "flex",
            fontSize: 28,
            lineHeight: 1.4,
            color: "#5B655E",
            marginTop: 26,
            maxWidth: 820,
          }}
        >
          Palms, trees, shrubs, ground covers and UAE native species for landscaping
          contractors, developers and architects.
        </div>
      </div>

      <div
        style={{
          display: "flex",
          alignItems: "flex-end",
          justifyContent: "space-between",
          borderTop: "1px solid #D5D4CB",
          paddingTop: 22,
        }}
      >
        <div style={{ display: "flex", flexDirection: "column" }}>
          <span style={{ fontSize: 26, fontWeight: 600 }}>The plant catalogue</span>
          <span
            style={{
              fontFamily: "monospace",
              fontSize: 18,
              letterSpacing: 2,
              textTransform: "uppercase",
              color: "#5B655E",
              marginTop: 6,
            }}
          >
            {formatNumber(catalogue.plantCount)} plant lines · quotations per
            specification
          </span>
        </div>

        <span
          style={{
            fontFamily: "monospace",
            fontSize: 18,
            letterSpacing: 2,
            textTransform: "uppercase",
            color: "#5B655E",
          }}
        >
          {site.domain}
        </span>
      </div>
    </div>,
    size,
  );
}
