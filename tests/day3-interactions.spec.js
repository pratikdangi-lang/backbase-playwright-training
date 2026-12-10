const { test, expect } = require("@playwright/test");
const { TEST_USERS } = require("../data/users");

// --------------------------------------------------
// Test Configuration / Constants
// --------------------------------------------------

// --------------------------------------------------
// Test Suite 1: Login Form
// --------------------------------------------------

test.describe("Login Form - Positive and Negative Scenarios", () => {
  // Navigate to the login page before every test.
  test.beforeEach(async ({ page }) => {
    await page.goto(`/login`);
  });

  // ---------------- Positive Test Cases ----------------

  test("LOGIN_P_001 - should successfully login with valid credentials", async ({
    page,
  }) => {
    // Locate login form fields using accessible labels.
    const usernameInput = page.getByLabel("Username");
    const passwordInput = page.getByLabel("Password");

    // Enter valid username and password.
    await usernameInput.fill(TEST_USERS.validUser.username);
    await passwordInput.fill(TEST_USERS.validUser.password);

    // Submit the login form.
    await page.getByRole("button", { name: "Login" }).click();

    // Verify successful login.
    await expect(page.locator("#flash")).toContainText(
      "You logged into a secure area",
    );

    // Verify that the user is redirected to the secure area.
    await expect(page).toHaveURL(/.*secure/);
  });

  test("LOGIN_P_002 - should allow users to clear the username field", async ({
    page,
  }) => {
    const usernameInput = page.getByLabel("Username");

    // Enter and then clear the username.
    await usernameInput.fill(TEST_USERS.validUser.username);
    await usernameInput.clear();

    // Verify that the username field is empty.
    await expect(usernameInput).toHaveValue("");
  });

  // ---------------- Negative Test Cases ----------------

  test("LOGIN_N_001 - should display an error for invalid username", async ({
    page,
  }) => {
    // Enter invalid username and valid password.
    await page.getByLabel("Username").fill(TEST_USERS.invalidUser.username);
    await page.getByLabel("Password").fill(TEST_USERS.validUser.password);

    // Submit the login form.
    await page.getByRole("button", { name: "Login" }).click();

    // Verify the appropriate validation message.
    await expect(page.locator("#flash")).toContainText(
      "Your username is invalid!",
    );

    // Verify that login was unsuccessful.
    await expect(page).toHaveURL(/.*login/);
  });

  test("LOGIN_N_002 - should display an error for invalid password", async ({
    page,
  }) => {
    // Enter valid username and invalid password.
    await page.getByLabel("Username").fill(TEST_USERS.invalidPassword.username);
    await page.getByLabel("Password").fill(TEST_USERS.invalidPassword.password);

    // Submit the login form.
    await page.getByRole("button", { name: "Login" }).click();

    // Verify the appropriate validation message.
    await expect(page.locator("#flash")).toContainText(
      "Your password is invalid!",
    );

    // Verify that login was unsuccessful.
    await expect(page).toHaveURL(/.*login/);
  });

  test("LOGIN_N_003 - should reject login when both fields are empty", async ({
    page,
  }) => {
    // Submit the form without entering any credentials.
    await page.getByRole("button", { name: "Login" }).click();

    // Verify that the application rejects the login.
    await expect(page.locator("#flash")).toContainText(
      "Your username is invalid!",
    );

    // Verify that the user remains on the login page.
    await expect(page).toHaveURL(/.*login/);
  });
});

// --------------------------------------------------
// Test Suite 2: Checkbox Interactions
// --------------------------------------------------

