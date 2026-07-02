<div align="center">

# 🚌 Smart Bus Tracking System – QA Testing

**Manual, API, database, automation and specialized testing in one repository**

![Playwright](https://img.shields.io/badge/Playwright-JavaScript-2EAD33)
![Postman](https://img.shields.io/badge/Postman-API%20Testing-FF6C37?logo=postman&logoColor=white)
![MySQL](https://img.shields.io/badge/MySQL-Database%20Testing-4479A1?logo=mysql&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-18%2B-339933?logo=nodedotjs&logoColor=white)

[![Application Repository](https://img.shields.io/badge/💻_Application_Source_Code-SmartBus__Tracking__System-181717?style=for-the-badge&logo=github)](https://github.com/ShashiniGamage/SmartBus_Tracking_System)

[Structure](#-repository-structure) • [Results](#-results-summary) • [Screenshots](#-screenshots) • [Defects](#-key-defects) • [Quick start](#-quick-start-playwright-automation) • [Complex parts](#-complex-parts--read-before-running)

</div>

---

## 📖 Overview

QA work for the **Smart Bus Tracking System**, a web application with three user roles:

| 🧍 Passenger | 🧑‍✈️ Driver | 🛠️ Administrator |
|:---:|:---:|:---:|
| Search and track buses | Manage buses, routes, schedules, trips and GPS | Approve drivers and routes |

This repository holds the **testing artefacts and test automation only**. The web application under test is in a separate repository:

> 🔗 **[SmartBus_Tracking_System – application source code](https://github.com/ShashiniGamage/SmartBus_Tracking_System)**

## 📁 Repository structure

| Folder | Contents | Tools |
|---|---|---|
| [manual-qa](manual-qa/) | Requirements, risk analysis, test plan, test cases, bug reports, traceability matrix | Manual |
| [api-testing](api-testing/) | Manual and automated REST API tests | Postman, Newman report |
| [database-testing](database-testing/) | Schema, constraint, business rule and JOIN tests | MySQL Workbench, Playwright |
| [automation-playwright-js](automation-playwright-js/) | UI, API and security automation | Playwright (JavaScript) |
| [specialized-testing](specialized-testing/) | Compatibility, cross-browser, responsive, UI and usability tests | Manual |

Each folder has its own `README.md` with more detail.

## 📊 Results summary

| Area | Test cases | ✅ Pass | ❌ Fail | ⚠️ Other |
|---|---:|---:|---:|---:|
| Manual QA | 205 | 201 | 4 | – |
| API – manual | 76 | 59 | 17 | – |
| API – automation | 58 | 47 | 11 | – |
| Database – manual | 24 | 16 | 8 | – |
| Database – automation | 24 | 16 | 8 | – |
| Playwright – Chromium | 97 | 93 | 4 | – |
| Playwright – Firefox | 97 | 93 | 4 | – |
| Specialized | 168 | 142 | 20 | 6 |

- Database manual and automation run the **same 24 cases** and find the same 8 bugs.
- Chromium and Firefox run the **same 97 tests**.
- The same defect can be reported in more than one area, so bug counts should not be added together.

## 📸 Screenshots

### Application

**Passenger dashboard – live bus tracking**

![Passenger dashboard – live bus tracking](manual-qa/test-evidence/screenshots/TC-POS-003-passenger-dashboard.png)

**Driver dashboard – active trip**

![Driver dashboard – active trip](manual-qa/test-evidence/screenshots/TC-POS-003-driver-dashboard.png)

**Admin dashboard**

![Admin dashboard](manual-qa/test-evidence/screenshots/TC-POS-003-admin-dashboard.png)

### Test results

**Playwright UI automation (Chromium)**

![Playwright UI automation (Chromium)](automation-playwright-js/screenshots/chromium-report-screenshots/chromium-test-list.png)

**API automation run**

![API automation run ](api-testing/automation/evidence/automation-run-summary.png)

**Database automation – constraint and business rule tests**

![Database automation – constraint and business rule tests](database-testing/automation/evidence/database-automation-failed.png)

**Database automation – JOIN and data rule tests**

![Database automation – JOIN and data rule tests](database-testing/automation/evidence/database-automation-join.png)

## 🐞 Key defects

| Area | Defect | Severity |
|---|---|---|
| Database | A user created without a role gets admin rights | 🔴 High |
| Database | A trip can be saved on a route that is not approved | 🔴 High |
| Database | A trip can use another driver's bus | 🔴 High |
| Registration | Numeric driver name (`12345`) is accepted | 🟡 Medium |
| Registration | Alphabetic phone number (`abc123`) is accepted | 🟡 Medium |
| Bus registration | Capacity `-1` and `0` are accepted | 🟡 Medium |

Full lists: [manual QA](manual-qa/bug-reports/bug-reports-summary.md), [API manual](api-testing/manual/manual-bug-report.csv), [API automation](api-testing/automation/automation-bug-report.csv), [database](database-testing/manual/bug-report/manual-bug-report.csv), [UI](specialized-testing/ui-testing/bug.csv), [usability](specialized-testing/usability-testing/usability-bug-report.csv).

## ✅ Prerequisites

- The [SmartBus_Tracking_System](https://github.com/ShashiniGamage/SmartBus_Tracking_System) application (backend and frontend)
- Node.js 18+
- MySQL Server, managed with MySQL Workbench (port `3306`)
- Postman and MySQL Workbench

## 🚀 Quick start: Playwright automation

Place both projects side by side (or set `BACKEND_DIR` in `.env`):

```
parent-folder/
├── SmartBus_Tracking_System/
└── smart-bus-tracking-qa-testing/
```

To get the application, run this in the parent folder:

```
git clone https://github.com/ShashiniGamage/SmartBus_Tracking_System.git
```

Start MySQL, then run these from the parent folder (Windows Command Prompt):

```
cd SmartBus_Tracking_System\backend
npm install
cd ..\frontend
npm install
npm run build
cd ..\..\smart-bus-tracking-qa-testing\automation-playwright-js
npm install
npm run install:browsers
copy .env.example .env
```

Set `DB_PORT=3306` and your `DB_PASSWORD` in `.env`, then:

```
npm test
npm run report
```

For other suites, see the [API testing](api-testing/README.md) and [database testing](database-testing/README.md) guides.

## 🧩 Complex parts – read before running

### 1. Test databases

| Suite | Database | How it is created |
|---|---|---|
| API testing | `api-test-db` | Run `api-testing/api-db/setup-api-test-db.sql` |
| Database testing | `lankabus_test_db` | Run `database-testing/database/schema.sql` after renaming the database |
| Playwright automation | `lankabus_test_db` | Recreated automatically from the application's `schema.sql` |

### 2. How a Playwright run works

```mermaid
flowchart TD
    A["▶️ Start Playwright"] --> B["Start backend on port 5055<br/>(also serves the built frontend)"]
    B --> C["global-setup.js: reset the test database<br/>and add the admin account"]
    C --> D["Create users, buses, routes, schedules<br/>and one active trip through the real API"]
    D --> E["Save generated IDs to test-data/seed.json"]
    E --> F["Run tests one at a time (workers: 1)<br/>because they share this data"]
    F --> G["📄 HTML and JSON reports"]
```

`npm test` runs Chromium and then Firefox, with a separate report for each.

### 3. Important notes

- Create `.env` with `TEST_PORT=5055` before running.
- Rebuild the frontend after any UI change.
- The 4 Playwright failures are known application bugs, not test errors.
