// @ts-check
/**
 * Authentication helpers for the Toolshop site.
 *
 * Design rules:
 *  - Receive `page` as a parameter (helpers never create their own browser).
 *  - Accept the user as a parameter, with a default, so negative tests can pass bad data.
 *  - Do only a minimal "did it work?" check, so a broken login fails here with a clear message.
 *  - Detailed assertions about login behaviour belong in the tests.
 */
const { expect } = require("@playwright/test");
const { LoginPage } = require("../pages/login_page");
const { USER } = require("../data/toolshop");

/**
 * Log in through the UI and wait until the account page loads.
 * @param {import('@playwright/test').Page} page
 * @param {{ email: string, password: string }} [user] defaults to the demo customer
 */
async function login(page, user = USER) {
  // // ARRANGE: open the login page (uses baseURL from the config)
  // await page.goto("/auth/login");

  // // ACT: fill() and click() auto-wait, so no manual waits are needed
  // await page.getByTestId("email").fill(user.email);
  // await page.getByTestId("password").fill(user.password);
  // await page.getByTestId("login-submit").click();

  // // SYNC + minimal check: fail early and clearly if login did not work
  // await expect(page, "Login should redirect to the account page").toHaveURL(
  //   /\/account/,
  // );
  const loginPage = new LoginPage(page);
  await loginPage.open();
  await loginPage.login(user.email, user.password);
  await expect(page, "Login should redirect to the account page").toHaveURL(
    /\/account/,
  );
}

/**
 * Logs out the currently authenticated user.
 * @param {import('@playwright/test').Page} page
 */
async function logout(page) {
  // Locate the navigation menu.
  const navMenu = page.getByTestId("nav-menu");

  // Verify the navigation menu is visible.
  await expect(
    navMenu,
    "Navigation menu should be visible before logout",
  ).toBeVisible();

  // Open the navigation dropdown.
  await navMenu.click();

  // Locate the sign-out option.
  const signOutButton = page.getByTestId("nav-sign-out");

  // Verify the sign-out option is visible.
  await expect(signOutButton).toBeVisible();

  // Click sign out.
  await signOutButton.click();

  // Verify successful logout.
  await expect(page, "Logout should return to the login page").toHaveURL(
    /\/auth\/login/,
  );
}

module.exports = { login, logout };
