// @ts-check
/**
 * Test data for https://practicesoftwaretesting.com
 * Values live here so a change is made in one place.
 * Credentials can be overridden by environment variables (CI-friendly).
 */

const USER = {
  email: process.env.TOOLSHOP_EMAIL || "customer2@practicesoftwaretesting.com",
  password: process.env.TOOLSHOP_PASSWORD || "welcome01",
  firstName: "Jack",
  lastName: "Howe",
};

const PRODUCT = { name: "Combination Pliers" };

const BILLING = {
  street: "221B Baker Street",
  city: "London",
  state: "Greater London",
  country: "GB",
  postalCode: "NW1 6XE",
  house_number: "221B",
};

module.exports = { USER, PRODUCT, BILLING };
