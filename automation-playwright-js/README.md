# Smart Bus Tracking – Playwright Automation (JavaScript)

97 automated tests (UI, API and security) that run on **Chromium** and **Firefox**.

## Latest results (24 Dec 2026)

| Browser | Total | Pass | Fail |
|---|---:|---:|---:|
| Chromium | 97 | 93 | 4 |
| Firefox | 97 | 93 | 4 |

All 4 failures are known bugs in the application:

| Bug ID | Problem | Failed tests |
|---|---|---:|
| BUG-001 | Driver name `12345` is accepted | 1 |
| BUG-002 | Phone number `abc123` is accepted | 1 |
| BUG-003 | Bus capacity `-1` and `0` are accepted | 2 |

## What is tested

| File in `tests/` | Tests | Covers |
|---|---:|---|
| `auth.spec.js` | 25 | Login, registration, logout, route guards |
| `regression.spec.js` | 14 | Known bugs and security rules |
| `driver-workflow.spec.js` | 11 | Bus, routes, schedules, trips |
| `navigation-and-ui.spec.js` | 11 | Pages, links, 404, mobile layout |
| `admin-workflow.spec.js` | 10 | Driver and route approval, admin API protection |
| `route-search.spec.js` | 10 | Route search and search API |
| `gps-tracking.spec.js` | 9 | GPS data validation and permissions |
| `passenger-tracking.spec.js` | 4 | Bus selection and tracking |
| `notifications.spec.js` | 3 | Delay alerts |
## Setup (Windows + MySQL Server)

1. Install Node.js 18+, start **MySQL Server** and check the connection in **MySQL Workbench** (port `3306`).
2. Place the folders like this (or set `BACKEND_DIR` in `.env`):
   ```
   Desktop\
     SmartBus_Tracking_System\
     smart-bus-tracking-qa-testing\
       automation-playwright-js\
   ```
3. In `SmartBus_Tracking_System\backend`, run `npm install`.
4. In `SmartBus_Tracking_System\frontend`, run `npm install` and `npm run build`.
5. In `automation-playwright-js`, run:
   ```
   npm install
   npm run install:browsers
   copy .env.example .env
   ```
6. In `.env`, set `DB_PORT` and `DB_PASSWORD` to match your MySQL.

## Run

| Command | What it does |
|---|---|
| `npm test` | All tests on both browsers |
| `npm run test:chromium` | Chromium only |
| `npm run test:firefox` | Firefox only |
| `npm run test:smoke` | `@smoke` tests only |
| `npm run test:auth` | Login and registration tests |
| `npm run test:headed` | Run with the browser visible |
| `npm run test:ui` | Playwright UI mode |
| `npm run report` | Open the Chromium report (after `npm test`) |
| `npm run report:firefox` | Open the Firefox report (after `npm test`) |

Each run recreates the test database `lankabus_test_db`, starts the backend on port 5055 and creates the test data automatically.

## Test accounts

| Email | Password | Use |
|---|---|---|
| `admin@test.lk` | `Admin123` | Admin |
| `passenger@test.lk` | `Pass1234` | Passenger |
| `driver@test.lk` | `Pass1234` | Driver with bus, route and schedule |
| `active@test.lk` | `Pass1234` | Driver with an active trip |
| `newdriver@test.lk` | `Pass1234` | Driver without a bus |
| `pending@test.lk` | `Pass1234` | Pending driver |
| `rejected@test.lk` | `Pass1234` | Rejected driver |
| `toapprove@test.lk`, `toreject@test.lk` | `Pass1234` | Admin approve / reject tests |

## Reports and screenshots

- HTML reports: `reports/html-chromium`, `reports/html-firefox` (`reports/html-all` for direct `npx playwright test` runs)
- Failure screenshots, videos and traces: `reports/artifacts`
- Saved screenshots: `screenshots/`

## Troubleshooting

| Problem | Fix |
|---|---|
| `Cannot connect to MySQL` | Start MySQL; check `DB_PORT` and `DB_PASSWORD` |
| `schema.sql not found` | Fix `BACKEND_DIR` in `.env` |
| `Timed out waiting from config.webServer` | Run `node server.js` in the backend folder to see the error; port 5055 must be free |
| A button or text is not found | Rebuild the frontend, then check the selectors in `pages/` |
