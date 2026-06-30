import { test, expect } from '../../fixtures/index.js';
import { faker } from '@faker-js/faker';
import { assertSchema } from '../../utils/helpers/validate-schema.js';
import { contentEndpoints } from '../endpoints/content.js';
import { createContentResponseSchema } from '../schemas/content.js';
import { badRequestSchema } from '../schemas/common.js';

const BANNER_DOCUMENT_ID = '772140d4-f16e-466c-91d2-a934f52d017e';
const THIRTY_DAYS_MS = 30 * 24 * 60 * 60 * 1000;

const buildPayload = (overrides = {}) => ({
  banner_document_id: BANNER_DOCUMENT_ID,
  title: faker.lorem.sentence(),
  url: 'https://www.google.com/',
  release_at: new Date(Date.now() + THIRTY_DAYS_MS).toISOString(),
  description: faker.lorem.paragraph(),
  active: true,
  link: 'https://www.google.com/',
  ...overrides,
});

test.describe('Get Content Detail API', () => {
  let contentId;

  test.beforeAll(async ({ request, authHeaders }) => {
    const response = await request.post(contentEndpoints.create, {
      headers: authHeaders,
      data: buildPayload(),
    });
    const body = await response.json();
    contentId = body.id;
  });

  test('GET content detail - should return 200 with valid schema', async ({ request, authHeaders }) => {
    const response = await request.get(contentEndpoints.detail(contentId), {
      headers: authHeaders,
    });

    expect(response.status()).toBe(200);
    assertSchema(await response.json(), createContentResponseSchema);
  });
});

test.describe('Content Management API', () => {
  test('POST create content - should return 201 with valid schema', async ({ request, authHeaders }) => {
    const response = await request.post(contentEndpoints.create, {
      headers: authHeaders,
      data: buildPayload(),
    });

    expect(response.status()).toBe(201);
    assertSchema(await response.json(), createContentResponseSchema);
  });

  test('POST create content - should return 400 when banner_document_id is empty', async ({ request, authHeaders }) => {
    const response = await request.post(contentEndpoints.create, {
      headers: authHeaders,
      data: buildPayload({ banner_document_id: '' }),
    });

    expect(response.status()).toBe(400);

    const body = await response.json();
    assertSchema(body, badRequestSchema);
    expect(body.errors).toContain('bannerDocumentId : must not be empty');
  });
});
