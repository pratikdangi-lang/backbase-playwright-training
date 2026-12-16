// @ts-check
/**
 * Custom test object with an extra fixture: `loggedInPage`.
 * Tests that ask for it receive a page that is already logged in.
 */
const base = require("@playwright/test");
const { login } = require("../helpers/auth");

const test = base.test.extend({
  loggedInPage: async ({ page }, use) => {
    await login(page); // setup: runs before the test
    await use(page); // hand the page to the test
    // anything after use() would run as teardown
  },
});

module.exports = { test, expect: base.expect };
