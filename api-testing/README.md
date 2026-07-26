# API Testing – Smart Bus Tracking System

Manual and automated REST API testing using **Postman**.

## Results

| | Manual | Automation |
|---|---:|---:|
| Test scenarios | 13 | 6 |
| Test cases | 76 | 58 |
| Pass | 59 | 47 |
| Fail | 17 | 11 |
| Bugs found | 16 | 11 |
| Bug severity (High / Medium / Low) | 1 / 12 / 3 | 1 / 6 / 4 |

## Folder structure

```
api-testing/
├── api-db/      test database script
├── postman/     Postman environment
├── manual/      collection, test scenarios, test cases, bug report, evidence
└── automation/  collection, test scenarios, test cases, bug report, evidence
```

## How to run

1. **Database:** run `api-db/setup-api-test-db.sql` in MySQL Workbench. It creates the `api-test-db` database and the admin user.
2. **Backend:** in Command Prompt, from the application's backend folder, run:
   ```
   set DB_NAME=api-test-db
   set DB_PORT=3306
   set DB_PASSWORD=your_mysql_password
   set JWT_SECRET=test-secret
   set PORT=5000
   node server.js
   ```
   Change `DB_PORT` if your MySQL uses another port.
3. **Postman:** import `postman/SmartBus_Local.postman_environment.json` and the two collections, then select **SmartBus Local**.
4. **Manual tests:** run the `00 Setup` requests in order, then send each request and compare with the test case. `MAN-TC-075` and `MAN-TC-076` need extra steps (see below).
5. **Automation tests:** right-click the automation collection → **Run collection** → untick **Stop run if an error occurs** → **Start run**.

Requests marked `[API-BUG-xxx]` check the correct behaviour, so they fail while the bug exists.

## Manual test scenarios

| ID | Scenario | Test cases | Pass | Fail |
|---|---|---:|---:|---:|
| MS-01 | Test setup (create users and tokens) | 11 | 11 | 0 |
| MS-02 | User registration - valid and invalid input | 7 | 7 | 0 |
| MS-03 | User registration - boundary and invalid data | 5 | 0 | 5 |
| MS-04 | Registration role security (no self-registered admin) | 2 | 2 | 0 |
| MS-05 | User login | 4 | 4 | 0 |
| MS-06 | Profile access and token security | 4 | 4 | 0 |
| MS-07 | Admin - driver management | 9 | 8 | 1 |
| MS-08 | Admin - route status and trip monitoring | 5 | 4 | 1 |
| MS-09 | Driver - bus registration | 11 | 7 | 4 |
| MS-10 | Driver - route submission and admin approval | 10 | 8 | 2 |
| MS-11 | Driver - schedules | 6 | 4 | 2 |
| MS-12 | Login throttling (Postman Runner, 25 iterations) | 1 | 0 | 1 |
| MS-13 | Data must not change after a failed request (SQL check in MySQL Workbench) | 1 | 0 | 1 |

`MS-12` uses the Collection Runner (25 iterations). `MS-13` is an SQL check in MySQL Workbench.

## Automation test scenarios

| ID | Scenario | Test cases | Pass | Fail |
|---|---|---:|---:|---:|
| AS-01 | Driver - start trip and ownership | 10 | 7 | 3 |
| AS-02 | Passenger - search, routes and trip details | 9 | 9 | 0 |
| AS-03 | Passenger - subscribe and unsubscribe | 8 | 5 | 3 |
| AS-04 | Driver - GPS location update | 9 | 9 | 0 |
| AS-05 | Trip delay, end and cancel | 17 | 16 | 1 |
| AS-06 | Security and error handling | 5 | 1 | 4 |

## Evidence

| File | Shows |
|---|---|
| [MAN-TC-012.png](manual/evidence/MAN-TC-012.png) | Passed test: duplicate email rejected |
| [API-BUG-001.png](manual/evidence/API-BUG-001.png) | Failed test: numeric driver name accepted |
| [manual-sql-check.png](manual/evidence/manual-sql-check.png) | SQL check for `API-BUG-022` |
| [automation-run-summary.png](automation/evidence/automation-run-summary.png) | Automation run summary |
| [automation-fail.png](automation/evidence/automation-fail.png) | Failed test: `API-BUG-019` |
| [newman-report.html](automation/evidence/newman-report.html) | Full automation report (download and open in a browser) |
