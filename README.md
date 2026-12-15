# facility-test-app

A minimal web app for trying Facility end to end: kickstart, stories and agent PRs.
It has no dependencies.

- `npm start` serves on port 3000 (override with `PORT`).
- `GET /` returns a page showing the current UTC time in ISO 8601, `GET /health` returns `{"status":"ok"}`.
- `npm test` runs the tests with Node's built-in test runner.
