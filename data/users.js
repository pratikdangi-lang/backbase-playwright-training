// --------------------------------------------------
// Test Data: User Credentials
// --------------------------------------------------

/**
 * Test user credentials.
 *
 * Centralizing test data makes it easier to maintain
 * and reuse credentials across multiple test files.
 */
const TEST_USERS = {
  validUser: {
    username: "tomsmith",
    password: "SuperSecretPassword!",
  },

  invalidUser: {
    username: "wronguser",
    password: "wrongpassword",
  },

  invalidPassword: {
    username: "tomsmith",
    password: "wrongpassword",
  },
};

module.exports = { TEST_USERS };
