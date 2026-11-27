const statusMessages = {
  400: 'The request contains invalid information.',
  401: 'Please sign in to continue.',
  403: 'You do not have access to this resource.',
  404: 'The requested resource was not found.',
  409: 'The request conflicts with existing information.',
  422: 'Please check the information you entered.',
  429: 'Too many requests. Please try again later.',
  500: 'The server encountered an error.',
  503: 'The service is temporarily unavailable.',
};

export class ApiError extends Error {
  constructor(message, { status = 0, code, fields = [], requestId, retryAfter } = {}) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.code = code;
    this.fields = fields;
    this.requestId = requestId;
    this.retryAfter = retryAfter;
  }
}

export function createApiClient(baseUrl, { timeoutMs = 10000 } = {}) {
  const base = baseUrl?.trim().replace(/\/+$/, '');

  return async function request(path, {
    method = 'GET', body, accessToken, cookieAuth = false, signal, raw = false,
  } = {}) {
    if (!base) {
      throw new ApiError('Configure VITE_API_BASE_URL to connect to PackHaat.', { code: 'API_NOT_CONFIGURED' });
    }
    if (!/^\/(?!\/)/.test(path)) {
      throw new ApiError('Use an API-relative request path.', { code: 'INVALID_API_PATH' });
    }

    const headers = new Headers({ Accept: 'application/json' });
    if (body !== undefined) headers.set('Content-Type', 'application/json');
    if (accessToken) headers.set('Authorization', `Bearer ${accessToken}`);
    if (cookieAuth) headers.set('X-PackHaat-Client', '1');

    const timeout = new AbortController();
    const timer = setTimeout(() => timeout.abort(), timeoutMs);
    const requestSignal = signal ? AbortSignal.any([signal, timeout.signal]) : timeout.signal;
    try {
      const response = await fetch(base + path, {
        method,
        headers,
        body: body === undefined ? undefined : JSON.stringify(body),
        credentials: cookieAuth ? 'include' : 'omit',
        redirect: 'error',
        signal: requestSignal,
      });
      if (response.ok && response.status === 204) return null;

      const payload = response.headers.get('content-type')?.includes('application/json')
        ? await response.json().catch((error) => {
            if (error instanceof SyntaxError) return null;
            throw error;
          })
        : null;

      const requestId = payload?.requestId ?? response.headers.get('x-request-id');
      if (!response.ok) {
        throw new ApiError(statusMessages[response.status] ?? 'The request could not be completed.', {
          status: response.status,
          code: payload?.success === false ? payload.errorCode : undefined,
          fields: payload?.success === false && Array.isArray(payload.errors) ? payload.errors : [],
          requestId,
          retryAfter: response.headers.get('retry-after'),
        });
      }
      if (raw && payload !== null) return payload;
      if (payload?.success === true && Object.hasOwn(payload, 'data')) return payload;

      throw new ApiError('The server returned an unexpected response.', {
        status: response.status, code: 'INVALID_API_RESPONSE', requestId,
      });
    } catch (error) {
      if (error instanceof ApiError || signal?.aborted) throw error;
      if (timeout.signal.aborted) {
        throw new ApiError('The request timed out. Please try again.', { code: 'API_TIMEOUT' });
      }
      throw new ApiError('Could not reach PackHaat. Check your connection and try again.', { code: 'API_NETWORK_ERROR' });
    } finally {
      clearTimeout(timer);
    }
  };
}

export const apiRequest = createApiClient(import.meta.env?.VITE_API_BASE_URL);
