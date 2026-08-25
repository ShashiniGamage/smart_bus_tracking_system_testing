# Specialized Testing – Smart Bus Tracking System

This folder contains the specialized testing work done on the Smart Bus Tracking System: compatibility, cross-browser, responsive, UI and usability testing. Each folder holds its test scenarios, test cases and a summary report.

## Folder Structure

```
specialized-testing/
├── README.md
├── compatibility-testing/
├── cross browser-testing/
├── responsive-testing/
├── ui-testing/
└── usability-testing/
```

## Folder Details

### [compatibility-testing](compatibility-testing/)
Checks that the system works correctly across operating systems (Windows, Android), browsers, devices and screen resolutions.

- `compatibility-testing-scenarios.csv` – test scenarios
- `compatibility-test-case.csv` – test cases and results
- `compatibility-summary.md` – summary report

### [cross-browser-testing](cross-browser-testing/)
Checks that features and layouts behave consistently in Google Chrome, Mozilla Firefox and Microsoft Edge.

- `cross-browser-testing-scenarios.csv` – test scenarios
- `cross-browser-test-case.csv` – test cases and results
- `cross-browser-testing-summary.md` – summary report

### [responsive-testing](responsive-testing/)
Checks that the interface adapts to mobile, tablet and desktop screen sizes (360×800 to 1920×1080).

- `responsive-test-scenarios.csv` – test scenarios
- `responsive-test-cases.csv` – test cases and results
- `responsive-summary.md` – summary report

### [ui-testing](ui-testing/)
Checks navigation, forms, validation, role-based access, dashboards, live map and static pages.

- `ui-test-scenarios.csv` – test scenarios
- `ui-test-cases.csv` – test cases and results
- `bug.csv` – bug reports
- `bug-photos/` – screenshots used as bug evidence
- `ui-testing-Summary.md` – summary report

### [usability-testing](usability-testing/)
Checks how easily users can understand and complete their tasks in the system.

- `usability-test-scenarios.csv` – test scenarios
- `usability-test-cases.csv` – test cases and results
- `usability-bug-report.csv` – usability bug reports
- `screenshots-usability/` – supporting screenshots
- `usability-testing-summary.md` – summary report

## Results Overview

| Testing Type | Test Cases | Passed | Failed | Other | Bugs Reported |
|---|---:|---:|---:|---|---:|
| Compatibility | 20 | 20 | 0 | – | 0 |
| Cross-Browser | 20 | 20 | 0 | – | 0 |
| Responsive | 50 | 50 | 0 | – | 0 |
| UI | 47 | 34 | 11 | 2 Blocked | 11 |
| Usability | 31 | 18 | 9 | 2 Partial, 2 Not Tested | 8 |
| **Total** | **168** | **142** | **20** | **6** | **19** |
