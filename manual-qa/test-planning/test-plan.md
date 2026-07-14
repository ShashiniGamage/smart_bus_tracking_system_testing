# Test Plan — Smart Bus Tracking System

## 1. Introduction
This document defines the testing plan for the Smart Bus Tracking System. It describes the testing objectives, scope, approach, resources, environment, and expected deliverables.
The purpose of this test plan is to organize testing activities and ensure that the system is evaluated systematically.

## 2. Testing Objectives
The main objectives of testing are:
- Verify that the system functions according to its documented requirements.
- Identify defects and report them clearly.
- Verify passenger, driver, and administrator functionalities.
- Evaluate GPS tracking and ETA calculations.
- Verify real-time location updates and trip notifications.
- Check the user interface across different browsers and screen sizes.
- Verify that the application handles invalid inputs and unexpected situations appropriately.
- Maintain clear testing records and evidence.

## 3. Testing Approach
Testing will be performed using a combination of manual and automated testing techniques.

### 3.1 Manual Testing
Manual testing will be performed to verify the application's functionality and user experience.
Activities include:
- Requirement analysis.
- Test scenario preparation.
- Test case design.
- Positive and negative testing.
- Boundary Value Analysis (BVA).
- Equivalence Partitioning.
- UI and usability testing.
- Cross-browser and responsive testing.
- Bug reporting and test execution.

### 3.2 Automation Testing
Playwright with JavaScript will be used for selected automated test cases.
Automation activities include:
- Automating important user workflows.
- Validating key application functionalities.
- Executing regression test cases.
- Generating test execution reports.

## 4. Test Environment
Testing will be conducted using the following environment:

| Component | Testing Environment |
| :--- | :--- |
| Operating System | Windows 10 |
| Frontend | React.js and Vite |
| Backend | Node.js and Express.js |
| Database | MySQL |
| API Testing Tool | Postman |
| Automation Tool | Playwright with JavaScript |
| Code Editor | Visual Studio Code |
| Browsers | Google Chrome, Mozilla Firefox, Microsoft Edge |
| Application Type | Web-based application |

### GPS Testing Environment
- Driver GPS testing will be performed using a smartphone with location services enabled.
- The browser Geolocation API will be used to capture the driver's current location.
- GPS testing will require browser location permission.
- GPS unavailability and denied location permission scenarios will also be tested.
- A dedicated external GPS tracking device is not required for testing.

## 5. Test Deliverables
The following deliverables will be prepared:
- Requirement Analysis Document.
- Functional Requirements Document.
- Non-Functional Requirements Document.
- Risk Analysis Document.
- Test Plan and Test Strategy.
- Test Scenarios and Test Cases.
- Requirement Traceability Matrix (RTM).
- Bug Reports.
- Test Execution Records.
- Test Evidence and Screenshots.
- Final Test Summary Report.
- Playwright Automation Test Scripts and Reports.

## 6. Defect Reporting
Identified defects will be documented with the following information:
- Bug ID.
- Bug Title.
- Description.
- Steps to Reproduce.
- Expected Result.
- Actual Result.
- Severity.
- Priority.
- Status.
- Supporting Evidence.

## 7. Test Completion Criteria
Testing will be considered complete when:
- Planned test cases have been executed or their pending status documented.
- Identified defects have been recorded.
- Test execution results have been documented.
- Available test evidence has been collected.
- A final test summary report has been prepared.