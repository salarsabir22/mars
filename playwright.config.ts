import { defineConfig, devices } from "@playwright/test";

const PORT = Number(process.env.PORT ?? 3000);
const baseURL = `http://127.0.0.1:${PORT}`;

// The site reads its catalogue from the dashboard; tests use a stand-in that
// serves the dashboard's seed data and discards enquiries.
const MOCK_PORT = Number(process.env.MOCK_DASHBOARD_PORT ?? 8787);
const MOCK_KEY = "e2e-key";
const dashboardEnv = {
  DASHBOARD_URL: `http://127.0.0.1:${MOCK_PORT}`,
  DASHBOARD_API_KEY: MOCK_KEY,
};
// After a build of your own, skip the rebuild the suite would otherwise do.
const command = process.env.E2E_SKIP_BUILD
  ? `npm run start -- -p ${PORT}`
  : `npm run build && npm run start -- -p ${PORT}`;

export default defineConfig({
  testDir: "./tests/e2e",
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 2 : undefined,
  reporter: process.env.CI ? [["github"], ["html", { open: "never" }]] : [["list"]],
  timeout: 45_000,
  expect: { timeout: 10_000 },
  use: {
    baseURL,
    trace: "on-first-retry",
    screenshot: "only-on-failure",
  },
  projects: [
    {
      name: "desktop",
      use: { ...devices["Desktop Chrome"], viewport: { width: 1440, height: 900 } },
    },
    {
      // The phone gets the smoke suite: the catalogue, enquiry and a11y specs
      // all cover behaviour that is identical at both widths.
      name: "mobile",
      testMatch: /pages\.spec\.ts$/,
      use: { ...devices["Pixel 7"] },
    },
  ],
  webServer: [
    {
      command: "node tests/e2e/mock-dashboard.mjs",
      url: `http://127.0.0.1:${MOCK_PORT}/up`,
      reuseExistingServer: !process.env.CI,
      stdout: "ignore",
      stderr: "pipe",
      env: { MOCK_DASHBOARD_PORT: String(MOCK_PORT), MOCK_DASHBOARD_KEY: MOCK_KEY },
    },
    {
      // The production build is the thing under test, not the dev server.
      command,
      url: baseURL,
      reuseExistingServer: !process.env.CI,
      timeout: 240_000,
      stdout: "ignore",
      stderr: "pipe",
      // Never a real dashboard: test enquiries must not reach its database.
      env: dashboardEnv,
    },
  ],
});
