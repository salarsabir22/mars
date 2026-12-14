import { timingSafeEqual } from "node:crypto";
import { revalidateTag } from "next/cache";
import { NextResponse } from "next/server";
import { CATALOGUE_TAG } from "@/lib/catalogue/server";

function keyMatches(given: string | null): boolean {
  const expected = process.env.DASHBOARD_API_KEY?.trim();
  if (!expected || !given) return false;
  const a = Buffer.from(given);
  const b = Buffer.from(expected);
  return a.length === b.length && timingSafeEqual(a, b);
}

/**
 * Called by the dashboard's Publish button. Expires the cached catalogue so
 * the next visit to any page renders with the newly published plants.
 */
export async function POST(request: Request) {
  if (!keyMatches(request.headers.get("x-api-key"))) {
    return NextResponse.json({ error: "Unauthorised" }, { status: 401 });
  }

  revalidateTag(CATALOGUE_TAG, { expire: 0 });
  return NextResponse.json({ revalidated: true, at: new Date().toISOString() });
}
