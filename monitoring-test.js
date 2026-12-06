import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = {
  vus: 25,
  duration: '1m',
};

const BASE_URL = 'http://127.0.0.1:3000';

export default function () {
  const latest = http.get(`${BASE_URL}/api/monitoring/latest`);
  const history = http.get(`${BASE_URL}/api/monitoring/history`);

  check(latest, {
    'latest status is 200': (r) => r.status === 200,
    'latest response is not empty': (r) => r.body.length > 0,
  });

  check(history, {
    'history status is 200': (r) => r.status === 200,
    'history response is not empty': (r) => r.body.length > 0,
  });

  sleep(1);
}