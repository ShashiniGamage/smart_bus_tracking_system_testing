# Test Scenario Overview — Smart Bus Tracking System

## 1. Introduction

This document provides a high-level overview of the test scenarios prepared for the Smart Bus Tracking System.

All test scenarios are consolidated into a single CSV file, covering multiple testing categories and their corresponding scenario details.

## 2. Purpose

The purpose of this document is to summarize the testing scope, test scenario categories, and testing approach used to verify the functional behavior of the Smart Bus Tracking System.

## 3. Testing Scope

The test scenarios cover the following functional modules:

- Passenger Registration and Login
- Driver Registration and Login
- Administrator Login
- Role-Based Access Control
- Route Search and Route Management
- Bus Registration and Trip Scheduling
- Trip Selection and Subscription
- Driver Trip Management
- Live GPS Tracking
- ETA Calculation and Timetable-Based Fallback
- Arrival, Delay, and Cancellation Notifications
- Driver and Route Approval
- GPS Data Validation

## 4. Test Scenario Categories

The consolidated test scenario file includes the following testing categories:

| No. | Test Scenario Category | Description |
|:---:|---|---|
| 1 | Positive Test Scenarios | Verify that the system performs expected operations successfully using valid inputs and appropriate conditions. |
| 2 | Negative Test Scenarios | Verify that the system correctly handles invalid inputs, unauthorized operations, and unsuccessful conditions. |
| 3 | Boundary Value Analysis (BVA) | Verify system behavior at minimum and maximum input limits, including values just below and above the defined boundaries. |
| 4 | Equivalence Partitioning (EP) | Divide input data into valid and invalid partitions and verify representative values from each partition. |
| 5 | Edge Case Testing | Verify system behavior under unusual, extreme, or less common conditions that may produce unexpected results. |

## 5. Testing Approach

Black-box testing techniques are used to verify the functional behavior of the Smart Bus Tracking System.

The testing approach includes:

- Valid and invalid input validation
- Successful and unsuccessful operation verification
- Boundary condition testing
- Equivalence partition testing
- Edge case and unusual condition testing

These techniques help improve test coverage and identify potential defects in the system.

## 6. Summary

The test scenarios cover the main functional modules of the Smart Bus Tracking System using positive, negative, boundary value, equivalence partitioning and edge case testing. Detailed scenario IDs, descriptions, test conditions and expected results are maintained in the CSV file.

## 7. Test Scenario File

The complete test scenarios are available in the following CSV file:

[View Complete Test Scenarios (CSV)](test-scenarios.csv)