// @ts-check
const { test, expect } = require("@playwright/test");
const { login, logout } = require("../helpers/auth");

test.use({
  baseURL: "https://practicesoftwaretesting.com",
  testIdAttribute: "data-test",
});
test("should log out and return to the login page", async ({ page }) => {
  await login(page);
  await logout(page);

  // Protected page should now redirect to login
  await page.goto("/account");
  await expect(page).toHaveURL(/\/auth\/login/);
});
