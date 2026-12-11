const { test, expect } = require("@playwright/test");

// Test Data
const { TEST_USERS } = require("../data/users");

// --------------------------------------------------
// Test Suite: Login Form - Positive and Negative Scenarios
// --------------------------------------------------

test.describe("Login Form - Positive and Negative Scenarios", () => {
  // Navigate to the login page before every test.
  test.beforeEach(async ({ page }) => {
    await page.goto(`/login`);
  });

  // --------------------------------------------------
  // Positive Test Cases
  // --------------------------------------------------

  test("LOGIN_P_001 - should successfully login with valid credentials", async ({
    page,
  }) => {
    // Verify that the login page has loaded successfully.
    await expect(page).toHaveTitle("The Internet");

    // Locate login button
    const loginButton = page.getByRole("button", { name: "Login" });

    // Verify that the login button is enabled.
    await expect(loginButton).toBeEnabled();

    // Enter valid username and password.
    await page.getByLabel("Username").fill(TEST_USERS.validUser.username);
    await page.getByLabel("Password").fill(TEST_USERS.validUser.password);
    await loginButton.click();

    // Verify successful redirection to the inventory page.
    await expect(page).toHaveURL(/.*secure/);

    // Verify that the inventory page heading is visible.
    //await expect(page.getByRole("heading", { name: "Products" })).toBeVisible();
    // await expect(page.getByRole("heading", { level: 2 })).toContainText(
    //   "Secure Area",
    // );
    await expect(page.locator("h2")).toContainText("Secure Area");
    // await expect(
    //   page.getByRole("heading", { name: "Secure Area" }),
    // ).toContainText("Secure Area");
  });

  // --------------------------------------------------
  // Negative Test Cases
  // --------------------------------------------------

  test("LOGIN_N_001 - should display an error for invalid password", async ({
    page,
  }) => {
    // Enter valid username and invalid password.
    await page.getByLabel("Username").fill(TEST_USERS.validUser.username);
    await page.getByLabel("Password").fill(TEST_USERS.invalidPassword.password);
    // Click the Login button.
    await page.getByRole("button", { name: "Login" }).click();

    // Locate the error message.
    const errorMessage = page.locator("#flash");

    // Verify that the error message is visible.
    await expect(errorMessage).toBeVisible();

    // Verify the complete error message.
    //await expect(errorMessage).toHaveText("Your username is invalid!×");

    // Verify that the error message contains the expected text.
    await expect(errorMessage).toContainText("Your password is invalid!");

    // Verify that the user remains on the login page.
    await expect(page).toHaveURL(/\/login$/);

    // Verify that the Secure Area heading is not visible.
    await expect(
      page.getByRole("heading", { name: "Welcome to the Secure Area" }),
    ).not.toBeVisible();
  });
});
