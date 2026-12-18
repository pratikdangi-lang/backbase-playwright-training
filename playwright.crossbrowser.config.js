/**
 * Cross-browser and mobile-emulation configuration for the Toolshop site.
 *
 * Structure:
 *   - Shared settings at the top level (apply to every project)
 *   - One project per browser/device combination
 *
 * Run:  npx playwright test --config=playwright.crossbrowser.config.js
 */
const { defineConfig, devices } = require("@playwright/test");

module.exports = defineConfig({
  testDir: "./tests",

  // Only the Toolshop specs run in this config
  testMatch: /(toolshop-|checkout).*\.spec\.js/,

  timeout: 30 * 1000,
  expect: { timeout: 5 * 1000 },

  reporter: [["html", { open: "never" }], ["list"]],

  // Shared settings for ALL projects
  use: {
    baseURL: "https://practicesoftwaretesting.com",
    testIdAttribute: "data-test", // this site uses data-test, not data-testid
    actionTimeout: 10 * 1000,
    navigationTimeout: 15 * 1000,
    screenshot: "only-on-failure",
    video: "retain-on-failure",
    trace: "on-first-retry",
  },

  projects: [
    // ---------- 1. Playwright-bundled engines ----------
    {
      name: "chromium",
      use: { ...devices["Desktop Chrome"] },
    },
    {
      name: "firefox",
      use: { ...devices["Desktop Firefox"] },
    },
    {
      name: "webkit",
      use: { ...devices["Desktop Safari"] },
    },

    // ---------- 2. Installed branded browsers (channels) ----------
    {
      name: "chrome",
      // channel makes Playwright launch the real installed Google Chrome
      use: { ...devices["Desktop Chrome"], channel: "chrome" },
    },
    {
      name: "edge",
      use: { ...devices["Desktop Edge"], channel: "msedge" },
    },

    // ---------- 3. Mobile emulation ----------
    {
      // Android-style phone on Chromium (its natural engine)
      name: "mobile-android-chromium",
      use: { ...devices["Pixel 7"] },
    },
    {
      // iPhone-style profile, but forced to run in Chromium (layout check only)
      name: "mobile-iphone-chromium",
      use: { ...devices["iPhone 14"], defaultBrowserType: "chromium" },
    },
    {
      // iPhone-style profile on WebKit, the closest to mobile Safari
      name: "mobile-iphone-webkit",
      use: { ...devices["iPhone 14"] },
    },
  ],
});
