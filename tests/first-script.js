const { chromium } = require("playwright");

(async () => {
  // 1. Launch a browser (headless: false lets you watch it)
  const browser = await chromium.launch({ headless: false });

  // 2. Open a new page (a tab) in a fresh context
  const page = await browser.newPage();

  // 3. Navigate to a website
  await page.goto("https://playwright.dev");

  // 4. Read something from the page to prove it loaded
  console.log("Page title:", await page.title());
  console.log("Current URL:", page.url());

  // 5. Pause briefly so you can see the browser, then close it
  await page.waitForTimeout(3000);
  // await page.screenshot({ path: 'home.png' });
  await browser.close();
})();
