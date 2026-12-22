
---
applyTo: "pages/**/*.js"
---

# Page Object Model Instructions

- Use JavaScript classes.
- Initialize the page instance in the constructor.
- Define locators inside the constructor.
- Use descriptive locator names.
- Create async methods for page interactions.
- Keep page-specific logic inside page classes.
- Do not place test assertions inside page methods
  unless a specific reusable validation method is required.
- Export classes using module.exports.
- Follow existing naming conventions.
- Reuse existing locators and methods.
