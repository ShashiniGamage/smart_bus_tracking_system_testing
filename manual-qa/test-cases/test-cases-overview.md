# Test Case Overview — Smart Bus Tracking System

## 1. Introduction

This document provides an overview of the test cases prepared for the Smart Bus Tracking System. The test cases are designed to verify the system's functional behavior and ensure that the implemented features operate according to the expected requirements.

## 2. Purpose

The purpose of this document is to summarize the test case coverage and testing approach used to validate the Smart Bus Tracking System.

## 3. Testing Scope

The test cases cover the following system modules:

- Passenger Registration and Login
- Driver Registration and Login
- Administrator Login
- Role-Based Access Control
- Route Search and Route Management
- Bus Registration and Trip Scheduling
- Trip Selection and Subscription
- Driver Trip Management
- Live GPS Tracking
- ETA Calculation
- Arrival, Delay, and Cancellation Notifications
- Driver and Route Approval
- Input Validation

## 4. Test Case Categories

| No. | Test Case Category | Description |
|:---:|---|---|
| 1 | Positive Test Cases | Verify that system functions work correctly with valid inputs and expected conditions. |
| 2 | Negative Test Cases | Verify that the system handles invalid inputs and unsuccessful operations correctly. |
| 3 | Boundary Value Analysis (BVA) | Verify system behavior at and around the minimum and maximum input limits. |
| 4 | Equivalence Partitioning Analysis (EPA) | Verify representative values from valid and invalid input partitions. |
| 5 | Edge Case Test Cases | Verify system behavior under unusual or extreme conditions. |

## 5. Testing Approach

Black-box testing techniques are used to verify the system's functionality without examining the internal source code.

The testing approach includes:

- Functional testing
- Input validation
- Positive and negative testing
- Boundary value testing
- Equivalence partitioning
- Edge case testing
- Expected result verification

## 6. Test Case Execution

Test cases are executed manually using the Smart Bus Tracking System.

Each test case is evaluated based on its expected and actual results. The execution status is recorded as Pass or Fail, and defects are documented when the actual result differs from the expected result.

## 7. Summary

The test cases provide structured coverage of the major functional modules of the Smart Bus Tracking System. This document serves as a high-level overview, while detailed test case IDs, test steps, test data, expected results, and execution details are maintained in the corresponding CSV file.

## 8. Test Case Files

The detailed test cases are maintained in separate CSV files according to their testing categories.

| No. | Test Case Category | File |
|:---:|---|---|
| 1 | Positive Test Cases | [positive-test-cases.csv](.manual-qa/test-cases/positive-test-cases.csv) |
| 2 | Negative Test Cases | [negative-test-cases.csv](.manual-qa/test-cases/negative-test-cases.csv) |
| 3 | Boundary Value Analysis (BVA) | [Boundary-value-test-cases.csv](.manual-qa/test-cases/Boundary-value-test-cases.csv) |
| 4 | Equivalence Partitioning Analysis (EPA) | [equivalence-partition-test-cases.csv](.manual-qa/test-cases/equivalence-partition-test-cases.csv) |
| 5 | Edge Case Testing | [Edge Case Testing.csv](.manual-qa/test-cases/Edge%20Case%20Testing.csv) |
| 6 | Security Test Cases | [security-test-case.csv](.manual-qa/test-cases/security-test-case.csv) |
