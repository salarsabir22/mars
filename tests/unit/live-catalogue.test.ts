import { afterEach, describe, expect, it, vi } from "vitest";
import { createCatalogue } from "@/lib/catalogue/catalogue";
import { transformCatalogue } from "@/lib/catalogue/transform";
import { seedRaw } from "../support/catalogue";

const raw = seedRaw();
const clone = seedRaw;

vi.mock("next/cache", () => ({ revalidateTag: vi.fn() }));

describe("live catalogue parsing", () => {
  it("parses the dashboard's catalogue completely", () => {
    const { data, unparsed } = transformCatalogue(raw);
    expect(data.plants).toHaveLength(593);
    expect(data.categories).toHaveLength(13);
    expect(unparsed).toEqual([]);
  });

  it("takes a plant added in the dashboard, with its own species page", () => {
    const edited = clone();
    const palms = edited.categories.find((category) => category.name === "Palms");
    palms?.items.push("Zombia antillarum");
    edited.commonNames["zombia antillarum"] = "Zombie palm";

    const catalogue = createCatalogue(transformCatalogue(edited).data);

    expect(catalogue.plantCount).toBe(594);
    const species = catalogue.speciesBySlug.get("zombia-antillarum");
    expect(species?.commonName).toBe("Zombie palm");
    expect(catalogue.categoryBySlug.get("palms")?.count).toBe(palms?.items.length ?? 0);
    expect(catalogue.searchPlants("zombie palm")[0]?.botanical).toBe("Zombia antillarum");
  });

  it("drops a plant hidden in the dashboard", () => {
    const edited = clone();
    const trees = edited.categories.find((category) => category.name === "Trees");
    const removed = trees?.items.shift();

    const catalogue = createCatalogue(transformCatalogue(edited).data);

    expect(catalogue.plantCount).toBe(592);
    expect(
      catalogue.plants.some(
        (plant) => plant.name === removed && plant.category === "trees",
      ),
    ).toBe(false);
  });

  it("refuses a catalogue with an unknown or missing category", () => {
    const renamed = clone();
    const first = renamed.categories[0];
    if (first) first.name = "Cacti";
    expect(() => transformCatalogue(renamed)).toThrow(/No metadata/);

    const short = clone();
    short.categories.pop();
    expect(() => transformCatalogue(short)).toThrow(/13 categories/);
  });
});

describe("getCatalogue", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
    vi.unstubAllEnvs();
    vi.resetModules();
  });

  it("refuses to run without the dashboard: there is no built-in catalogue", async () => {
    vi.stubEnv("DASHBOARD_URL", "");
    vi.stubEnv("DASHBOARD_API_KEY", "");
    const fetchMock = vi.fn();
    vi.stubGlobal("fetch", fetchMock);

    const { getCatalogue } = await import("@/lib/catalogue/server");

    await expect(getCatalogue()).rejects.toThrow(/DASHBOARD_URL and DASHBOARD_API_KEY/);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("reads the published catalogue from the dashboard, tagged for revalidation", async () => {
    vi.stubEnv("DASHBOARD_URL", "https://dash.example.test");
    vi.stubEnv("DASHBOARD_API_KEY", "secret-key");
    const edited = clone();
    edited.categories
      .find((category) => category.name === "Herbs")
      ?.items.push("Ocimum tenuiflorum");
    const fetchMock = vi.fn().mockResolvedValue(new Response(JSON.stringify(edited)));
    vi.stubGlobal("fetch", fetchMock);

    const { getCatalogue } = await import("@/lib/catalogue/server");
    const catalogue = await getCatalogue();

    expect(catalogue.plantCount).toBe(594);
    const [url, init] = fetchMock.mock.calls[0] as [
      URL,
      RequestInit & { next?: { tags?: string[] } },
    ];
    expect(String(url)).toBe("https://dash.example.test/api/catalogue");
    expect((init.headers as Record<string, string>)["X-Api-Key"]).toBe("secret-key");
    expect(init.next?.tags).toEqual(["catalogue"]);
  });

  it("fails when the dashboard is down and nothing has loaded yet", async () => {
    vi.stubEnv("DASHBOARD_URL", "https://dash.example.test");
    vi.stubEnv("DASHBOARD_API_KEY", "secret-key");
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new Error("connect ECONNREFUSED")));

    const { getCatalogue } = await import("@/lib/catalogue/server");

    await expect(getCatalogue()).rejects.toThrow(/unavailable: connect ECONNREFUSED/);
  });

  it("keeps serving the last catalogue it loaded when the dashboard goes down", async () => {
    vi.stubEnv("DASHBOARD_URL", "https://dash.example.test");
    vi.stubEnv("DASHBOARD_API_KEY", "secret-key");
    vi.spyOn(console, "error").mockImplementation(() => undefined);
    const fetchMock = vi
      .fn()
      .mockResolvedValueOnce(new Response(JSON.stringify(raw)))
      .mockResolvedValueOnce(new Response("down for maintenance", { status: 503 }));
    vi.stubGlobal("fetch", fetchMock);

    const { getCatalogue } = await import("@/lib/catalogue/server");
    const first = await getCatalogue();
    const second = await getCatalogue();

    expect(fetchMock).toHaveBeenCalledTimes(2);
    expect(first.plantCount).toBe(593);
    expect(second.data).toBe(first.data);
    expect(console.error).toHaveBeenCalledWith(
      "Dashboard catalogue unavailable, serving the last copy:",
      "dashboard answered 503",
    );
  });
});

describe("POST /api/revalidate", () => {
  afterEach(() => vi.unstubAllEnvs());

  const call = (key?: string) =>
    new Request("http://localhost/api/revalidate", {
      method: "POST",
      headers: key ? { "X-Api-Key": key } : {},
    });

  it("expires the catalogue for the dashboard's key only", async () => {
    vi.stubEnv("DASHBOARD_API_KEY", "secret-key");
    const { POST } = await import("@/app/api/revalidate/route");
    const { revalidateTag } = await import("next/cache");

    expect((await POST(call())).status).toBe(401);
    expect((await POST(call("wrong-key!"))).status).toBe(401);
    expect(revalidateTag).not.toHaveBeenCalled();

    expect((await POST(call("secret-key"))).status).toBe(200);
    expect(revalidateTag).toHaveBeenCalledWith("catalogue", { expire: 0 });
  });

  it("is closed when no key is configured", async () => {
    vi.stubEnv("DASHBOARD_API_KEY", "");
    const { POST } = await import("@/app/api/revalidate/route");
    expect((await POST(call(""))).status).toBe(401);
  });
});