test.describe("Checkbox - Positive and Negative Scenarios", () => {
  // Navigate to the checkbox page before every test.
  test.beforeEach(async ({ page }) => {
    await page.goto(`/checkboxes`);
  });

  // ---------------- Positive Test Cases ----------------

  test("CHECKBOX_P_001 - should check the first checkbox", async ({ page }) => {
    // Locate the first checkbox.
    const firstCheckbox = page.getByRole("checkbox").nth(0);

    // Select the checkbox.
    await firstCheckbox.check();

    // Verify that the checkbox is checked.
    await expect(firstCheckbox).toBeChecked();
  });

  test("CHECKBOX_P_002 - should uncheck the second checkbox", async ({
    page,
  }) => {
    // Locate the second checkbox.
    const secondCheckbox = page.getByRole("checkbox").nth(1);

    // Unselect the checkbox.
    await secondCheckbox.uncheck();

    // Verify that the checkbox is unchecked.
    await expect(secondCheckbox).not.toBeChecked();
  });

  // ---------------- Negative Test Cases ----------------

  test("CHECKBOX_N_001 - should keep checkbox checked when checking it again", async ({
    page,
  }) => {
    const firstCheckbox = page.getByRole("checkbox").nth(0);

    // Check the checkbox twice.
    await firstCheckbox.check();
    await firstCheckbox.check();

    // Verify that it remains checked.
    await expect(firstCheckbox).toBeChecked();
  });

  test("CHECKBOX_N_002 - should keep checkbox unchecked when unchecking it again", async ({
    page,
  }) => {
    const secondCheckbox = page.getByRole("checkbox").nth(1);

    // Uncheck the checkbox twice.
    await secondCheckbox.uncheck();
    await secondCheckbox.uncheck();

    // Verify that it remains unchecked.
    await expect(secondCheckbox).not.toBeChecked();
  });

  test("CHECKBOX_N_003 - should not find a non-existing checkbox", async ({
    page,
  }) => {
    // Locate a checkbox that does not exist.
    const invalidCheckbox = page.getByRole("checkbox").nth(5);

    // Verify that no matching checkbox exists.
    await expect(invalidCheckbox).toHaveCount(0);
  });
});

// --------------------------------------------------
// Test Suite 3: Dropdown Interactions
// --------------------------------------------------

test.describe("Dropdown - Positive and Negative Scenarios", () => {
  // Navigate to the dropdown page before every test.
  test.beforeEach(async ({ page }) => {
    await page.goto(`/dropdown`);
  });

  // ---------------- Positive Test Cases ----------------

  test("DROPDOWN_P_001 - should select an option using its label", async ({
    page,
  }) => {
    const dropdown = page.locator("#dropdown");

    // Select the option using its visible label.
    await dropdown.selectOption({ label: "Option 1" });

    // Verify the selected option value.
    await expect(dropdown).toHaveValue("1");
  });

  test("DROPDOWN_P_002 - should select an option using its value", async ({
    page,
  }) => {
    const dropdown = page.locator("#dropdown");

    // Select the option using its value attribute.
    await dropdown.selectOption({ value: "2" });

    // Verify the selected option value.
    await expect(dropdown).toHaveValue("2");
  });

  // ---------------- Negative Test Cases ----------------

  test("DROPDOWN_N_001 - should reject an invalid dropdown value", async ({
    page,
  }) => {
    const dropdown = page.locator("#dropdown");

    // Verify that selecting a non-existing option rejects.
    await expect(dropdown.selectOption({ value: "999" })).rejects.toThrow();
  });

  test("DROPDOWN_N_002 - should reject a non-existing dropdown label", async ({
    page,
  }) => {
    const dropdown = page.locator("#dropdown");

    // Verify that selecting a non-existing label rejects.
    await expect(
      dropdown.selectOption({ label: "Option 3" }),
    ).rejects.toThrow();
  });

  test("DROPDOWN_N_003 - should not find an invalid dropdown element", async ({
    page,
  }) => {
    // Locate an element using an incorrect ID.
    const invalidDropdown = page.locator("#invalid-dropdown");

    // Verify that the element does not exist.
    await expect(invalidDropdown).toHaveCount(0);
  });
});

// --------------------------------------------------
// Test Suite 4: Mouse Hover Interactions
// --------------------------------------------------

test.describe("Mouse Hover - Positive and Negative Scenarios", () => {
  // Navigate to the hover page before every test.
  test.beforeEach(async ({ page }) => {
    await page.goto(`/hovers`);
  });

  // ---------------- Positive Test Cases ----------------

  test("HOVER_P_001 - should display user information after hovering", async ({
    page,
  }) => {
    // Locate the first figure.
    const firstFigure = page.locator(".figure").first();

    // Locate hidden user information.
    const userInformation = firstFigure.getByText("name: user1");

    // Hover over the figure.
    await firstFigure.hover();

    // Verify that user information becomes visible.
    await expect(userInformation).toBeVisible();
  });

  test("HOVER_P_002 - should display the correct profile link after hovering", async ({
    page,
  }) => {
    const firstFigure = page.locator(".figure").first();

    // Hover over the first figure.
    await firstFigure.hover();

    // Verify that the profile link is visible.
    await expect(
      firstFigure.getByRole("link", { name: "View profile" }),
    ).toBeVisible();
  });

  // ---------------- Negative Test Cases ----------------

  test("HOVER_N_001 - should keep user information hidden before hovering", async ({
    page,
  }) => {
    const firstFigure = page.locator(".figure").first();

    const userInformation = firstFigure.getByText("name: user1");

    // Verify that information is initially hidden.
    await expect(userInformation).toBeHidden();
  });

  test("HOVER_N_002 - should hide user information after moving mouse away", async ({
    page,
  }) => {
    const firstFigure = page.locator(".figure").first();

    const userInformation = firstFigure.getByText("name: user1");

    // Hover over the figure to display information.
    await firstFigure.hover();

    await expect(userInformation).toBeVisible();

    // Move the mouse away from the figure.
    await page.mouse.move(0, 0);

    // Verify that user information becomes hidden.
    await expect(userInformation).toBeHidden();
  });

  test("HOVER_N_003 - should not find a non-existing figure", async ({
    page,
  }) => {
    // Locate a figure that does not exist.
    const invalidFigure = page.locator(".figure").nth(5);

    // Verify that no matching figure exists.
    await expect(invalidFigure).toHaveCount(0);
  });
});

