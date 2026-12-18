# leaky-shop

**Intentionally vulnerable.** This is a tiny shop API built as the demo target for [patchproof](https://github.com/paul-b-at/patchproof), an agent that finds security flaws, fixes them, proves each fix with tests, and opens a pull request.

Do not deploy it. The API key in `src/config.ts` is fake and uses a made-up prefix.

## Planted flaws

1. A hardcoded secret in `src/config.ts`.
2. Admin routes with no authentication in `src/routes/admin.ts`.
3. Wildcard CORS and no security headers in `src/app.ts`.
4. A string-interpolated SQL query in `src/routes/products.ts`.

## Run

```sh
npm install
npm test          # baseline tests
npm run typecheck
npm start         # http://localhost:3000
```

Requires Node 24 or later, which runs TypeScript directly with no build step.
