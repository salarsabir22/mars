import type { EnquiryDetails, EnquiryLine } from "@/lib/enquiry-types";

export type EnquiryChannel = "whatsapp" | "email" | "copy" | "csv" | "print";

/**
 * Fire-and-forget: the hand-off to WhatsApp or email never waits on this, and
 * `keepalive` lets the request finish while the page navigates away.
 */
function post(path: string, body: unknown) {
  try {
    void fetch(path, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
      keepalive: true,
    }).catch(() => undefined);
  } catch {
    // Recording is best effort; the buyer's message still goes out.
  }
}

export function recordEnquiry(input: {
  id: string;
  channel: EnquiryChannel;
  lines: EnquiryLine[];
  details: EnquiryDetails;
}) {
  if (input.lines.length === 0) return;
  post("/api/enquiries", {
    id: input.id,
    channel: input.channel,
    details: input.details,
    lines: input.lines.map(({ id: _id, ...line }) => line),
  });
}

export function recordMessage(input: {
  id: string;
  channel: "whatsapp" | "email";
  name: string;
  company: string;
  phone: string;
  message: string;
}) {
  post("/api/messages", input);
}

export function newId(): string {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }
  // RFC 4122 v4 fallback for older browsers.
  return "10000000-1000-4000-8000-100000000000".replace(/[018]/g, (c) =>
    (Number(c) ^ ((Math.random() * 16) >> (Number(c) / 4))).toString(16),
  );
}
