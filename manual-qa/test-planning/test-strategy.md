# Test Strategy — Smart Bus Tracking System

## 1. Introduction
This document describes the overall testing strategy for the Smart Bus Tracking System. It defines the testing methods, techniques, tools, and approaches that will be used to evaluate the quality and reliability of the application.

## 2. Testing Objectives
The main objectives of this testing strategy are:
- Verify that application features work according to documented requirements.
- Identify and document defects.
- Validate the interaction between the frontend, backend, and database.
- Verify GPS tracking, ETA calculations, and real-time updates.
- Evaluate application usability and compatibility.
- Maintain reliable and traceable test results.

## 3. Testing Levels
The following testing levels will be considered:

| Testing Level | Description |
| :--- | :--- |
| Unit Testing | Verify individual functions or components where applicable. |
| Integration Testing | Verify communication between frontend, backend, database, and external services. |
| System Testing | Test the complete application against its requirements. |
| Acceptance Testing | Evaluate whether the application meets its intended user and business needs. |

## 4. Testing Types and Techniques

### 4.1 Functional Testing
Verify the main functionalities of Passenger, Driver, and Administrator roles.

### 4.2 Positive Testing
Verify system behaviour when valid inputs and expected actions are provided.

### 4.3 Negative Testing
Verify how the application handles invalid inputs, incorrect actions, and unexpected conditions.

### 4.4 Boundary Value Analysis (BVA)
Test values at, below, and above defined input boundaries.

### 4.5 Equivalence Partitioning
Divide input data into valid and invalid groups and select representative test values.

### 4.6 Regression Testing
Re-test previously working functionalities after changes or bug fixes.

### 4.7 UI and Usability Testing
Verify interface elements, navigation, readability, and ease of use.

### 4.8 Compatibility Testing
Check application behaviour across supported browsers and different screen sizes.

## 5. Manual Testing Strategy
Manual testing will be the primary testing approach.
The following activities will be performed:
- Review functional and non-functional requirements.
- Identify test scenarios.
- Prepare detailed test cases.
- Execute test cases using valid and invalid test data.
- Record actual results and compare them with expected results.
- Report defects with reproduction steps and evidence.
- Prepare test execution summaries.

## 6. Automation Testing Strategy
Playwright with JavaScript will be used to automate selected test cases.
The automation strategy includes:
- Automating important and repeatable user workflows.
- Testing selected login and navigation functionalities.
- Running regression tests after application changes.
- Using reusable page objects and test utilities where appropriate.
- Generating HTML test reports.

## 7. API Testing Strategy
Postman will be used to verify backend API functionality.
The following areas will be tested:
- HTTP methods and endpoints.
- Request parameters and request bodies.
- Response status codes.
- Response data and structure.
- Valid and invalid requests.
- Authentication and role-based access behaviour.

## 8. Database Testing Strategy
MySQL will be used to verify database-related functionality.
Testing activities include:
- Verify that records are stored correctly.
- Check data retrieval and updates.
- Verify relationships between related records.
- Check data consistency after important operations.
- Validate trip, route, user, and subscription records.

## 9. GPS Tracking and ETA Testing Strategy

### Smartphone-Based GPS Testing
- Verify that the system captures the driver's current location through the browser Geolocation API on a smartphone.
- Verify that GPS coordinates (latitude and longitude) are sent to the backend during an active trip.
- Verify that location updates are reflected in the passenger tracking interface.
- Verify the system behavior when location permission is denied or smartphone location services are disabled.
- Verify that timetable-based ETA is used when valid GPS data is unavailable.
- Verify that GPS-based ETA resumes when valid location data becomes available again.

GPS testing will use the driver's smartphone and its built-in location services. A separate external GPS tracking device will not be used.
### Testing Activities
- Configure virtual users and API requests.
- Validate responses and analyze results.
- Record response times and error rates.

## 10. Defect Management Strategy
Identified defects will be documented and tracked using structured bug reports.
Each defect will include:
- Bug ID.
- Title and description.
- Steps to Reproduce.
- Expected result.
- Actual result.
- Severity and priority.
- Current status.
- Supporting evidence.

## 11. Test Evidence and Reporting
Testing evidence will be maintained to support test results.
Evidence may include:
- Screenshots.
- API request and response details.
- Database query results.
- Playwright HTML reports.
- Test execution records.