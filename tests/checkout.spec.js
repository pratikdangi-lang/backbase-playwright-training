/**
 * End-to-end checkout workflow for https://practicesoftwaretesting.com
 *
 * Flow:
 *   1. Log in
 *   2. Add one product to the cart
 *   3. Verify cart count and selected product
 *   4. Proceed to checkout
 *   5. Verify customer name, fill billing address (postal code)
 *   6. Verify the checkout summary and capture a screenshot
 *
 * Standards used:
 *   - test.step() for a readable report
 *   - Web-first assertions only (no waitForTimeout)
 *   - Test data and locators defined once, at the top
 *   - Credentials read from environment variables, with the public demo values as defaults
 */

const { test, expect } = require("@playwright/test");
const { login, logout } = require("../helpers/auth");
const { USER, PRODUCT, BILLING } = require("../data/toolshop");
const { AccountPage } = require("../pages/account_page");
// Run this file against the Toolshop site without touching the global config
test.use({
  baseURL: "https://practicesoftwaretesting.com",
  testIdAttribute: "data-test", // this site uses data-test, not data-testid
});
const SCREENSHOT_PATH = "screenshots/checkout-summary.png";
test.describe("Checkout workflow", () => {
  test("should log in, add a product, and reach the checkout summary", async ({
    page,
  }, testInfo) => {
    // Initialize Page Object.
    const accountPage = new AccountPage(page);
    // ------------------------------------------------------------------
    // STEP 1: Log in
    // ------------------------------------------------------------------
    await test.step("Log in with a valid customer", async () => {
      await login(page);

      // Verify account page heading
      await expect(accountPage.pageTitle).toContainText("My account");
      // Verify logged-in customer's name
      await expect(accountPage.navMenu).toHaveText(
        `${USER.firstName} ${USER.lastName}`,
      );
      // ------------------------------------------------------------------
      // STEP 2: Add one product to the cart
      // ------------------------------------------------------------------
      await test.step("Add one product to the cart", async () => {
        await page.goto("/");

        //Narrow to the product by its visible name (filter beats .first()/.nth())

        const product = page.getByTestId("product-name").filter({
          hasText: new RegExp(`^\\s*${PRODUCT.name}\\s*$`),
        });

        await expect(product).toHaveCount(1);
        await product.click();

        // ASSERT: we are on the product detail page for the right product
        await expect(page.getByTestId("product-name")).toHaveText(PRODUCT.name);

        await page.getByTestId("add-to-cart").click();

        // ASSERT: the confirmation toast appears (it also proves the click worked)
        await expect(page.getByRole("alert")).toContainText(
          "Product added to shopping cart",
        );
      });

      // ------------------------------------------------------------------
      // STEP 3: Verify the cart count and the selected product
      // ------------------------------------------------------------------
      await test.step("Verify cart badge, product and quantity", async () => {
        // ASSERT: header cart badge shows exactly one item
        await expect(page.getByTestId("cart-quantity")).toHaveText("1");
        await page.getByTestId("nav-cart").click();
        await expect(page).toHaveURL(/\/checkout/);

        // ASSERT: the cart contains one line item, with the right name and quantity
        await expect(page.getByTestId("product-title")).toHaveCount(1);
        await expect(page.getByTestId("product-title")).toContainText(
          PRODUCT.name,
        );
        await expect(page.getByTestId("product-quantity")).toHaveValue("1");
      });
      // ------------------------------------------------------------------
      // STEP 4: Proceed to checkout (cart -> sign in -> billing address)
      // ------------------------------------------------------------------
      await test.step("Proceed from the cart", async () => {
        await page.getByTestId("proceed-1").click();
        // Because we are already logged in, this step shows the account holder.
        // ASSERT: first and last name come from the account and are shown here.
        await expect(page.getByTestId("nav-menu")).toHaveText(
          `${USER.firstName} ${USER.lastName}`,
        );
        await page.getByTestId("proceed-2").click();
      });

      // ------------------------------------------------------------------
      // STEP 5: Fill billing details, including the postal code
      // ------------------------------------------------------------------
      await test.step("Fill the billing address", async () => {
        await page.getByTestId("street").fill(BILLING.street);
        await page.getByTestId("city").fill(BILLING.city);
        await page.getByTestId("state").fill(BILLING.state);
        await page.getByTestId("country").selectOption(BILLING.country);
        await page.getByTestId("postal_code").fill(BILLING.postalCode);
        await page.getByTestId("house_number").fill(BILLING.house_number);
        await page.getByTestId("proceed-3").click();
      });

      // ------------------------------------------------------------------
      // STEP 6: Payment and checkout summary
      // ------------------------------------------------------------------
      // selectOption() works because payment-method is a real <select>
      await test.step("Choose payment and confirm the order", async () => {
        await page
          .getByTestId("payment-method")
          .selectOption("Cash on Delivery");
        await page.getByTestId("finish").click();

        // ASSERT: the order was accepted
        await expect(page.getByTestId("payment-success-message")).toContainText(
          "Payment was successful",
        );
      });
      // ------------------------------------------------------------------
      // STEP 7: Capture evidence
      // ------------------------------------------------------------------
      await test.step("Capture a screenshot of the summary", async () => {
        // Saved in the repository folder for the assignment...
        await page.screenshot({ path: SCREENSHOT_PATH, fullPage: true });
        // ...and attached to the HTML report so reviewers see it next to the test
        await testInfo.attach("checkout-summary", {
          path: SCREENSHOT_PATH,
          contentType: "image/png",
        });
      });
    });
  });

  test("should log out and return to the login page", async ({ page }) => {
    await test.step("Log in with a valid customer", async () => {
      await login(page);
    });

    await test.step("Log out successfully", async () => {
      await logout(page);
    });
  });
});
