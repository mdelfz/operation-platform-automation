import { getAuthToken } from './utils/helpers/get-auth-token.js';
import fs from 'fs';

export default async function globalSetup() {
  let token;
  try {
    token = await getAuthToken();
  } catch (err) {
    throw new Error(`Keycloak auth setup failed: ${err.message}`);
  }
  if (!token) throw new Error('Keycloak returned no access_token');
  fs.mkdirSync('.auth', { recursive: true });
  fs.writeFileSync('.auth/token.json', JSON.stringify({ token }));
}
