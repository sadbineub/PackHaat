import { apiRequest, ApiError } from '../api/client.js';

async function checkHealth(request, path, signal) {
  const result = await request(path, { raw: true, signal });
  if (result?.status !== 'ok') {
    throw new ApiError('The server returned an unexpected health response.', {
      code: 'INVALID_API_RESPONSE',
    });
  }
  return result;
}

export function createHealthService(request = apiRequest) {
  return {
    liveness: (signal) => checkHealth(request, '/health/live', signal),
    readiness: (signal) => checkHealth(request, '/health/ready', signal),
  };
}
