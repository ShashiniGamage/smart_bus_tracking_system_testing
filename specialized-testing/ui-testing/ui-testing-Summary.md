# UI Testing Summary — Smart Bus Tracking System

## Overview
UI testing covered navigation, authentication, role-based access, route search, live map and ETA, driver and admin screens, profile, responsive layout and static pages.

**Environment:** Web app, Chromium, local test database

## Test Execution

| Metric | Count |
|---|---|
| Test scenarios | 13 |
| Test cases | 47 |
| Passed | 34 (72.3%) |
| Failed | 11 (23.4%) |
| Blocked | 2 (4.3%) |
| Bugs reported | 11 |

## Bugs by Severity

| Severity | Count |
|---|---|
| High | 1 |
| Medium | 6 |
| Low | 4 |

## Bug List

| Bug ID | Test Case | Severity | Title |
|---|---|---|---|
| BUG-UI-009 | UITC-045 | High | Contact form shows success but sends nothing |
| BUG-UI-002 | UITC-010 | Medium | Form allows 6-7 character passwords but server requires exactly 8 |
| BUG-002 | UITC-011 | Medium | Alphabetic phone number is accepted at registration |
| BUG-001 | UITC-012 | Medium | Numeric-only name is accepted at registration |
| BUG-UI-006 | UITC-033 | Medium | Blank or zero delay time is accepted |
| BUG-BUS-001 | UITC-035 | Medium | Bus registration accepts negative and zero capacity |
| BUG-UI-007 | UITC-042 | Medium | No profile view or edit screen |
| BUG-UI-001 | UITC-003 | Low | Logout from dashboard lands on Login page instead of Home |
| BUG-UI-003 | UITC-020 | Low | Spaces-only route search gives no validation message |
| BUG-UI-010 | UITC-046 | Low | Social links are dead and Driver Registration link opens Passenger form |
| BUG-UI-011 | UITC-047 | Low | Inconsistent address and reply time; duplicated word on Privacy page |

All bugs are in **New** status.

## Blocked Test Cases

| Test Case | Reason |
|---|---|
| UITC-026 | Guest search fails on /live (see UITC-024) |
| UITC-044 | Only Chromium was available; Firefox, Edge and Safari were not tested |

## Open Items
- UITC-024 failed but has no bug report.
- BUG-UI-003 is linked to UITC-020, which passed and does not cover spaces-only search.
- UIS-011 (Typography & Media) has no test cases.
- UITC-020 is marked Pass, but its actual result says the disabled state of passed stops was not observed.

## Recommendations
1. Fix the Contact form so that messages are actually sent.
2. Add consistent validation for name, phone, password, delay time and bus capacity.
3. Add a profile view and edit screen.
4. Report and fix the guest search failure, then re-run UITC-026.
5. Run cross-browser tests on Firefox, Edge