// --------------------------------------------------
// Test Suite 5: Logout Functionality
// --------------------------------------------------

test.describe("Logout - Positive and Negative Scenarios", () => {
  // --------------------------------------------------
  // Common Setup
  // --------------------------------------------------

  /**
   * Login before each test.
   *
   * This ensures that logout-related test cases
   * start from an authenticated state.
   */
  test.beforeEach(async ({ page }) => {
    // Navigate to the login page.
    await page.goto(`/login`);

    // Enter valid login credentials.
    await page.getByLabel("Username").fill(TEST_USERS.validUser.username);

    await page.getByLabel("Password").fill(TEST_USERS.validUser.password);

    // Submit the login form.
    await page.getByRole("button", { name: "Login" }).click();

    // Verify successful authentication.
    await expect(page).toHaveURL(/.*secure/);
  });

  // --------------------------------------------------
  // Positive Test Cases
  // --------------------------------------------------

  test("LOGOUT_P_001 - should successfully logout after login", async ({
    page,
  }) => {
    // Locate the logout button.
    const logoutButton = page.getByRole("link", {
      name: "Logout",
    });

    // Verify that the logout button is visible.
    await expect(logoutButton).toBeVisible();

    // Click the logout button.
    await logoutButton.click();

    // Verify redirection to the login page.
    await expect(page).toHaveURL(/.*login/);

    // Verify successful logout message.
    await expect(page.locator("#flash")).toContainText(
      "You logged out of the secure area!",
    );
  });

  test("LOGOUT_P_002 - should redirect to login page after logout", async ({
    page,
  }) => {
    // Perform logout.
    await page.getByRole("link", { name: "Logout" }).click();

    // Verify that the login page is displayed.
    await expect(
      page.getByRole("heading", {
        name: "Login Page",
      }),
    ).toBeVisible();

    // Verify that the login form is available again.
    await expect(page.getByLabel("Username")).toBeVisible();
    await expect(page.getByLabel("Password")).toBeVisible();
  });

  test("LOGOUT_P_003 - should prevent access to secure page after logout", async ({
    page,
  }) => {
    // Logout from the secure area.
    await page.getByRole("link", { name: "Logout" }).click();

    // Attempt to access the secure page directly.
    await page.goto(`/secure`);

    // Verify that the user is redirected to login.
    await expect(page).toHaveURL(/.*login/);

    // Verify that the login form is displayed.
    await expect(page.getByLabel("Username")).toBeVisible();
  });

  // --------------------------------------------------
  // Negative Test Cases
  // --------------------------------------------------

  test("LOGOUT_N_001 - should redirect unauthenticated users to login page", async ({
    page,
  }) => {
    // Logout to clear the authenticated session.
    await page.getByRole("link", { name: "Logout" }).click();

    // Attempt to access the secure page.
    await page.goto(`/secure`);

    // Verify that unauthenticated access is rejected.
    await expect(page).toHaveURL(/.*login/);
  });

  test("LOGOUT_N_002 - should not allow access to secure area using browser back", async ({
    page,
  }) => {
    // Logout from the application.
    await page.getByRole("link", { name: "Logout" }).click();

    // Navigate back using browser history.
    await page.goBack();

    // Verify that the user is not authenticated.
    // Reload to ensure the server validates the session.
    await page.reload();

    // Verify that the secure page is not accessible.
    await expect(page).toHaveURL(/.*login/);
  });

  test("LOGOUT_N_003 - should remain logged out after refreshing the page", async ({
    page,
  }) => {
    // Logout from the application.
    await page.getByRole("link", { name: "Logout" }).click();

    // Refresh the login page.
    await page.reload();

    // Attempt to access the secure area again.
    await page.goto(`/secure`);

    // Verify that the user remains unauthenticated.
    await expect(page).toHaveURL(/.*login/);
  });
});

