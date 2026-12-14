import { expect, test } from "@playwright/test";

const PAGES = [
  { path: "/", heading: /Grown in Dubai/i },
  { path: "/catalogue", heading: /Plant catalogue/i },
  { path: "/uae-native", heading: /UAE native flora/i },
  { path: "/services", heading: /The Best Services For You/i },
  { path: "/enquiry", heading: /Your enquiry/i },
  { path: "/trade", heading: /Trade supply/i },
  { path: "/feature-plants", heading: /Feature plants/i },
  { path: "/about", heading: /grower/i },
  { path: "/projects", heading: /^Projects$/i },
  { path: "/contact", heading: /Contact the nursery/i },
];

for (const page of PAGES) {
  test(`${page.path} renders with one h1 and no horizontal scroll`, async ({
    page: browserPage,
  }) => {
    const response = await browserPage.goto(page.path);
    expect(response?.status()).toBe(200);

    await expect(browserPage.getByRole("heading", { level: 1 })).toHaveCount(1);
    await expect(browserPage.getByRole("heading", { level: 1 })).toHaveText(page.heading);

    const overflow = await browserPage.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    expect(overflow).toBeLessThanOrEqual(1);
  });
}

test("the skip link is the first stop", async ({ page }) => {
  await page.goto("/");
  await page.keyboard.press("Tab");
  await expect(page.getByRole("link", { name: /skip to content/i })).toBeFocused();
});

test("an unknown address renders the 404 in the site layout", async ({ page }) => {
  const response = await page.goto("/not-a-page");
  expect(response?.status()).toBe(404);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(/page not found/i);
  await expect(page.getByRole("link", { name: /catalogue/i }).first()).toBeVisible();
});

test("the machine-readable routes answer", async ({ request }) => {
  const sitemap = await request.get("/sitemap.xml");
  expect(sitemap.status()).toBe(200);
  const sitemapBody = await sitemap.text();
  expect(sitemapBody).toContain("https://marsgarden.ae/catalogue");
  expect(sitemapBody).not.toContain("/ar/");

  const robots = await request.get("/robots.txt");
  expect(robots.status()).toBe(200);
  expect(await robots.text()).toContain("Sitemap: https://marsgarden.ae/sitemap.xml");

  const og = await request.get("/opengraph-image");
  expect(og.status()).toBe(200);
  expect(og.headers()["content-type"]).toContain("image/png");

  const html = await (await request.get("/catalogue")).text();
  expect(html).toContain('"@type":"LocalBusiness"');
  expect(html).toContain('"@type":"CollectionPage"');
  expect(html).toContain('rel="canonical"');
});
