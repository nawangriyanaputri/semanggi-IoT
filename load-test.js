import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = {
  vus: 1,
  duration: '30s',
};

const BASE_URL = 'http://127.0.0.1:3000';

export default function () {
  const response = http.get(`${BASE_URL}/api/health`);

  check(response, {
    'status is 200': (r) => r.status === 200,
    'response contains OK': (r) => r.body.includes('"status":"ok"'),
  });

  sleep(1);
}