import Ajv from 'ajv';
import { expect } from '@playwright/test';

const ajv = new Ajv();

export function assertSchema(body, schema) {
  const validate = ajv.compile(schema);
  expect(validate(body), JSON.stringify(validate.errors)).toBe(true);
}
