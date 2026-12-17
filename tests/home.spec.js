const { test, expect } = require("@playwright/test");
const { HomePage } = require("../pages/HomePage");

test.describe("Home page", () => {
  let homePage;

  // Use the built-in `page` fixture so baseURL from playwright.config.ts is applied
  test.beforeEach(async ({ page }) => {
    homePage = new HomePage(page);
    await homePage.open();
  });

  test("has the correct title", async ({ page }) => {
    await expect(page).toHaveTitle("The Internet");
  });

  test("Get started navigates to the docs", async ({ page }) => {
    await homePage.clickGetStarted();
    await expect(page).toHaveURL(/.*docs\/intro/);
  });

  test("takes a screenshot of the home page", async ({ page }) => {
    await page.screenshot({ path: "screenshots/home.png", fullPage: true });
  });
});
/*
npx playwright test                       # all tests, headless
npx playwright test tests/home.spec.js    # just this file
npx playwright test --headed              # watch the browser
npx playwright show-report                # open the HTML report
*/
