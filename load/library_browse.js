import http from 'k6/http';
import { check, sleep } from 'k6';

const BASE = __ENV.BASE_URL || 'http://localhost:4000';
const VUS = Number(__ENV.VUS || 100);
const HOLD = __ENV.HOLD || '3m';

export const options = {
  scenarios: {
    browse: {
      executor: 'ramping-vus',
      startVUs: 0,
      stages: [
        { duration: '30s', target: Math.floor(VUS / 2) },
        { duration: '30s', target: VUS },
        { duration: HOLD, target: VUS },
        { duration: '30s', target: 0 },
      ],
      gracefulRampDown: '20s',
    },
  },
  thresholds: {
    http_req_failed: ['rate<0.02'],
    http_req_duration: ['p(95)<500', 'p(99)<1200'],
  },
};

export default function () {
  const list = http.get(`${BASE}/books`);
  check(list, {
    'list 2xx': (r) => r.status >= 200 && r.status < 300,
  });

  const search = http.get(`${BASE}/books?q=Dune`);
  check(search, {
    'search 2xx': (r) => r.status >= 200 && r.status < 300,
  });

  sleep(1);
}
