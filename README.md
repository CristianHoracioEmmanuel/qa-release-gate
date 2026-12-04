# Playwright E2E Lab

E2E automation examples using Playwright and TypeScript.

## Example: test a local .NET API

In [`tests/local-api.spec.ts`](tests/local-api.spec.ts), Playwright sends HTTP requests directly to a running .NET API.

1. `GET /health` returns `200` and `{ "status": "ok" }`.
2. `GET /users` returns `200` and a JSON array.
3. `POST /users` creates a test user. The test accepts `200` or `201` and checks that the response contains the submitted ID.

Start the API at `http://127.0.0.1:5248`, or set `API_BASE_URL` to the address of your local instance. After running `npm install`, run just this spec with:

```bash
npx playwright test tests/local-api.spec.ts
```

## Tech stack

- Playwright
- TypeScript
- Node.js

## How to run

npm install
npx playwright install
npx playwright test

## Purpose

Small, focused examples to practice E2E automation and showcase Playwright usage.
