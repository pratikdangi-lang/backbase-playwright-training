/**
 * Responsive / cross-browser evidence for https://practicesoftwaretesting.com
 *
 * For EVERY project this test:
 *   1. Opens the home page and waits for it to render
 *   2. Records viewport, device scale factor, touch and mobile flags
 *   3. Captures a full-page screenshot named after the project
 *   4. Attaches the evidence to the HTML report
 *
 * No fixed sleeps: web-first assertions wait for the page to be ready.
 */

const { test, expect } = require("@playwright/test");
const fs = require("fs");

// Folder for evidence files (created if missing)
const EVIDENCE_DIR = "screenshots/cross-browser";

test.describe("Responsive layout evidence", () => {
  test.beforeAll(() => {
    fs.mkdirSync(EVIDENCE_DIR, { recursive: true });
  });

  test("should capture the home page layout", async ({
    page,
    isMobile,
    hasTouch,
    viewport,
    deviceScaleFactor,
  }, testInfo) => {
    // ARRANGE
    await page.goto("/");

    // ASSERT the page rendered before we take any picture.
    // "product-name" appears once the product grid has loaded.
    await expect(page.getByTestId("product-name").first()).toBeVisible();

    // RECORD the environment as test annotations (shown in the report and easy to copy)
    const details = {
      project: testInfo.project.name,
      browser: page.context().browser()?.browserType().name(),
      viewport: `${viewport?.width}x${viewport?.height}`,
      deviceScaleFactor,
      isMobile,
      hasTouch,
    };
    testInfo.annotations.push({
      type: "environment",
      description: JSON.stringify(details),
    });
    console.log(details); // also visible in the terminal

    // EVIDENCE: full-page screenshot, file name includes the project
    const filePath = `${EVIDENCE_DIR}/${testInfo.project.name}-home.png`;
    await page.screenshot({ path: filePath, fullPage: true });
    await testInfo.attach(`${testInfo.project.name}-home`, {
      path: filePath,
      contentType: "image/png",
    });
  });

  test("should show the layout that matches the device type", async ({
    page,
    isMobile,
  }) => {
    await page.goto("/");
    await expect(page.getByTestId("product-name").first()).toBeVisible();

    // Mobile and desktop layouts normally differ. Check the page never needs sideways scrolling.
    const hasHorizontalScroll = await page.evaluate(
      () =>
        document.documentElement.scrollWidth >
        document.documentElement.clientWidth,
    );
    expect(hasHorizontalScroll, "Page should not scroll sideways").toBe(false);

    if (isMobile) {
      // On a phone the full desktop menu is usually collapsed behind a toggle ("hamburger").
      // Inspect your own run in DevTools to find the real toggle locator,
      // then assert it here, for example:
      //   await expect(page.getByRole('button', { name: /toggle navigation/i })).toBeVisible();
      test.info().annotations.push({
        type: "layout",
        description: "Mobile layout (collapsed menu expected)",
      });
    } else {
      test.info().annotations.push({
        type: "layout",
        description: "Desktop layout (full menu expected)",
      });
    }
  });

  test("should open the login page by tap on touch devices", async ({
    page,
    hasTouch,
  }) => {
    // Skip on desktop projects: tap() needs a touch-enabled context
    test.skip(!hasTouch, "Touch events are only enabled in mobile profiles");

    await page.goto("/auth/login");
    // tap() fires touch events, like a finger, instead of mouse clicks
    await page.getByTestId("email").tap();
    await expect(page.getByTestId("email")).toBeFocused();
  });
});
