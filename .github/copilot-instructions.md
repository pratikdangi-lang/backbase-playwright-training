
# GitHub Copilot Instructions - Playwright Automation

## Project Overview
- This project uses Playwright Test with JavaScript.
- The application under test is Practice Software Testing (Toolshop).
- Follow Page Object Model (POM) architecture.
- Use CommonJS module syntax (require/module.exports).

## Project Structure
- tests/: Test scenarios and assertions.
- pages/: Page classes, locators and page methods.
- helpers/: Reusable functions such as login and logout.
- data/: Test data and application test constants.
- playwright.config.js: Playwright configuration.
- .env: Environment variables and credentials.

## Coding Standards
- Write clean, readable and maintainable JavaScript.
- Use async/await for asynchronous Playwright operations.
- Add meaningful comments for important steps.
- Use descriptive test names.
- Avoid unnecessary code duplication.
- Follow existing project naming conventions.
- Do not introduce TypeScript unless requested.

## Locator Strategy
- Prefer getByRole(), getByLabel(), getByPlaceholder()
  and getByTestId().
- Use CSS locators when appropriate.
- Avoid fragile XPath expressions.
- Do not invent selectors or test IDs.
- Inspect the existing code or DOM before creating locators.
- Use filter({ hasText }) for locating specific products
  or elements within repeated containers.
- Handle multiple matching elements explicitly.

## Page Object Model
- Create a separate page class for each application page.
- Define page locators inside the constructor.
- Define reusable page interactions as async methods.
- Keep test assertions primarily inside test files.
- Do not duplicate locators across test files.
- Use existing page objects whenever possible.

## Test Design
- Use Playwright Test's test() and expect().
- Follow Arrange, Act and Assert principles.
- Use test.step() for complex business workflows.
- Create independent test cases.
- Cover positive and negative scenarios.
- Use meaningful assertions to verify application behavior.
- Avoid tests that depend on execution order.

## Waits and Assertions
- Prefer Playwright auto-waiting.
- Use web-first assertions such as toBeVisible(),
  toHaveText(), toHaveURL() and toBeEnabled().
- Avoid waitForTimeout() unless absolutely necessary.
- Do not use arbitrary fixed delays.
- Never use force:true to bypass an interaction problem
  without understanding the root cause.

## Test Data and Environment
- Keep test data separate inside the data/ folder.
- Read application URLs from process.env.BASE_URL.
- Read credentials from environment variables.
- Never hardcode actual credentials in test files.
- Never commit .env or authentication state files.
- Use GitHub Secrets for CI/CD credentials.

## Playwright Configuration
- Maintain browser and test configuration in
  playwright.config.js.
- Support Chromium, Firefox and WebKit.
- Use screenshots on failure.
- Configure trace collection for debugging.
- Use appropriate retry and worker settings.

## Reporting and Debugging
- Use the HTML reporter.
- Use Trace Viewer to investigate failures.
- Capture screenshots and videos when needed.
- Investigate the root cause of failures.
- Do not hide application defects by increasing timeouts.

## GitHub Actions
- Ensure tests can run in headless mode.
- Install required browsers in CI.
- Configure environment variables using GitHub Secrets.
- Upload test reports and failure artifacts.
- Do not expose credentials in logs.

## Important Instructions
- Before modifying code, inspect the existing project structure.
- Reuse existing page objects, helpers and test data.
- Do not create duplicate files or methods.
- Do not modify playwright.config.js unless required.
- Explain the purpose of significant code changes.
- Generate code consistent with the existing framework.
- Run relevant tests after making changes.
- Report any assumptions or missing selectors instead
  of inventing application behavior.
