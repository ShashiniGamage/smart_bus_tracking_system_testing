# Database Automation Testing (Playwright + JavaScript)

24 automated tests for the MySQL database `lankabus_test_db`. The backend server is not needed.

## Results

| Test file | Covers | Tests | Pass | Fail |
|---|---|---:|---:|---:|
| `tests/database.spec.js` | Tables, constraints, defaults, business rules | 15 | 10 | 5 |
| `tests/join.spec.js` | SQL JOIN checks | 9 | 6 | 3 |
| **Total** | | **24** | **16** | **8** |

The 8 failures are real database defects. See the [bug report](bug-report/bug-report.csv).

## How to run

You need Node.js 18+ and MySQL with the test database ready ([schema](../database/schema.sql), created under the name `lankabus_test_db`).

In Windows Command Prompt, inside the `automation` folder:

```
set DB_PASSWORD=your_mysql_password
npm install
npx playwright test
npx playwright show-report
```

The default port is 3306. If yours is different, use `set DB_PORT=your_port`.

Test data is rolled back, so nothing is saved.

## Files

- [Test scenarios](database-automation-test-scenarios/test-scenarios.csv)
- [Test cases](database-automation-test-cases/test-cases.csv)
- [Bug report](bug-report/bug-report.csv)

## Screenshots

- [Passed tests (basic)](evidence/database-automation-passed.png)
- [Failed tests (basic)](evidence/database-automation-failed.png)
- [JOIN tests](evidence/database-automation-join.png)
- One screenshot for each bug is in [evidence](evidence), named `DBTC-xxx-bug.png`.
