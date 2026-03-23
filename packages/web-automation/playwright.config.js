// @ts-check
import { defineConfig } from '@playwright/test';

const timestamp = new Date()
  .toISOString()
  .replace(/[:.]/g, '-');
const baseReportDir = process.env.CI == 'true' ? './playwright-report/' : `./playwright-report/${timestamp}`;

/**
 * Read environment variables from file.
 * https://github.com/motdotla/dotenv
*/
// import dotenv from 'dotenv';
// import path from 'path';
// dotenv.config({ path: path.resolve(__dirname, '.env') });

/**
 * @see https://playwright.dev/docs/test-configuration
 */
export default defineConfig({
  testMatch: ['**/tests/**/*.spec.js'],
  timeout: 12000000,
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  workers: process.env.CI ? 2 : undefined,
  reporter: process.env.CI ? 'blob' : [
    [
      'html',
      {
        open: 'never',
        outputFolder: `${baseReportDir}/html`,
      },
    ],
    [
      'json',
      { outputFile: `${baseReportDir}/test-results.json` }
    ]
  ],
  expect: { timeout: 10000 },
  use: {
    ignoreHTTPSErrors: true,
    viewport: {
      width: 1470,
      height: 798
    },
    actionTimeout: 20 * 1000,
    navigationTimeout: 20 * 1000,
    timezoneId: 'Asia/Jakarta',
    screenshot: 'on',
    geolocation: {
      latitude: -6.294235719811959,
      longitude: 106.66608124462806,
    },
    permissions: ['geolocation', 'local-network-access']
  },
  projects: [
    {
      name: 'all',
      testMatch: /\.spec\.js/
    },
  ],
});
