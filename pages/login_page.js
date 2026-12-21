// @ts-check
/**
 * Page object for the Toolshop login page: /auth/login
 *
 * Responsibilities:
 *   - Hold the locators for this page (the "where")
 *   - Expose user actions as methods (the "how")
 *
 * NOT its responsibility:
 *   - Deciding whether a test passes. Assertions live in the tests.
 */
const { test, expect } = require("@playwright/test");
class LoginPage {
  /**
   * @param {import('@playwright/test').Page} page Playwright page (browser tab)
   */
  constructor(page) {
    // Keep a reference to the page for actions such as goto()
    this.page = page;
    // ---------- Locators ----------
    // Defined once, here. Locators are lazy: nothing is searched until used.
    // role/label first, then agreed test ids, then CSS.
    this.emailInput = page.getByTestId("email");
    this.passwordInput = page.getByTestId("password");
    this.loginButton = page.getByTestId("login-submit");

    // Messages shown when login or validation fails
    this.loginError = page.getByTestId("login-error");
    this.emailError = page.getByTestId("email-error");
    this.passwordError = page.getByTestId("password-error");
  }

  // ---------- Actions ----------
  /** Open the login page. Uses baseURL from .env */
  async open() {
    // const baseURL = `${process.env.BASE_URL}`;

    // if (!baseURL) {
    //   throw new Error("BASE_URL environment variable is missing");
    // }
    await this.page.goto(`/auth/login`);
    // Verify that the login form has loaded.
    await this.page.getByTestId("login-form").waitFor({
      state: "visible",
      timeout: 15000,
    });

    // Verify that the email field is visible.
    await this.emailInput.waitFor({
      state: "visible",
      timeout: 15000,
    });
  }

  /**
   * Log in with the given credentials.
   * fill() and click() auto-wait for the elements, so no manual waits are needed.
   * @param {string} email
   * @param {string} password
   */
  async login(email, password) {
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }

  /** Click Login without typing anything (used by validation tests). */
  async submitEmptyForm() {
    await this.loginButton.click();
  }
}
// CommonJS export: lets other files do require('../pages/login_page')
module.exports = { LoginPage };
