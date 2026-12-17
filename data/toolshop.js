// @ts-check
/**
 * Test data for https://practicesoftwaretesting.com
 * Values live here so a change is made in one place.
 * Credentials can be overridden by environment variables (CI-friendly).
 */

const USER = {
  email: process.env.TOOLSHOP_EMAIL || "customer2@practicesoftwaretesting.com",
  password: process.env.TOOLSHOP_PASSWORD || "welcome01",
  firstName: process.env.TOOLSHOP_FIRST_NAME || "Jack",
  lastName: process.env.TOOLSHOP_LAST_NAME || "Howe",
};

const PRODUCT = { name: "Combination Pliers" };

const BILLING = {
  street: process.env.TOOLSHOP_STREET || "221B Baker Street",
  city: process.env.TOOLSHOP_CITY || "London",
  state: process.env.TOOLSHOP_STATE || "Greater London",
  country: process.env.TOOLSHOP_COUNTRY || "GB",
  postalCode: process.env.TOOLSHOP_POSTAL_CODE || "NW1 6XE",
  house_number: process.env.TOOLSHOP_HOUSE_NUMBER || "221B",
};

module.exports = { USER, PRODUCT, BILLING };
