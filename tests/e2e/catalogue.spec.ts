import { expect, test } from "@playwright/test";
import { addPlant, openEnquiry, quantityInput, searchField, shown } from "./helpers";

test.describe("catalogue", () => {
  test("typing narrows the list and mirrors the query into the URL", async ({ page }) => {
    await page.goto("/catalogue");
    await expect(page.getByText(/^Showing 1–24 of \d+$/)).toBeVisible();

    await searchField(page).fill("Peltophorum inerme");
    await expect(page).toHaveURL(/q=Peltophorum/);
    await expect(
      page.getByRole("button", { name: "Add Peltophorum inerme" }),
    ).toBeVisible();
    await expect(page.getByText("Showing 1–1 of 1")).toBeVisible();

    await page.getByRole("button", { name: "Clear search" }).click();
    await expect(page).toHaveURL(/\/catalogue$/);
    await expect(page.getByText(/^Showing 1–24 of \d+$/)).toBeVisible();
  });

  test("a shared URL reproduces filters, sort, view and density", async ({ page }) => {
    await page.goto(
      "/catalogue?cat=trees&native=1&sort=native&view=table&density=compact",
    );

    await expect(page.getByRole("switch", { name: "Native only" })).toHaveAttribute(
      "aria-checked",
      "true",
    );
    await expect(
      page.getByRole("button", { name: "Table", exact: true }),
    ).toHaveAttribute("aria-pressed", "true");
    await expect(page.getByRole("button", { name: "Compact" })).toHaveAttribute(
      "aria-pressed",
      "true",
    );
    await expect(page.getByRole("combobox", { name: "Sort" })).toContainText(
      "Native first",
    );

    // What is on is also on the page, as a chip that turns it off again.
    await page.getByRole("button", { name: /^Remove filter: .*native .*only$/i }).click();
    await expect(page.getByRole("switch", { name: "Native only" })).toHaveAttribute(
      "aria-checked",
      "false",
    );
    await expect(page).not.toHaveURL(/native=1/);
  });

  test("paging moves through the list and a new filter starts at page one", async ({
    page,
  }) => {
    await page.goto("/catalogue");

    const nav = page.getByRole("navigation", { name: "Pagination" });
    await expect(nav.getByText(/^Page 1 of \d+$/)).toBeVisible();

    await nav.getByRole("button", { name: "Next page" }).click();
    await expect(page).toHaveURL(/page=2/);
    await expect(nav.getByRole("button", { name: "Page 2" })).toHaveAttribute(
      "aria-current",
      "page",
    );
    await expect(nav.getByText(/^Page 2 of \d+$/)).toBeVisible();

    await nav.getByRole("button", { name: "Previous page" }).click();
    await expect(page).not.toHaveURL(/page=/);

    await nav.getByRole("button", { name: "Next page" }).click();
    await searchField(page).fill("ghaf");
    await expect(page).toHaveURL(/q=ghaf/);
    await expect(page).not.toHaveURL(/page=/);
  });

  test("adding a plant starts the stepper and the list keeps the line", async ({
    page,
  }) => {
    await page.goto("/catalogue");
    await addPlant(page, "Peltophorum inerme");

    await openEnquiry(page);
    await expect(quantityInput(page, "Peltophorum inerme")).toHaveValue("1");

    await quantityInput(page, "Peltophorum inerme").fill("40");
    // A tree needs clear trunk and trunk diameter, so the footer flags it.
    await expect(shown(page.getByText("1 line · sizes missing on 1 line"))).toBeVisible();
  });

  test("slash and ctrl+k both reach the search field", async ({ page }) => {
    await page.goto("/catalogue");

    // The shortcut listeners attach on hydration, so retry the key press.
    await expect(async () => {
      await page.keyboard.press("/");
      await expect(searchField(page)).toBeFocused({ timeout: 1_000 });
    }).toPass();

    await page.getByRole("heading", { level: 1 }).click();
    await page.keyboard.press("ControlOrMeta+k");
    await expect(searchField(page)).toBeFocused();
  });

  test("a group row expands to its sizes in the table view", async ({ page }) => {
    await page.goto("/catalogue?view=table");

    const expand = page.getByRole("button", { name: /^Show \d+ variants of/ }).first();
    await expect(expand).toBeVisible();
    await expect(expand).toHaveAttribute("aria-expanded", "false");

    await expand.click();
    await expect(
      page.getByRole("button", { name: /^Hide variants of/ }).first(),
    ).toHaveAttribute("aria-expanded", "true");
  });

  test("a pasted plant list is matched before anything is added", async ({ page }) => {
    await page.goto("/catalogue");
    await page.getByRole("button", { name: "Paste your plant list" }).click();

    const dialog = page.getByRole("dialog");
    await dialog
      .getByLabel("Plant list")
      .fill("Phoenix dactylifera 3m CT x 20\nPeltophorum inerme, 5");
    await dialog.getByRole("button", { name: "Match plants" }).click();

    await expect(dialog.getByRole("heading", { name: "Review matches" })).toBeVisible();
    await expect(dialog.getByText(/2 lines found · 2 matched/)).toBeVisible();

    await dialog.getByRole("button", { name: "Add 2 lines to enquiry" }).click();
    await expect(dialog).toBeHidden();

    await openEnquiry(page);
    await expect(quantityInput(page, "Phoenix dactylifera")).toHaveValue("20");
    await expect(quantityInput(page, "Peltophorum inerme")).toHaveValue("5");
  });

  test("a species page opens from the catalogue and takes its lines", async ({
    page,
  }) => {
    await page.goto("/catalogue");
    await searchField(page).fill("Bougainvillea");
    await page
      .getByRole("link", { name: "Open the page for Bougainvillea", exact: true })
      .first()
      .click();

    await expect(page).toHaveURL(/\/catalogue\/bougainvillea$/);
    await expect(page.getByRole("heading", { level: 1 })).toContainText("Bougainvillea");
    await expect(page.getByRole("heading", { name: "Catalogue lines" })).toBeVisible();

    await page.getByRole("button", { name: "Add Bougainvillea" }).first().click();
    await expect(
      page.getByRole("button", { name: "Remove Bougainvillea" }).first(),
    ).toBeVisible();

    await page.getByRole("link", { name: "All plants" }).click();
    await expect(page).toHaveURL(/\/catalogue$/);
    await openEnquiry(page);
    await expect(quantityInput(page, "Bougainvillea")).toHaveValue("1");
  });
});
