/**
 * Day 5 - Waiting and stability practice.
 *
 * Contains:
 *  - Exercise A: locator.waitFor() on a dynamically loaded element
 *  - Exercise B: assertion-based waiting on the login Products heading
 *  - Exercise C: a deliberately wrong locator to inspect a timeout failure
 */

const { test, expect } = require("@playwright/test");
// Test Data
const { TEST_USERS } = require("../data/users");

test.describe("Day 5 - waiting", () => {
  // ------------------------------------------------------------------
  // locator.waitFor({ state: 'visible' })
  // ------------------------------------------------------------------
  test("waitFor: hidden element becomes visible after loading", async ({
    page,
  }) => {
    // ARRANGE: this page hides "Hello World!" until Start is clicked
    await page.goto("/dynamic_loading/1");

    const startButton = page.getByRole("button", { name: "Start" });
    const loadingBar = page.locator("#loading");
    const finishText = page.locator("#finish");

    // The text exists in the DOM but is hidden at first
    await expect(finishText).toBeHidden();

    // ACT: trigger the loading
    await startButton.click();

    // SYNC: waitFor() pauses until the state is reached; it does not assert.
    await loadingBar.waitFor({ state: "hidden" });
    await finishText.waitFor({ state: "visible" });

    // ASSERT: the check this test is really about
    await expect(finishText).toHaveText("Hello World!");
  });

  // ------------------------------------------------------------------
  // Assertion-based wait for the heading after login
  // ------------------------------------------------------------------
  test("should wait for the Secure Area heading after login", async ({
    page,
  }) => {
    // ARRANGE: open the existing login page
    await page.goto("/login");

    // ACT: fill() and click() auto-wait, so no manual wait is needed
    await page.getByLabel("Username").fill(TEST_USERS.validUser.username);
    await page.getByLabel("Password").fill(TEST_USERS.validUser.password);
    await page.getByRole("button", { name: "Login" }).click();

    // ASSERT: each assertion waits (up to 5s by default) and verifies.
    // exact: true avoids also matching the <h4> sentence that contains "Secure Area".
    await expect(
      page.getByRole("heading", { name: "Secure Area", exact: true }),
    ).toBeVisible();
    await expect(page).toHaveURL(/\/secure/);
  });

  // ------------------------------------------------------------------
  // Deliberately wrong locator (DELETE BEFORE COMMIT)
  // ------------------------------------------------------------------
  // test("INTENTIONAL FAILURE: wrong locator causes a timeout", async ({
  //   page,
  // }) => {
  //   await page.goto("/login");
  //   await page.getByLabel("Username").fill(TEST_USERS.validUser.username);
  //   await page.getByLabel("Password").fill(TEST_USERS.validUser.password);
  //   await page.getByRole("button", { name: "Login" }).click();

  //   // 'Secure Aera' is a deliberate typo; this element will never exist
  //   const wrongHeading = page.getByRole("heading", {
  //     name: "Secure Aera",
  //     exact: true,
  //   });

  //   // Short timeout so you don't wait the full 5s while learning
  //   await expect(wrongHeading).toBeVisible({ timeout: 3000 });
  // });
});
