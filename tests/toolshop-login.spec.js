/**
 * Login tests for https://practicesoftwaretesting.com using the Page Object Model.
 *
 * Notice what is NOT here: no locators, no getByTestId.
 * The tests read like user stories and contain the assertions.
 */
const { test, expect } = require("@playwright/test");
// Page objects: HOW to use each page
const { LoginPage } = require("../pages/login_page");
const { AccountPage } = require("../pages/account_page");

// Test data
const { USER } = require("../data/toolshop");

test.describe("Toolshop login", () => {
  // Declared here so every test in the group can use them
  let loginPage;
  let accountPage;

  // ARRANGE (shared): runs before EACH test, so every test starts on a fresh login page
  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    accountPage = new AccountPage(page);
    await loginPage.open();
  });

  // Positive test: valid credentials log in successfully
  test("Login with valid Credentials", async ({ page }) => {
    // ACT: Log in with valid credentials
    await loginPage.login(USER.email, USER.password);
    // CI debugging
    console.log("BASE_URL configured:", Boolean(process.env.BASE_URL));
    console.log("Current URL:", page.url());
    console.log("Page title:", await page.title());

    console.log(
      "Navigation menu count:",
      await page.getByTestId("nav-menu").count(),
    );

    console.log(
      "Page content:",
      (await page.locator("body").innerText()).substring(0, 1000),
    );

    // ASSERT: Verify successful navigation
    await expect(page).toHaveURL(/\/account/);

    // ASSERT: Verify the account page heading
    //await expect(accountPage.pageTitle).toBeVisible();
    //await expect(accountPage.pageTitle).toHaveText("My account");

    // ASSERT: Verify the logged-in user's name
    await expect(accountPage.navMenu).toBeVisible();
    await expect(accountPage.navMenu).toContainText(
      `${USER.firstName} ${USER.lastName}`,
    );
  });
  // Negative test: invalid credentials show an error message
  test("Login with wrong credentials and show error message", async ({
    page,
  }) => {
    // log in with wrong password
    await loginPage.login(USER.email, "wrongpwd");
    // ASSERT: web-first assertions
    await expect(loginPage.loginError).toBeVisible();
    await expect(loginPage.loginError).toContainText(
      "Invalid email or password",
    );
    await expect(page).toHaveURL(/.*\/auth\/login/);
  });
  // submit blank form
  test("should show validation while empty form", async () => {
    await loginPage.submitEmptyForm();

    // ASSERT: each required field reports its own problem
    await expect(loginPage.emailError).toBeVisible();
    await expect(loginPage.emailError).toContainText("Email is required");
    await expect(loginPage.passwordError).toBeVisible();
    await expect(loginPage.passwordError).toContainText("Password is required");
  });
});