// --------------------------------------------------
// Test Suite: Browser Interaction Methods
// --------------------------------------------------

test.describe("Browser Interaction Methods", () => {
  // --------------------------------------------------
  // 1. Click Interaction
  // --------------------------------------------------

  test("TEST_INTERACTIONS_001 - should submit login form using click", async ({
    page,
  }) => {
    await page.goto(`/login`);

    // Fill username and password.
    await page.getByLabel("Username").fill(TEST_USERS.validUser.username);

    await page.getByLabel("Password").fill(TEST_USERS.validUser.password);

    // Interaction Method 1: Click.
    await page.getByRole("button", { name: "Login" }).click();

    // Verify successful login.
    await expect(page).toHaveURL(/.*secure/);
  });

  // --------------------------------------------------
  // 2. Fill Interaction
  // --------------------------------------------------

  test("TEST_INTERACTIONS_002 - should enter and clear text using fill", async ({
    page,
  }) => {
    await page.goto(`/login`);

    const usernameInput = page.getByLabel("Username");

    // Interaction Method 2: Fill.
    await usernameInput.fill("TEST_USERS.validUser.username");

    // Verify entered text.
    await expect(usernameInput).toHaveValue("TEST_USERS.validUser.username");

    // Clear the input field.
    await usernameInput.fill("");

    // Verify the field is empty.
    await expect(usernameInput).toHaveValue("");
  });

  // --------------------------------------------------
  // 3. Keyboard Interaction
  // --------------------------------------------------

  test("TEST_INTERACTIONS_003 - should submit login form using Enter key", async ({
    page,
  }) => {
    await page.goto(`/login`);

    // Enter valid credentials.
    await page.getByLabel("Username").fill(TEST_USERS.validUser.username);

    const passwordInput = page.getByLabel("Password");

    await passwordInput.fill(TEST_USERS.validUser.password);

    // Interaction Method 3: Keyboard press.
    await passwordInput.press("Enter");

    // Verify successful login.
    await expect(page).toHaveURL(/.*secure/);
  });

  // --------------------------------------------------
  // 4. Mouse Hover Interaction
  // --------------------------------------------------

  test("TEST_INTERACTIONS_004 - should display user details using mouse hover", async ({
    page,
  }) => {
    await page.goto(`/hovers`);

    // Locate the first user profile.
    const firstFigure = page.locator(".figure").first();

    const userInformation = firstFigure.getByText("name: user1");

    // Interaction Method 4: Mouse hover.
    await firstFigure.hover();

    // Verify user information becomes visible.
    await expect(userInformation).toBeVisible();
  });

  // --------------------------------------------------
  // 5. Checkbox Interaction
  // --------------------------------------------------

  test("TEST_INTERACTIONS_005 - should select and deselect checkbox", async ({
    page,
  }) => {
    await page.goto(`/checkboxes`);

    const firstCheckbox = page.getByRole("checkbox").first();

    // Interaction Method 5: Check.
    await firstCheckbox.check();

    await expect(firstCheckbox).toBeChecked();

    // Interaction Method 6: Uncheck.
    await firstCheckbox.uncheck();

    await expect(firstCheckbox).not.toBeChecked();
  });

  // --------------------------------------------------
  // 6. Dropdown Interaction
  // --------------------------------------------------

  test("TEST_INTERACTIONS_006 - should select dropdown option using value", async ({
    page,
  }) => {
    await page.goto(`/dropdown`);

    const dropdown = page.locator("#dropdown");

    // Interaction Method 7: Select option.
    await dropdown.selectOption({ value: "2" });

    // Verify selected option.
    await expect(dropdown).toHaveValue("2");
  });

  // --------------------------------------------------
  // 7. Mouse Movement Interaction
  // --------------------------------------------------

  test("INTERACTIONS_007 - should hide user details after moving mouse away", async ({
    page,
  }) => {
    await page.goto(`/hovers`);

    const firstFigure = page.locator(".figure").first();

    const userInformation = firstFigure.getByText("name: user1");

    // Hover over the user profile.
    await firstFigure.hover();

    await expect(userInformation).toBeVisible();

    // Interaction Method 8: Move mouse.
    await page.mouse.move(0, 0);

    // Verify user information is hidden.
    await expect(userInformation).toBeHidden();
  });
});
