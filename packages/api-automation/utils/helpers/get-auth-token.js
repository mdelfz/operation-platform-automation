import axios from 'axios';
import { env } from '@common/config/index.js';

export async function getAuthToken() {
  const params = new URLSearchParams({
    grant_type: 'password',
    client_id: 'bpm-identity-public',
    client_secret: env.KEYCLOACK_CLIENT_SECRET,
    username: env.OPERATION_PLATFORM.USER.ADMIN_TOOLS,
    password: env.OPERATION_PLATFORM.USER.DEFAULT_PASSWORD,
  });

  const response = await axios.post(
    `${env.MS_BASE_URL}/keycloak/realms/bpm/protocol/openid-connect/token`,
    params,
    { headers: { 'Content-Type': 'application/x-www-form-urlencoded' } }
  );

  return response.data.access_token;
}
