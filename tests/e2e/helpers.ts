import { expect, type Locator, type Page } from "@playwright/test";

/**
 * Below xl the panel exists twice (the hidden column and the open sheet), so
 * text and label lookups need to resolve to the copy the visitor can see.
 */
export function shown(locator: Locator) {
  return locator.filter({ visible: true });
}

/**
 * The enquiry lives on its own page. The list is kept in the device store, so
 * whatever the catalogue added is waiting there.
 */
export async function openEnquiry(page: Page) {
  await page.goto("/enquiry");
  await expect(
    page.getByRole("heading", { level: 1, name: "Your enquiry" }),
  ).toBeVisible();
}

export function searchField(page: Page) {
  return page.getByRole("textbox", { name: "Search the catalogue" });
}

/**
 * Search for one plant and add it. Searching disables variant grouping, so the
 * row is always a plant with its own add control.
 */
export async function addPlant(page: Page, botanical: string) {
  await searchField(page).fill(botanical);
  const add = page.getByRole("button", { name: `Add ${botanical}` });
  await expect(add).toBeVisible();
  await add.click();
  await expect(
    page.getByRole("button", { name: `Remove ${botanical}` }).first(),
  ).toBeVisible();
}

/** Accessible name template for the panel's quantity input. */
export function quantityInput(page: Page, botanical: string) {
  return page.getByRole("spinbutton", { name: `Quantity for ${botanical}` });
}
