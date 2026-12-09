/************
 *  Use this order of preference, working down only when the one above does not fit:

    getByRole() (what a user or screen reader perceives)
    getByLabel() / getByPlaceholder() (form fields)
    getByText() (visible text)
    getByTestId() (agreed test attributes)
    locator() with CSS, using a short selector like #id or [name="..."]
    Last resort: long CSS or XPath chains
    
 */

const { test, expect } = require("@playwright/test");

test.beforeEach(async ({ page }) => {
  await page.goto("https://the-internet.herokuapp.com/login");
});

/**
 *getByRole(): find by what the element is
  Every element has an accessibility role: 
  button, link, heading, textbox, checkbox, and so on. 
  Screen readers use roles, and so does Playwright.
 */
test("getByRole", async ({ page }) => {
  await page.getByRole("button", { name: "Login" }).click();
  await expect(page.getByRole("heading", { name: "Login Page" })).toBeVisible();
});

/**
 * getByLabel(): find form fields by their label
 */
test("getByLabel", async ({ page }) => {
  await page.getByLabel("Username").fill("tomsmith");
  await page.getByLabel("Password").fill("SuperSecretPassword!");
  await page.getByRole("button", { name: "Login" }).click();
  await expect(page.locator("#flash")).toContainText(
    "You logged into a secure area",
  );
});

/****
 * getByPlaceholder(): find inputs by placeholder text

   The placeholder is the grey hint inside an empty input. 
   The login page has none, so try this on the TodoMVC demo:
 */
test("getByPlaceholder", async ({ page }) => {
  await page.goto("https://demo.playwright.dev/todomvc");
  const input = page.getByPlaceholder("What needs to be done?");
  await input.fill("Learn locators");
  await input.press("Enter");
});

/**
 * getByText(): find by visible text
 */
test("getByText", async ({ page }) => {
  await expect(
    page.getByText("This is where you can log into the secure area"),
  ).toBeVisible();
});

/***
 * locator(): the general tool (CSS and more)
   When no user-facing locator fits, use locator() with a CSS selector:
 */
test("locator with CSS", async ({ page }) => {
  await page.locator("#username").fill("tomsmith");
  await page.locator('[name="password"]').fill("SuperSecretPassword!");
  await page.locator("button.radius").click();
});

/********
 *  Count, visibility and strictness
    Count: how many elements match?
 */

test("count", async ({ page }) => {
  await page.goto("https://demo.playwright.dev/todomvc");
  const input = page.getByPlaceholder("What needs to be done?");
  await input.fill("Buy milk");
  await input.press("Enter");
  await input.fill("Walk dog");
  await input.press("Enter");

  const items = page.getByTestId("todo-title");
  await expect(items).toHaveCount(2); // preferred: auto-retries
  console.log(await items.count()); // 2 (reads once, no waiting)
});
