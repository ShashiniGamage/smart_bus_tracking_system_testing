# Risk Analysis — Smart Bus Tracking System

## 1. Introduction
This document identifies potential risks that may affect the functionality, reliability, and testing of the Smart Bus Tracking System. It also describes the possible impact of each risk and the actions that can be taken to reduce or manage them.

## 2. Identified Risks

| Risk ID | Risk Description | Possible Impact | Likelihood | Priority |
| :--- | :--- | :--- | :--- | :--- |
| RSK-001 | GPS signals may become unavailable or inaccurate during a trip. | Bus location and ETA information may become inaccurate. | Medium | 🔴 High |
| RSK-002 | Network interruptions may affect real-time communication. | Passengers may not receive the latest bus location or trip updates. | High | 🔴 High |
| RSK-003 | Incorrect route or stop information may be stored in the system. | Passengers may receive incorrect route details or ETA information. | Medium | 🔴 High |
| RSK-004 | ETA calculations may produce inaccurate arrival times. | Passengers may make travel decisions based on incorrect ETA information. | Medium | 🔴 High |
| RSK-005 | Browser notification permission may be denied by passengers. | Passengers may not receive browser notifications. | Medium | 🟡 Medium |
| RSK-006 | External services such as OSRM or map tile providers may become unavailable. | Map display or route-related functionality may not work correctly. | Medium | 🔴 High |
| RSK-007 | Real-time updates may not be delivered correctly through Socket.IO. | Passengers and administrators may see outdated trip information. | Medium | 🔴 High |
| RSK-008 | Differences between browsers and screen sizes may affect the user interface. | Some users may experience display or usability problems. | Medium | 🟡 Medium |
| RSK-009 | Incomplete or incorrect test data may affect test execution. | Test results may be unreliable or difficult to reproduce. | Medium | 🟡 Medium |
| RSK-010 | Test environment or database configuration problems may interrupt testing. | Test execution may be delayed or test results may be affected. | Medium | 🟡 Medium |
| RSK-011 | Driver's smartphone may not provide GPS location because location permission is denied or device location services are disabled. | Live bus tracking and ETA updates may become unavailable during the trip. | Medium | 🔴 High |

## 3. Risk Mitigation Actions

| Risk ID | Mitigation Action |
| :--- | :--- |
| RSK-001 | Test GPS tracking with valid, invalid, inaccurate, and unavailable location data. |
| RSK-002 | Test the application under normal, slow, and interrupted network conditions. |
| RSK-003 | Verify route, stop, and trip information before executing related test cases. |
| RSK-004 | Compare displayed ETA values with expected results using suitable test data. |
| RSK-005 | Test notification behaviour when browser permission is granted and denied. |
| RSK-006 | Verify map and route functionality and record failures caused by unavailable external services. |
| RSK-007 | Test real-time location and trip status updates between connected users. |
| RSK-008 | Perform cross-browser and responsive testing on supported browsers and screen sizes. |
| RSK-009 | Prepare and verify valid, invalid, and boundary test data before execution. |
| RSK-010 | Verify the application, database connection, and test environment before starting test execution. |
| RSK-011 | Verify location permission handling and test timetable-based ETA fallback when GPS data is unavailable. |

## 4. Risk Priority
Risk priority is determined by considering the likelihood of a risk occurring and its possible impact on the system or testing process.
- 🔴 **High:** Requires careful attention and appropriate testing.
- 🟡 **Medium:** Should be monitored and tested where applicable.
- 🟢 **Minor:** Can be monitored with lower priority.