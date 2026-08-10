# Database Testing – Smart Bus Tracking System

Manual and automated testing of the MySQL database `lankabus_test_db`.

## What is tested

Table structure, unique and required fields, data limits, default values, foreign keys, business rules and SQL JOIN results.

## Results

| Test group | Test cases | Pass | Fail |
|---|---:|---:|---:|
| Basic (DBTC-001 to 015) | 15 | 10 | 5 |
| JOIN (DBTC-016 to 024) | 9 | 6 | 3 |
| **Total** | **24** | **16** | **8** |

The same 24 test cases were run manually (MySQL Workbench) and with Playwright (JavaScript). Both found the same **8 bugs**.

## Bugs found

| Bug ID | Defect | Severity | Test case | Manual | Automation |
|---|---|---|---|---|---|
| DB-BUG-001 | A user created without a role gets admin rights | High | DBTC-003 | [View](manual/bug-report-evidence/DB-BUG-001.png) | [View](automation/evidence/DBTC-003-bug.png) |
| DB-BUG-002 | Negative bus capacity can be saved | Medium | DBTC-010 | [View](manual/bug-report-evidence/DB-BUG-002.png) | [View](automation/evidence/DBTC-010-bug.png) |
| DB-BUG-003 | A boarding stop outside the route can be saved | Medium | DBTC-013 | [View](manual/bug-report-evidence/DB-BUG-003.png) | [View](automation/evidence/DBTC-013-bug.png) |
| DB-BUG-004 | A trip can be saved on a route that is not approved | High | DBTC-014 | [View](manual/bug-report-evidence/DB-BUG-004.png) | [View](automation/evidence/DBTC-014-bug.png) |
| DB-BUG-005 | A trip can use another driver's bus | High | DBTC-015 | [View](manual/bug-report-evidence/DB-BUG-005.png) | [View](automation/evidence/DBTC-015-bug.png) |
| DB-BUG-006 | An approved route without any stop can be saved | Medium | DBTC-022 | [View](manual/bug-report-evidence/DB-BUG-006.png) | [View](automation/evidence/DBTC-022-bug.png) |
| DB-BUG-007 | Stop travel times that decrease can be saved | Low | DBTC-023 | [View](manual/bug-report-evidence/DB-BUG-007.png) | [View](automation/evidence/DBTC-023-bug.png) |
| DB-BUG-008 | A passenger can have two active subscriptions | Medium | DBTC-024 | [View](manual/bug-report-evidence/DB-BUG-008.png) | [View](automation/evidence/DBTC-024-bug.png) |

## Folder structure

```
database-testing/
├── database/     schema (7 tables)
├── manual/       SQL script, scenarios, test cases, bug report, screenshots
└── automation/   Playwright tests, scenarios, test cases, bug report, screenshots
```

## How to run

**Database setup:** the schema is in [schema.sql](database/schema.sql). It uses the name `lankabus_tracking_db`, so replace that name with `lankabus_test_db` (2 places) before running it in MySQL Workbench.

**Manual:** open `manual/manual-tests-sql/manual-tests.sql` in MySQL Workbench and run one test block at a time.

**Automation** (Node.js 18+, Windows Command Prompt):

```
cd automation
set DB_PASSWORD=your_mysql_password
npm install
npx playwright test
npx playwright show-report
```

The default port is 3306. If yours is different, use `set DB_PORT=your_port`.

## Test documents

| | Manual | Automation |
|---|---|---|
| Scenarios | [CSV](manual/database-manual-test-scenarios/manual-test-scenarios.csv) | [CSV](automation/database-automation-test-scenarios/test-scenarios.csv) |
| Test cases | [CSV](manual/database-manual-test-cases/manual-test-cases.csv) | [CSV](automation/database-automation-test-cases/test-cases.csv) |
| Bug report | [CSV](manual/bug-report/manual-bug-report.csv) | [CSV](automation/bug-report/bug-report.csv) |
| Scripts | [SQL](manual/manual-tests-sql/manual-tests.sql) | [Tests](automation/tests) |

## Automation run screenshots

- [Passed tests (basic)](automation/evidence/database-automation-passed.png)
- [Failed tests (basic)](automation/evidence/database-automation-failed.png)
- [JOIN tests](automation/evidence/database-automation-join.png)
