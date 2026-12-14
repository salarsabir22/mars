import { NextResponse } from "next/server";
import { z } from "zod";
import {
  clientIp,
  dashboardConfigured,
  forwardToDashboard,
  rateLimited,
} from "@/lib/dashboard";

const messageSchema = z.object({
  id: z.uuid(),
  name: z.string().trim().min(2).max(160),
  company: z.string().max(160).optional(),
  phone: z.string().max(40).optional(),
  message: z.string().trim().min(5).max(5000),
  channel: z.enum(["whatsapp", "email"]),
});

/** Records a contact-form message in the dashboard as it is handed off. */
export async function POST(request: Request) {
  if (!dashboardConfigured()) return new NextResponse(null, { status: 204 });

  const ip = clientIp(request.headers);
  if (rateLimited(`message:${ip ?? "unknown"}`, 10)) {
    return NextResponse.json({ error: "Too many requests" }, { status: 429 });
  }

  const parsed = messageSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid message" }, { status: 422 });
  }

  const result = await forwardToDashboard("/api/messages", {
    ...parsed.data,
    meta: { ip, userAgent: request.headers.get("user-agent")?.slice(0, 500) },
  });

  return result.ok
    ? new NextResponse(null, { status: 204 })
    : NextResponse.json({ error: "Not recorded" }, { status: 502 });
}
