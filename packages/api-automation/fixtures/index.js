import { test as base } from '@playwright/test';
import fs from 'fs';

export const test = base.extend({
  authToken: [async ({}, use) => {
    const { token } = JSON.parse(fs.readFileSync('.auth/token.json', 'utf8'));
    await use(token);
  }, { scope: 'worker' }],

  authHeaders: [async ({ authToken }, use) => {
    await use({ Authorization: `Bearer ${authToken}` });
  }, { scope: 'worker' }],
});

export { expect } from '@playwright/test';
