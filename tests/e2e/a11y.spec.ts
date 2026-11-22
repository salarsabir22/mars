import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const PAGES = ["/", "/catalogue", "/contact", "/not-a-sheet"];

const THEMES = ["light", "dark"] as const;

/**
 * The four pages that carry the shared shell, the catalogue and a form. The
 * other routes are the same header, footer and type stack, so auditing them
 * again adds minutes without adding findings. Runs on one project, in both
 * themes.
 */
test.describe("accessibility", () => {
  test.skip(({ isMobile }) => isMobile, "audited at desktop width only");

  for (const theme of THEMES) {
    for (const path of PAGES) {
      test(`${path} has no WCAG A or AA violations in ${theme}`, async ({ page }) => {
        if (theme === "dark") {
          // The layout seeds data-theme from this key before first paint.
          await page.addInitScript(() => {
            window.localStorage.setItem("mars-theme", "dark");
          });
        }

        await page.goto(path);

        if (theme === "dark") {
          await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
        }

        const { violations } = await new AxeBuilder({ page })
          .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
          .analyze();

        const report = violations.map((violation) => ({
          id: violation.id,
          impact: violation.impact,
          help: violation.help,
          nodes: violation.nodes.slice(0, 3).map((node) => node.target.join(" ")),
        }));

        expect(report, JSON.stringify(report, null, 2)).toEqual([]);
      });
    }
  }
});
