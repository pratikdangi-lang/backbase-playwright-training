import { defineConfig, devices } from '@playwright/test';
//import 'dotenv/config';
//  import dotenv from 'dotenv';
//  import path from 'path';
//  dotenv.config({ path: path.resolve(__dirname, '.env') });
 import 'dotenv/config';

// Validate required environment variables
const requiredEnvVariables = [
  'BASE_URL',
  'TOOLSHOP_EMAIL',
  'TOOLSHOP_PASSWORD',
];

for (const variable of requiredEnvVariables) {
  if (!process.env[variable]) {
    throw new Error(`Missing environment variable: ${variable}`);
  }
}
export default defineConfig({
  testDir: './tests',
  // Max time for one whole test
  timeout: 30 * 1000,
  expect: {
    // Max time each web-first assertion keeps retrying
    timeout: 5 * 1000,
  },
  reporter: [['html'], ['list']],
  use: {
    baseURL: 'https://the-internet.herokuapp.com',
    headless: true,
    screenshot: 'only-on-failure',
    trace: 'on-first-retry',
    video: 'retain-on-failure',
    // Max time for a single action such as click() or fill()
    actionTimeout: 10 * 1000,
    // Max time for page.goto() and other navigations
    navigationTimeout: 15 * 1000,
    // ...existing settings
    testIdAttribute: 'data-test', // lets getByTestId('email') find data-test="email"
    
  },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
  ],
});