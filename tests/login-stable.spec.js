/**
 * Stable login tests for https://the-internet.herokuapp.com/login
 * Every wait is condition-based. No waitForTimeout() anywhere.
 */

const { test, expect } = require("@playwright/test");
// Test Data
const { TEST_USERS } = require("../data/users");
const { MESSAGES } = require("../data/messages");

test.describe("Login - stable waiting", () => {
  // Locators shared by all tests in this group
  let usernameInput;
  let passwordInput;
  let loginButton;
  let flashMessage;

  // ARRANGE (shared): runs before EACH test so every test starts clean
  test.beforeEach(async ({ page }) => {
    // Locators: user-facing first (Day 2 priority order)
    usernameInput = page.getByLabel("Username");
    passwordInput = page.getByLabel("Password");
    loginButton = page.getByRole("button", { name: "Login" });
    flashMessage = page.locator("#flash"); // no role/label exists, so a stable id is best

    await page.goto("/login");
  });
  // ---------------- Positive ----------------
  test("should show the Secure Area after a valid login", async ({ page }) => {
    // ACT
    await usernameInput.fill(TEST_USERS.validUser.username);
    await passwordInput.fill(TEST_USERS.validUser.password);
    await loginButton.click();

    // ASSERT: web-first assertions wait for the redirect to finish
    await expect(page).toHaveURL(/\/secure/);
    await expect(
      page.getByRole("heading", { name: "Secure Area", exact: true }),
      "Secure Area heading should appear",
    ).toBeVisible();
    await expect(flashMessage).toContainText(MESSAGES.loginSuccess);
  });
  // ---------------- Negative ----------------
  test("should show an error for a wrong password", async ({ page }) => {
    await usernameInput.fill(TEST_USERS.invalidPassword.username);
    await passwordInput.fill(TEST_USERS.invalidPassword.password);
    await loginButton.click();

    await expect(flashMessage).toBeVisible();
    await expect(flashMessage).toContainText(MESSAGES.invalidPassword);
    await expect(page).not.toHaveURL(/\/secure/);
  });

  test("should show an error for an unknown username", async () => {
    await usernameInput.fill(TEST_USERS.invalidUser.username);
    await passwordInput.fill(TEST_USERS.invalidUser.password);
    await loginButton.click();

    await expect(flashMessage).toContainText(MESSAGES.invalidUsername);
  });

  test("should show an error when both fields are empty", async () => {
    // Click Login without typing anything
    await loginButton.click();

    await expect(flashMessage).toContainText(MESSAGES.invalidUsername);
  });

  test("should show an error when only the password is empty", async () => {
    await usernameInput.fill(TEST_USERS.validUser.username);
    await loginButton.click();

    await expect(flashMessage).toContainText(MESSAGES.invalidPassword);
  });

  // ---------------- Logout ----------------
  test("should return to the login page after logout", async ({ page }) => {
    // ARRANGE: log in first
    await usernameInput.fill(TEST_USERS.validUser.username);
    await passwordInput.fill(TEST_USERS.validUser.password);
    await loginButton.click();
    await expect(page).toHaveURL(/\/secure/);

    // ACT
    await page.getByRole("link", { name: "Logout" }).click();

    // ASSERT: waits for the redirect back to /login
    await expect(page).toHaveURL(/\/login/);
    await expect(
      page.getByRole("heading", { name: "Login Page" }),
    ).toBeVisible();
    await expect(flashMessage).toContainText(MESSAGES.logoutSuccess);
  });
});
