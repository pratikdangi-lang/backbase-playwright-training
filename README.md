# Backbase Playwright Training

A Playwright test automation training project using the Page Object Model (POM) pattern.

## Prerequisites

- [Node.js](https://nodejs.org/) (LTS version)
- [Git](https://git-scm.com/)

## Setup

```bash
git clone https://github.com/<your-username>/Backbase-Playwright-Training.git
cd Backbase-Playwright-Training
npm install
npx playwright install
```

## Project Structure

```
Backbase-Playwright-Training/
|-- tests/               # Test specs (e.g. home.spec.js)
|-- pages/               # Page objects (e.g. HomePage.js)
|-- screenshots/         # Screenshots captured by tests
|-- test-results/        # Generated test artifacts (ignored by Git)
|-- playwright-report/   # Generated HTML report (ignored by Git)
|-- launch-demo.js       # Standalone script: headed Chromium, two sites
|-- playwright.config.js # Playwright configuration (baseURL, reporter, projects)
|-- package.json
|-- README.md
```

## Running Tests

Run all commands from the project root, where the config file lives.

```bash
# Run all tests
npx playwright test

# Run a single spec file
npx playwright test tests/home.spec.js

# Run with a visible browser
npx playwright test --headed

# Open the HTML report
npx playwright show-report
```

## Running the Standalone Script

`launch-demo.js` launches Chromium with `headless: false`, opens https://www.saucedemo.com/, prints the page title and URL, then navigates to a second site to confirm navigation works.

```bash
node launch-demo.js
```

## Configuration

Key settings in `playwright.config.js`:

| Setting | Value |
|---|---|
| `testDir` | `./tests` |
| `baseURL` | `https://playwright.dev` |
| `reporter` | `html` |
| `screenshot` | `only-on-failure` |
| `trace` | `on-first-retry` |
| Browser | Chromium (Desktop Chrome) |

## Troubleshooting

**`Cannot navigate to invalid URL` for `goto("/")`**
Playwright isn't loading the config, so `baseURL` isn't set. Run tests from the project root, not from inside `tests/`, and make sure only one config file exists (`.js` or `.ts`, not both).

## Author

Your Name
