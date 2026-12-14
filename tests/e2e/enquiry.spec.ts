import { expect, test } from "@playwright/test";
import { addPlant, openEnquiry, quantityInput, shown } from "./helpers";

const PLANT = "Peltophorum inerme";

test.describe("enquiry", () => {
  test("runs from the plant list to a reviewable message", async ({ page }) => {
    await page.goto("/catalogue");
    await addPlant(page, PLANT);
    await openEnquiry(page);

    await page.getByRole("button", { name: "Continue to your details" }).click();

    // An empty form must not advance, and the errors must name the fields.
    await page.getByRole("button", { name: "Review and send", exact: true }).click();
    await expect(
      shown(page.getByText("Enter the name we should reply to.")),
    ).toBeVisible();
    await expect(
      shown(page.getByText("Tell us where the plants are going.")),
    ).toBeVisible();

    await shown(page.getByLabel("Contact name")).fill("Aisha Rahman");
    await shown(page.getByLabel("Phone")).fill("+971 50 123 4567");
    await shown(page.getByLabel("Delivery location")).fill("Dubai Hills, Plot 12");
    await page.getByRole("radio", { name: "Order confirmed / in hand" }).click();
    await page.getByRole("button", { name: "Review and send", exact: true }).click();

    const preview = shown(page.locator("pre"));
    await expect(preview).toContainText(PLANT);
    await expect(preview).toContainText("Contact: Aisha Rahman");
    await expect(preview).toContainText("Order in hand: Order confirmed / in hand");

    await expect(page.getByRole("link", { name: "Send on WhatsApp" })).toHaveAttribute(
      "href",
      /^https:\/\/wa\.me\/\d+\?text=/,
    );
    await expect(page.getByRole("link", { name: "Send by email" })).toHaveAttribute(
      "href",
      /^mailto:/,
    );
    await expect(
      shown(page.getByText(/Nothing has been sent from this site/)),
    ).toBeVisible();
  });

  test("the list and the details survive a reload", async ({ page }) => {
    await page.goto("/catalogue");
    await addPlant(page, PLANT);
    await openEnquiry(page);

    await quantityInput(page, PLANT).fill("7");

    await page.reload();
    await openEnquiry(page);
    await expect(quantityInput(page, PLANT)).toHaveValue("7");

    // The typed details are kept in the same store, so they come back too.
    await page.getByRole("button", { name: "Continue to your details" }).click();
    await shown(page.getByLabel("Contact name")).fill("Aisha Rahman");
    await page.reload();
    await openEnquiry(page);
    await page
      .getByRole("button", { name: "Your details", exact: false })
      .first()
      .click();
    await expect(shown(page.getByLabel("Contact name"))).toHaveValue("Aisha Rahman");
  });

  test("removing a line can be undone", async ({ page }) => {
    await page.goto("/catalogue");
    await addPlant(page, PLANT);
    await openEnquiry(page);

    // Both the row stepper and the list carry a "Remove" control; the list's
    // one is last in the document on desktop and the only one on mobile.
    await page
      .getByRole("button", { name: `Remove ${PLANT}` })
      .last()
      .click();
    await expect(shown(page.getByText("Your list is empty"))).toBeVisible();

    await page.getByRole("button", { name: "Undo" }).click();
    await expect(quantityInput(page, PLANT)).toHaveValue("1");
  });
});
