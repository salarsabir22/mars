import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { POST as postEnquiry } from "@/app/api/enquiries/route";
import { POST as postMessage } from "@/app/api/messages/route";

const ID = "2f1c7a0e-5b2d-4c3e-9f4a-1a2b3c4d5e6f";

function request(path: string, body: unknown, ip = "203.0.113.7") {
  return new Request(`http://localhost${path}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-forwarded-for": `${ip}, 10.0.0.1`,
      "user-agent": "vitest",
    },
    body: JSON.stringify(body),
  });
}

const enquiry = {
  id: ID,
  channel: "whatsapp",
  details: {
    company: "Green Co",
    contact: "Aisha",
    phone: "+971 50 123 4567",
    email: "",
    project: "",
    requiredBy: "",
    site: "",
    orderStage: "",
    notes: "",
  },
  lines: [
    {
      plantId: "palms-phoenix-dactylifera-1",
      name: "Phoenix dactylifera",
      botanical: "Phoenix dactylifera",
      specType: "palm",
      qty: 4,
      specs: { clearTrunk: "3" },
    },
  ],
};

describe("website → dashboard routes", () => {
  const fetchMock = vi.fn();

  beforeEach(() => {
    fetchMock.mockReset();
    fetchMock.mockResolvedValue(new Response("{}", { status: 201 }));
    vi.stubGlobal("fetch", fetchMock);
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    vi.unstubAllEnvs();
  });

  it("does nothing when the dashboard is not configured", async () => {
    vi.stubEnv("DASHBOARD_URL", "");
    vi.stubEnv("DASHBOARD_API_KEY", "");

    const response = await postEnquiry(request("/api/enquiries", enquiry));

    expect(response.status).toBe(204);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("forwards an enquiry with the key, client IP and a null order stage", async () => {
    vi.stubEnv("DASHBOARD_URL", "https://dash.example.test");
    vi.stubEnv("DASHBOARD_API_KEY", "secret-key");

    const response = await postEnquiry(
      request("/api/enquiries", enquiry, "198.51.100.1"),
    );

    expect(response.status).toBe(204);
    const [url, init] = fetchMock.mock.calls[0] as [URL, RequestInit];
    expect(String(url)).toBe("https://dash.example.test/api/enquiries");
    expect((init.headers as Record<string, string>)["X-Api-Key"]).toBe("secret-key");
    const body = JSON.parse(String(init.body));
    expect(body.details.orderStage).toBeNull();
    expect(body.meta).toEqual({ ip: "198.51.100.1", userAgent: "vitest" });
    expect(body.lines[0].qty).toBe(4);
  });

  it("refuses a malformed enquiry without calling the dashboard", async () => {
    vi.stubEnv("DASHBOARD_URL", "https://dash.example.test");
    vi.stubEnv("DASHBOARD_API_KEY", "secret-key");

    const response = await postEnquiry(
      request("/api/enquiries", { ...enquiry, lines: [] }, "198.51.100.2"),
    );

    expect(response.status).toBe(422);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("reports a dashboard failure as 502", async () => {
    vi.stubEnv("DASHBOARD_URL", "https://dash.example.test");
    vi.stubEnv("DASHBOARD_API_KEY", "secret-key");
    fetchMock.mockResolvedValue(new Response("{}", { status: 500 }));
    vi.spyOn(console, "error").mockImplementation(() => undefined);

    const response = await postEnquiry(
      request("/api/enquiries", enquiry, "198.51.100.3"),
    );

    expect(response.status).toBe(502);
  });

  it("rate-limits contact messages per address", async () => {
    vi.stubEnv("DASHBOARD_URL", "https://dash.example.test");
    vi.stubEnv("DASHBOARD_API_KEY", "secret-key");
    const message = {
      id: ID,
      name: "Omar",
      company: "",
      phone: "",
      message: "Do you deliver to Al Ain?",
      channel: "email",
    };

    const statuses: number[] = [];
    for (let i = 0; i < 11; i += 1) {
      statuses.push(
        (await postMessage(request("/api/messages", message, "192.0.2.9"))).status,
      );
    }

    expect(statuses.slice(0, 10).every((status) => status === 204)).toBe(true);
    expect(statuses[10]).toBe(429);
    expect(fetchMock).toHaveBeenCalledTimes(10);
  });
});
