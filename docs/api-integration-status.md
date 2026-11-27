# Integration status

Paths below are relative to `/api/v1` unless explicitly absolute. The inventory comes from Nest controllers, DTOs, services, guards, Prisma schema, and the isolated runtime OpenAPI document. There are 21 versioned method/path combinations. The only persistent domain in the Prisma schema is identity.

## Health and identity

The identity SQL is staged outside Prisma's active migration directory. No live identity schema or seed was available for verification. The development backend was started in isolation without secrets or a database. “Blocked by database migration” denotes a deployment prerequisite, with MySQL, signing configuration, and any listed seed also required. “Partially implemented” indicates an additional missing mail delivery provider. There are no query or route parameters for this group.

| Frontend feature | Endpoint | HTTP method | Request and access | Response | Backend status | Frontend status / verification | Remaining work |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Developer connectivity check | /health/live | GET | Public | 200 raw status | Implemented and verified | Connected in health service and CLI, 200 verified | None |
| Developer database check | /health/ready | GET | Public | 200 raw status or 503 DATABASE_UNAVAILABLE | Implemented and verified for unavailable DB | Connected in health service and CLI, 503 verified | Confirm healthy MySQL against configured environment |
| Customer registration | /auth/register | POST | Public, email + password (15–128 characters) | 202, null data, generic acceptance | Partially implemented | Pending, no existing screen | Identity schema, CUSTOMER seed, mail delivery, live registration verification |
| Sign-in | /auth/login | POST | Public, email + password (1–128 characters), CSRF header | 200 credentials + refresh cookie | Blocked by database migration | Pending, isolated 400 and 503 verified | Verify authenticated flow before adding account navigation |
| Session restoration | /auth/refresh | POST | Refresh cookie + CSRF header, no body | 200 credentials + rotated cookie | Blocked by database migration | Pending, backend fixtures exercise contract | Verify rotation and browser cookie persistence |
| Sign-out | /auth/logout | POST | Bearer + CSRF header, no body | 204, clears cookie | Blocked by database migration | Pending, backend fixtures exercise contract | Verify revocation |
| Sign out everywhere | /auth/logout-all | POST | Bearer + CSRF header, no body | 204, clears cookie | Blocked by database migration | Pending, backend fixtures exercise contract | Verify multi-session revocation |
| Current profile | /auth/me | GET | Bearer | 200 with id, email, emailVerifiedAt, roles and permissions | Blocked by database migration | Pending, anonymous 401 verified | Verify signed-in profile and route guards |
| Forgot password | /auth/forgot-password | POST | Public, email | 202, null data, generic acceptance | Partially implemented | Pending | Identity schema and test mail provider |
| Reset password | /auth/reset-password | POST | Public, token + password (15–128 characters) | 204 | Blocked by database migration | Pending | Identity schema and end-to-end ticket delivery |
| Verify email | /auth/verify-email | POST | Public, token | 204 | Blocked by database migration | Pending | Identity schema and end-to-end ticket delivery |
| Resend verification | /auth/resend-verification | POST | Public, email | 202, null data, generic acceptance | Partially implemented | Pending | Identity schema and test mail provider |

Email is trimmed and lowercased, validated as an email address and limited to 254 characters. Cookie requests use `X-PackHaat-Client: 1`. Credential responses contain `accessToken`, `tokenType`, and `expiresIn`. Login requires an active, verified user. Missing credentials or invalid/revoked sessions can produce 401, invalid body 400, missing cookie guard header 403, IP quota 429 and unavailable services 503. Generic 202 acceptance does not establish that a message was sent. The default mailer has no delivery transport.

## Administration

Every route below requires bearer authentication plus its listed permissions. Writes also require the `SUPER_ADMIN` role. UUID parameters and assignment IDs are UUID v4. List queries accept only `page` (1–1,000,000, default 1) and `limit` (1–100, default 20). Every row is **blocked by database migration** and has **no existing frontend screen**. Controller presence is verified in OpenAPI, with no live database-backed admin requests performed. Admin work requires the identity schema and seeded RBAC.

