// @ts-check
/**
 * Page object for the account page shown after a successful login: /account
 */
class AccountPage {
  /**
   * @param {import('@playwright/test').Page} page Playwright page (browser tab)
   */
  constructor(page) {
    this.page = page;
    // Heading of the account page ("My account")
    this.pageTitle = page.locator('[data-test="page-title"]');

    // The user's name in the top navigation menu
    this.navMenu = page.getByTestId("nav-menu");
  }
}
module.exports = { AccountPage };
