import { createApiClient } from '../src/api/client.js';
import { createHealthService } from '../src/services/health.service.js';

const health = createHealthService(createApiClient(process.env.VITE_API_BASE_URL));
const checks = [['Liveness', health.liveness], ['Readiness', health.readiness]];
const results = await Promise.allSettled(checks.map(([, check]) => check()));

for (const [index, result] of results.entries()) {
  const name = checks[index][0];
  if (result.status === 'fulfilled') {
    console.log(`${name}: ${result.value.status}`);
  } else {
    const { status, code, message } = result.reason;
    console.error(`${name}: ${[status || null, code, message].filter(Boolean).join(' ')}`);
    process.exitCode = 1;
  }
}
