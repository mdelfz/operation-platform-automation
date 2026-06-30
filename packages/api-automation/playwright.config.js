import { defineConfig } from '@playwright/test';
import { env } from '@common/config/index.js';

export default defineConfig({
  testMatch: ['**/tests/**/*.spec.js'],
  globalSetup: './global-setup.js',
  timeout: 30000,
  reporter: [['html', { open: 'never', outputFolder: './playwright-report/html' }]],
  use: {
    baseURL: env.MS_BASE_URL,
    ignoreHTTPSErrors: true,
  },
  projects: [{ name: 'api' }],
});
