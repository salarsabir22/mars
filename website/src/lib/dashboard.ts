/**
 * Server-side link to the MARS dashboard (Laravel). Only route handlers import
 * this file: the API key never reaches the browser.
 *
 * When DASHBOARD_URL or DASHBOARD_API_KEY is unset, nothing is sent and the
 * site works exactly as before (WhatsApp / email hand-off only).
 */

export function dashboardConfigured(): boolean {
  return Boolean(
    process.env.DASHBOARD_URL?.trim() && process.env.DASHBOARD_API_KEY?.trim(),
  );
}

export async function forwardToDashboard(
  path: "/api/enquiries" | "/api/messages",
  body: unknown,
): Promise<{ ok: boolean; status: number }> {
  const url = process.env.DASHBOARD_URL?.trim();
  const key = process.env.DASHBOARD_API_KEY?.trim();
  if (!url || !key) return { ok: true, status: 204 };

  try {
    const response = await fetch(new URL(path, url), {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        "X-Api-Key": key,
      },
      body: JSON.stringify(body),
      cache: "no-store",
      signal: AbortSignal.timeout(8_000),
    });
    if (!response.ok) {
      console.error(`Dashboard ${path} answered ${response.status}`);
    }
    return { ok: response.ok, status: response.status };
  } catch (error) {
    console.error(`Dashboard ${path} unreachable`, error);
    return { ok: false, status: 502 };
  }
}

/** First address in x-forwarded-for, if it looks like an IP. */
export function clientIp(headers: Headers): string | undefined {
  const forwarded = headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  const ip = forwarded || headers.get("x-real-ip")?.trim();
  if (!ip) return undefined;
  return /^[0-9a-f.:]+$/i.test(ip) && ip.length <= 45 ? ip : undefined;
}

const hits = new Map<string, number[]>();

/** Small per-instance limiter; the dashboard throttles as well. */
export function rateLimited(key: string, limit = 20, windowMs = 60_000): boolean {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((time) => now - time < windowMs);
  recent.push(now);
  hits.set(key, recent);
  if (hits.size > 5_000) {
    for (const [entry, times] of hits) {
      if (times.every((time) => now - time >= windowMs)) hits.delete(entry);
    }
  }
  return recent.length > limit;
}
