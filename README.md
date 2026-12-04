# QA Release Gate

Playwright and GitHub Actions catch a regression in a user-creation API and preserve the evidence needed to debug it.

## Demo: the missing user ID

Open [QA Release Gate in GitHub Actions](../../actions/workflows/playwright.yml). A run compares two cases:

| Check | What the API returns | Expected result |
| --- | --- | --- |
| Healthy API | `POST /users` returns the submitted ID. | The API test passes. |
| Regression demo | `POST /users` returns `201` but omits the ID. | The Playwright step fails on `toHaveProperty`, and the job verifies that this expected failure occurred. |

Download `regression-report` from the run to inspect the HTML report, trace files, and assertion log. The API fixture uses in-memory data and starts on `127.0.0.1:5248`.

### Reproduce locally

Run `npm ci`, then start the fixture in one terminal:

```sh
node demo/users-api.mjs --regression
```

In a second terminal:

```sh
npx playwright test tests/local-api.spec.ts --trace on --reporter=line,html
```

Stop the fixture and start it again without `--regression`. Re-run the same Playwright command to see the healthy result.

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
