import { NextResponse } from "next/server";
import { z } from "zod";
import {
  clientIp,
  dashboardConfigured,
  forwardToDashboard,
  rateLimited,
} from "@/lib/dashboard";

const text = (max: number) => z.string().max(max).optional();

const enquirySchema = z.object({
  id: z.uuid(),
  channel: z.enum(["whatsapp", "email", "copy", "csv", "print"]),
  details: z.object({
    company: text(160),
    contact: text(160),
    phone: text(40),
    email: text(160),
    project: text(200),
    requiredBy: text(40),
    site: text(200),
    orderStage: z.enum(["in-hand", "pricing", ""]).optional(),
    notes: text(4000),
  }),
  lines: z
    .array(
      z.object({
        plantId: text(160),
        name: z.string().min(1).max(255),
        botanical: z.string().min(1).max(255),
        commonName: text(255),
        code: text(32),
        category: text(64),
        specType: z.enum(["palm", "tree", "shrub", "groundcover", "other"]).optional(),
        qty: z.number().int().min(1).max(99999),
        specs: z
          .object({
            clearTrunk: text(32),
            trunkDia: text(32),
            overallHeight: text(32),
            heightCm: text(32),
          })
          .optional(),
        note: text(500),
        custom: z.boolean().optional(),
      }),
    )
    .min(1)
    .max(500),
});

/**
 * Records an enquiry in the dashboard when the buyer sends, copies, downloads
 * or prints it. Repeat sends carry the same id and update one record.
 */
export async function POST(request: Request) {
  if (!dashboardConfigured()) return new NextResponse(null, { status: 204 });

  const ip = clientIp(request.headers);
  if (rateLimited(`enquiry:${ip ?? "unknown"}`)) {
    return NextResponse.json({ error: "Too many requests" }, { status: 429 });
  }

  const parsed = enquirySchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid enquiry" }, { status: 422 });
  }

  const { details, ...rest } = parsed.data;
  const result = await forwardToDashboard("/api/enquiries", {
    ...rest,
    details: { ...details, orderStage: details.orderStage || null },
    meta: { ip, userAgent: request.headers.get("user-agent")?.slice(0, 500) },
  });

  return result.ok
    ? new NextResponse(null, { status: 204 })
    : NextResponse.json({ error: "Not recorded" }, { status: 502 });
}
