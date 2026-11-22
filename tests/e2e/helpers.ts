import { expect, type Locator, type Page } from "@playwright/test";

/**
 * Below xl the panel exists twice (the hidden column and the open sheet), so
 * text and label lookups need to resolve to the copy the visitor can see.
 */
export function shown(locator: Locator) {
  return locator.filter({ visible: true });
}

/**
 * The enquiry list is a permanent column from xl up and a bottom sheet below
 * it. These helpers keep the specs from knowing which one it is talking to.
 */
export async function openEnquiry(page: Page) {
  const opener = page.getByRole("button", {
    name: /start an enquiry|open enquiry list/i,
  });
  if (await opener.isVisible()) {
    await opener.click();
    await expect(page.getByRole("dialog")).toBeVisible();
  }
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
