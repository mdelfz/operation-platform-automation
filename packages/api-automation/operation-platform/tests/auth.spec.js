import { test, expect } from '../../fixtures/index.js';

test.describe('Auth Token', () => {
  test('should retrieve a valid Bearer token', async ({ authToken }) => {
    expect(authToken).toBeTruthy();
    expect(typeof authToken).toBe('string');
    expect(authToken.split('.').length).toBe(3); // JWT has 3 dot-separated parts
  });
});
