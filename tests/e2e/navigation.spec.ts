import { expect, test } from "@playwright/test";
import { quantityInput, searchField } from "./helpers";

test.describe("site changes", () => {
  test("the Catalogue menu lists every category and filters the catalogue", async ({
    page,
  }, testInfo) => {
    test.skip(testInfo.project.name.includes("mobile"), "desktop menu");
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto("/");

    const header = page.getByRole("navigation", { name: "Primary" }).first();
    await header.getByRole("button", { name: "Plant categories" }).click();
    for (const name of ["Palms", "Trees", "Shrubs", "Aquatics", "Seasonal"]) {
      await expect(
        header.getByRole("link", { name: new RegExp(`^${name}`) }),
      ).toBeVisible();
    }
    await header.getByRole("link", { name: /^Palms/ }).click();
    await expect(page).toHaveURL(/\/catalogue\?cat=palms$/);
    await expect(
      page.getByRole("button", { name: "Remove filter: Palms" }),
    ).toBeVisible();

    // From the catalogue itself, the menu swaps the filter without a reload.
    await header.getByRole("button", { name: "Plant categories" }).click();
    await header.getByRole("link", { name: /^Native to UAE/ }).click();
    await expect(page).toHaveURL(/native=1/);
    await expect(
      page.getByRole("button", { name: "Remove filter: UAE native only" }),
    ).toBeVisible();
  });

  test("Enquiry opens its own page and suggests plants as you type", async ({ page }) => {
    await page.goto("/enquiry");
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Your enquiry");

    const input = page.getByRole("combobox", { name: "Add a plant" });
    await input.fill("Peltophorum");
    const option = page.getByRole("option", { name: /Peltophorum inerme/ }).first();
    await expect(option).toBeVisible();
    await option.click();

    await expect(quantityInput(page, "Peltophorum inerme")).toHaveValue("1");
    await expect(page.getByText("Trunk dia. (mm) *").first()).toBeVisible();
  });

  test("the A to Z index filters the cards to one letter", async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 900 });
    await page.goto("/catalogue");
    await expect(searchField(page)).toBeVisible();

    await page.getByRole("button", { name: /^P: \d+ plants?$/ }).click();
    await expect(page).toHaveURL(/letter=P/);
    const names = page.getByRole("link", { name: /^Open the page for / });
    await expect(names.first()).toBeVisible();
    for (const label of await names.evaluateAll((els) =>
      els.map((el) => el.getAttribute("aria-label") ?? ""),
    )) {
      expect(label.replace("Open the page for ", "").charAt(0)).toBe("P");
    }

    await page.getByRole("button", { name: "All", exact: true }).first().click();
    await expect(page).not.toHaveURL(/letter=/);
  });

  test("Services is in the menu and its buttons reach contact", async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto("/");
    await page
      .getByRole("navigation", { name: "Primary" })
      .first()
      .getByRole("link", { name: "Services" })
      .click();
    await expect(page).toHaveURL(/\/services$/);
    const main = page.locator("main");
    for (const title of [
      "B2B Gardening Solutions",
      "Garden Maintenance Services",
      "Landscaping Services",
      "Indoor & Outdoor Plants",
      "Commercial Landscape",
      "A Private Retreat",
      "Corporate Garden",
      "Expanding Greenery",
    ]) {
      await expect(main.getByRole("heading", { name: title, exact: true })).toBeVisible();
    }
    await expect(main.getByRole("button", { name: /\?$/ })).toHaveCount(9);
    await page.getByRole("link", { name: /^Contact Us\s*:\s*Corporate Garden$/ }).click();
    await expect(page).toHaveURL(/\/contact$/);
  });
});
