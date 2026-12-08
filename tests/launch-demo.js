const { chromium } = require("@playwright/test");

(async () => {
  // 1. Launch Chromium with headless: false
  const browser = await chromium.launch({ headless: false });
  const page = await browser.newPage();

  // 2. Navigate to saucedemo
  await page.goto("https://www.saucedemo.com/");

  // 3. Print page title and current URL
  console.log("Title:", await page.title());
  console.log("URL:", page.url());

  // 4. Open a second public website and confirm navigation works
  await page.goto("https://playwright.dev/");
  console.log("Second site title:", await page.title());
  console.log("Second site URL:", page.url());

  if (!page.url().includes("playwright.dev")) {
    throw new Error("Navigation to the second site failed");
  }
  console.log("Navigation to second site confirmed");

  await browser.close();
})();
