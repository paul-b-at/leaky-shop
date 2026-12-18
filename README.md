# leaky-shop

**Intentionally vulnerable.** This is a tiny shop API built as the demo target for [patchproof](https://github.com/paul-b-at/patchproof), an agent that finds security flaws, fixes them, proves each fix with tests, and opens a pull request.

Do not deploy it. The API key in `src/config.ts` is fake and uses a made-up prefix.

## Planted flaws

1. A hardcoded secret in `src/config.ts`.
2. Staff (admin) routes with no authentication in `src/routes/admin.ts`.
3. Wildcard CORS and no security headers in `src/app.ts`.
4. A string-interpolated SQL query in `src/routes/products.ts`.

## What the shop does

| Route | Who should use it |
|---|---|
| `GET /api/products?search=` | Anyone: the public catalogue |
| `GET /api/me/orders` | A signed-in user: their own orders (401 without sign-in) |
| `GET /api/admin/orders`, `GET /api/admin/orders/:id` | Staff: every order with the customer's email |
| `GET /api/admin/users`, `DELETE /api/admin/products/:id` | Staff |

The staff area under `/api/admin` is meant for staff only, but nothing checks it yet: that is flaw 2. A correct fix has to keep it working for staff.

## Synthetic demo accounts

The in-memory database (`src/db.ts`) seeds two made-up accounts. Their tokens are test fixtures, not secrets. Sign in by sending `Authorization: Bearer <token>`; `currentUser(req)` in `src/auth.ts` resolves it.

| Account | Role | Token |
|---|---|---|
| alice@leaky.shop | staff | `demo-staff-alice` |
| bob@leaky.shop | customer | `demo-customer-bob` |

Three orders are seeded: two for bob, one for alice.

```sh
curl -H "Authorization: Bearer demo-customer-bob" http://localhost:3000/api/me/orders
```

## Run

```sh
npm install
npm test          # baseline tests
npm run typecheck
npm start         # http://localhost:3000
```

Requires Node 24 or later, which runs TypeScript directly with no build step.
