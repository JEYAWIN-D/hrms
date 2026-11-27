import http from 'k6/http';
import { check, sleep, group } from 'k6';

export const options = {
  stages: [
    { duration: '20s', target: 50 },   // Ramp-up to 50 concurrent employees
    { duration: '40s', target: 200 },  // Normal shift start spike (200 employees)
    { duration: '30s', target: 500 },  // Peak load: punch in / payroll batch runs (500 VUs)
    { duration: '20s', target: 0 },    // Ramp-down
  ],
  thresholds: {
    http_req_duration: ['p(95)<350', 'p(99)<750'], // 95% of API requests < 350ms, 99% < 750ms
    http_req_failed: ['rate<0.01'],                // Error rate < 1%
  },
};

const BASE_URL = __ENV.BASE_URL || 'http://localhost:4000/api/v1';

export default function () {
  const headers = { 'Content-Type': 'application/json' };

  group('1. Infrastructure Health & Ping', () => {
    const res = http.get(`${BASE_URL}/health`, { headers });
    check(res, {
      'health check status is 200': (r) => r.status === 200,
      'response time < 100ms': (r) => r.timings.duration < 100,
    });
  });

  group('2. Attendance Raw Punch Ingestion (Biometric / Mobile GPS)', () => {
    const punchPayload = JSON.stringify({
      employeeId: 'emp-101',
      punchType: 'CHECK_IN',
      latitude: 12.9279,
      longitude: 77.6833,
      source: 'MOBILE_APP',
      deviceInfo: { os: 'iOS 18.1', model: 'iPhone 15 Pro' },
    });

    const punchRes = http.post(`${BASE_URL}/attendance/punch`, punchPayload, { headers });
    check(punchRes, {
      'punch status is 200 or 201': (r) => r.status === 200 || r.status === 201,
      'punch latency < 250ms': (r) => r.timings.duration < 250,
    });
  });

  group('3. Employee Directory & Profile Lookup', () => {
    const listRes = http.get(`${BASE_URL}/employees?page=1&limit=20`, { headers });
    check(listRes, {
      'employee listing status is 200': (r) => r.status === 200,
    });
  });

  group('4. Statutory Minimum Wages & Compliance Dashboard', () => {
    const compRes = http.get(`${BASE_URL}/compliance/dashboard`, { headers });
    check(compRes, {
      'compliance dashboard status is 200': (r) => r.status === 200,
    });
  });

  sleep(1);
}
