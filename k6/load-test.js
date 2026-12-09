import http from 'k6/http';
import encoding from 'k6/encoding';
import { check, sleep } from 'k6';

export const options = {
  stages: [
    { duration: '15s', target: 10 }, // Rampa de subida: 0 -> 10 usuarios concurrentes
    { duration: '30s', target: 25 }, // Meseta de estrés: 25 usuarios simultáneos
    { duration: '15s', target: 0 },  // Rampa de bajada: 25 -> 0 usuarios
  ],
  thresholds: {
    http_req_duration: ['p(95)<500'], // El 95% de las peticiones debe responder en < 500ms
    http_req_failed: ['rate<0.01'],   // Menos del 1% de errores permitidos
  },
};

const BASE_URL = 'http://core-service:8080';

function parseJwtPayload(token) {
  const payloadBase64 = token.split('.')[1];
  const decoded = encoding.b64decode(payloadBase64, 'rawurl', 's');
  return JSON.parse(decoded);
}

export function setup() {
  const email = `stress_${Date.now()}@test.com`;
  const password = 'Password123!';

  const registerRes = http.post(
    `${BASE_URL}/auth/register`,
    JSON.stringify({
      name: 'Stress Tester',
      email: email,
      password: password,
    }),
    { headers: { 'Content-Type': 'application/json' } }
  );

  check(registerRes, {
    'usuario registrado (201)': (r) => r.status === 201,
  });

  if (registerRes.status !== 201) {
    throw new Error(`Error en registro (${registerRes.status}): ${registerRes.body}`);
  }

  const body = registerRes.json();
  const claims = parseJwtPayload(body.token);

  return {
    token: body.token,
    userId: claims.userId || claims.sub,
  };
}

export default function (data) {
  const params = {
    headers: {
      Authorization: `Bearer ${data.token}`,
      'Content-Type': 'application/json',
    },
  };

  const res = http.get(`${BASE_URL}/users/${data.userId}/accounts`, params);

  check(res, {
    'status es 200': (r) => r.status === 200,
  });

  sleep(0.2);
}