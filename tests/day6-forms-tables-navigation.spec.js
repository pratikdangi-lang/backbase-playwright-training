const { test, expect } = require("@playwright/test");
test.describe("Forms", () => {
  test("should select a dropdown option by label and by value", async ({
    page,
  }) => {
    // ARRANGE
    await page.goto("/dropdown");
    const dropdown = page.locator("#dropdown");

    // ACT + ASSERT: by visible label
    await dropdown.selectOption({ label: "Option 2" });
    await expect(dropdown).toHaveValue("2");

    // ACT + ASSERT: by value attribute
    await dropdown.selectOption({ value: "1" });
    await expect(dropdown).toHaveValue("1");
  });

  test("should fill, clear and validate a number input", async ({ page }) => {
    await page.goto("/inputs");
    const numberInput = page.getByRole("spinbutton"); // role of <input type="number">

    await numberInput.fill("42");
    await expect(numberInput).toHaveValue("42");

    // press() simulates the keyboard; ArrowUp increments a number field
    await numberInput.press("ArrowUp");
    await expect(numberInput).toHaveValue("43");

    await numberInput.clear();
    await expect(numberInput).toHaveValue("");
  });

  test("should tick and untick checkboxes", async ({ page }) => {
    await page.goto("/checkboxes");
    const boxes = page.getByRole("checkbox");

    await boxes.first().check();
    await expect(boxes.first()).toBeChecked();

    await boxes.last().uncheck();
    await expect(boxes.last()).not.toBeChecked();
  });
});

test.describe("Tables", () => {
  test("should count rows and find a row by its content", async ({ page }) => {
    await page.goto("/tables");
    const table = page.locator("#table1");
    const rows = table.locator("tbody tr");

    // ASSERT: the table has 4 data rows (header row is in <thead>)
    await expect(rows).toHaveCount(4);

    // FILTER: pick the row by content, not by position
    const smithRow = rows.filter({ hasText: "Smith" });
    await expect(smithRow).toHaveCount(1);

    // ASSERT: cells in that row (td index starts at 0)
    await expect(smithRow.locator("td").nth(1)).toHaveText("John"); // First Name
    await expect(smithRow.locator("td").nth(2)).toHaveText("jsmith@gmail.com");
  });

  // test("should sort the table by the Due column", async ({ page }) => {
  //   await page.goto("/tables");

  //   // ACT: clicking the header sorts the table
  //   await page.locator("#table1 th").filter({ hasText: "Due" }).click();

  //   // READ the whole column as an array of strings
  //   const dueValues = await page
  //     .locator("#table1 tbody tr td:nth-child(4)")
  //     .allTextContents();

  //   // Convert "$50.00" into 50 so we can compare numbers
  //   // Convert currency strings into numbers.
  //   const numbers = dueValues.map((value) =>
  //     Number(value.trim().replace("$", "").replace(",", "")),
  //   );
  //   // Create a copy and sort it in ascending order.
  //   const sortedNumbers = [...numbers].sort((a, b) => a - b);

  //   // Verify that the original table order is ascending.
  //   expect(numbers).toEqual(sortedNumbers);
  // });
});

test.describe("Navigation", () => {
  test("should navigate by link, back, forward and reload", async ({
    page,
  }) => {
    // ARRANGE: start on the home page
    await page.goto("/");

    // ACT: click a link (real users navigate this way)
    await page.getByRole("link", { name: "Dropdown", exact: true }).click();
    await expect(page).toHaveURL(/\/dropdown/);
    await expect(
      page.getByRole("heading", { name: "Dropdown List" }),
    ).toBeVisible();

    // Browser Back returns to the home page
    await page.goBack();
    await expect(page).toHaveURL("/");

    // Browser Forward returns to the dropdown page
    await page.goForward();
    await expect(page).toHaveURL(/\/dropdown/);

    // Reload keeps us on the same page
    await page.reload();
    await expect(page).toHaveURL(/\/dropdown/);
  });
});

test.describe("Dialogs", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/javascript_alerts");
  });

  test("should accept a JS alert and show the result", async ({ page }) => {
    // Handler FIRST, then the click that triggers the dialog
    page.once("dialog", async (dialog) => {
      expect(dialog.type()).toBe("alert");
      expect(dialog.message()).toBe("I am a JS Alert");
      await dialog.accept();
    });

    await page.getByRole("button", { name: "Click for JS Alert" }).click();
    await expect(page.locator("#result")).toHaveText(
      "You successfully clicked an alert",
    );
  });

  test("should dismiss a JS confirm", async ({ page }) => {
    page.once("dialog", (dialog) => dialog.dismiss());

    await page.getByRole("button", { name: "Click for JS Confirm" }).click();
    await expect(page.locator("#result")).toHaveText("You clicked: Cancel");
  });

  test("should type into a JS prompt and accept it", async ({ page }) => {
    page.once("dialog", (dialog) => dialog.accept("Playwright"));

    await page.getByRole("button", { name: "Click for JS Prompt" }).click();
    await expect(page.locator("#result")).toHaveText("You entered: Playwright");
  });
});

test.describe("Multiple tabs", () => {
  test("should handle a link that opens a new tab", async ({
    page,
    context,
  }) => {
    await page.goto("/windows");

    // Start waiting for the new tab BEFORE clicking (avoids a race condition)
    const newTabPromise = context.waitForEvent("page");
    await page.getByRole("link", { name: "Click Here" }).click();
    const newTab = await newTabPromise;

    // The new tab may still be loading, so assert (which waits) on its URL
    await expect(newTab).toHaveURL(/\/windows\/new/);
    await expect(
      newTab.getByRole("heading", { name: "New Window" }),
    ).toBeVisible();

    // The original tab is untouched and still usable
    await expect(page).toHaveURL(/\/windows$/);

    // Housekeeping: close the extra tab
    await newTab.close();
  });
});

test.describe("Iframes", () => {
  test("should read text from a nested frame", async ({ page }) => {
    await page.goto("/nested_frames");

    // Enter the top frame, then the left frame inside it
    const leftFrame = page
      .frameLocator('frame[name="frame-top"]')
      .frameLocator('frame[name="frame-left"]');

    // Locators on the frame work like locators on the page
    await expect(leftFrame.locator("body")).toHaveText("LEFT");
  });
});
