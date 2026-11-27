# PackHaat API integration

The React storefront and NestJS API are deployed independently. The backend defaults to port 3000, global prefix `api`, and URI version 1. Its development Swagger UI is at `/docs` and OpenAPI JSON at `/docs/openapi.json` when Swagger is enabled. See [endpoint status](api-integration-status.md) for the full controller inventory.

## Local setup

1. Copy `.env.example` to `.env`. Set `VITE_API_BASE_URL=http://localhost:3000/api/v1` for the default local backend.
2. Start the backend independently using its README and approved environment. Start the storefront with `npm run dev`. Restart Vite after changing environment variables.
3. Run `npm run check:api` with Node 24 or later. It calls both health endpoints through the same Fetch client used for frontend services and exits nonzero if either check fails. The command loads `.env` when present. Shell environment can override it.
4. Run `npm run build -- --outDir .api-integration-build` to verify the build without replacing the existing tracked distribution.

Set the deployment API URL at build time, for example `https://api.example.com/api/v1`. All `VITE_*` values are public. Include the exact frontend origin in backend `CORS_ORIGINS`. The development default permits `http://localhost:5173`. For future browser sessions, use HTTPS in production and same-site frontend and API hosts so the backend's SameSite=Lax cookie can accompany credentialed requests.

## HTTP contracts

- Standard JSON success is `{ success: true, data, message, meta? }`. Paginated admin lists add `meta: { page, limit, total, totalPages }`. A 204 has no body. Both successful health routes return raw `{ status: "ok" }`. Readiness checks database connectivity only.
- Errors use `{ success: false, message, errorCode, requestId, errors? }`. Validation entries contain `field` and `message`. The client maps status to safe display messages and preserves the error code, validation fields, request ID, and any Retry-After header.
- Services own endpoint paths and response validation. The client owns JSON, a ten-second timeout, AbortSignal cancellation, explicit bearer authorization and cookie credentials, envelope parsing, and rejection of malformed responses. It does not retry requests. This avoids replaying writes or rotating a cookie by accident.

## Authentication contract for the next integration

Login and refresh return `data: { accessToken, tokenType: "Bearer", expiresIn }` and set a host-bound HttpOnly refresh cookie. Login, refresh, logout and logout-all require `X-PackHaat-Client: 1` and browser credential mode `include`. Logout and logout-all also require bearer authorization. Use `GET /auth/me` for current roles and permissions. Hold access tokens in memory and let the browser manage the refresh cookie.

Once identity is operational, restore a session using refresh, serialize rotations across requests and tabs, retry eligible protected requests once on 401, and clear session state after failed refresh. A 403 should surface as forbidden. Server authorization remains authoritative. Account tickets are one-time 43-character base64url strings. Keep them out of browser storage and logs.

## Functional verification

The tests used an isolated process from the existing compiled backend with development defaults, no database configuration, and no account mailer. Liveness and OpenAPI returned 200, readiness returned 503, unauthenticated profile returned 401, and login with a synthetic input returned 503. CORS preflight allowed the default frontend origin with credentials and omitted the allow-origin header for an unlisted origin. The Fetch client was also checked for raw health parsing, validation fields, request IDs, 204 responses, malformed success responses, authorization headers, timeout, and cancellation. Backend Jest against existing compiled output reported 50 passed and one skipped.

For live identity verification, use a dedicated development instance with the reviewed identity schema, seed and signing configuration. Provision a test account, then check login, profile, reload and concurrent session restoration, logout, and RBAC denial with the browser at the allowed origin. Verify registration, email verification, and reset with a configured test mail provider.

The Vite production build passed. Headless Chrome rendered 12 storefront routes at 390px and 1280px without uncaught exceptions or console.error calls. This was a route-render smoke check. The frontend package does not define lint, type-check, or test scripts.