| Frontend feature | Endpoint | HTTP method | Request / permission | Response | Remaining work |
| --- | --- | --- | --- | --- | --- |
| User list | /admin/users | GET | Pagination, users.view | 200 user array + meta | Admin screen and authorized verification |
| User detail | /admin/users/:id | GET | User UUID, users.view | 200 user | Detail screen and authorized verification |
| User status | /admin/users/:id/status | PATCH | User UUID, { status: ACTIVE or SUSPENDED }, users.suspend | 204 | Status controls and revocation verification |
| Role list | /admin/roles | GET | Pagination, roles.view | 200 role array + meta | Role screen and authorized verification |
| Role creation | /admin/roles | POST | { code, name }, roles.manage | 201 role | Validated creation form |
| Role rename | /admin/roles/:id | PATCH | Role UUID, { name }, roles.manage | 204 | Validated edit form |
| Permission list | /admin/permissions | GET | Pagination, permissions.view | 200 permission array + meta | Permission screen and authorized verification |
| Assign user roles | /admin/users/:id/roles | PUT | User UUID, { ids }, roles.manage | 204 | Verify replacement semantics and reserved roles |
| Assign role permissions | /admin/roles/:id/permissions | PUT | Role UUID, { ids }, permissions.manage | 204 | Verify replacement semantics and reserved roles |

User rows expose id, email, status, emailVerifiedAt, createdAt and nested roles with id/code. Roles expose id, code, name and nested permissions with id/code. Permission rows expose id and code. Role codes match `^[A-Z][A-Z0-9_]{1,63}$`, role names contain a non-whitespace character and are at most 100 characters, and assignments accept up to 50 unique IDs including an empty list to clear assignments where allowed. Guards and services can reject protected targets or reserved role changes with 403. Invalid assignments can return 400, missing resources 404, and conflicts such as duplicate role codes 409. These errors share the API envelope. Seeded roles are CUSTOMER, ADMIN, and SUPER_ADMIN. Vendor codes are reserved.

The absolute Swagger routes `GET /docs` and `GET /docs/openapi.json` are developer tooling, public when enabled and ordinarily disabled in production. The OpenAPI JSON was verified with HTTP 200.

## Storefront mapping and pending integration

| Existing feature | Backend endpoint / method | Backend status | Frontend status and remaining work |
| --- | --- | --- | --- |
| Home, shop, category navigation, search, filters, product detail, kits | No implemented catalog routes | Planned but not implemented | `src/data/products.js` supplies sample data. Replace with server categories, variants, inventory, prices, filters and pagination once available. |
| Cart and checkout | No implemented cart or checkout routes | Planned but not implemented | CartProvider holds local demo quantities. Checkout stores a local demo summary only. Connect authoritative price, availability, shipping and totals once available. |
| Orders and reorder | No implemented order routes | Planned but not implemented | Local demo order history and cart refill. Replace with account-owned orders and current inventory checks. |
| Payments, cash on delivery, refunds | No implemented payment routes | Planned but not implemented | Display-only demo choices. Await approved payment and order contracts. |
| Bulk quotation and artwork | No implemented RFQ or upload routes | Planned but not implemented | Browser preview, copy and optional WhatsApp handoff. No server acceptance. Await persistent RFQ intake and upload contract. |
| Vendor dashboard, shops and inventory | No implemented vendor, shop or inventory routes | Planned but not implemented | No existing dashboard. Await onboarding, ownership and inventory APIs. |
| Wishlist, reviews, notifications and dashboard statistics | No corresponding controllers | No implementation found | No API integration. Confirm scope and supported contracts as modules ship. |
| Size guide, delivery, returns and contact | No corresponding storefront routes | Static content | Existing pages continue using frontend content and sample delivery settings. |

The React routes and cart context have no live account session or RBAC. Health diagnostics are operational tooling. They do not populate customer pages, and the storefront does not substitute sample data for any failed real request.
