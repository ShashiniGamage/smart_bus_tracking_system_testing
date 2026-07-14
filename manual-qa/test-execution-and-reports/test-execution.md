# Test Execution Summary — Smart Bus Tracking System

## 1. Purpose
Consolidates the execution status recorded across the six CSV test-case files in the manual QA archive. Counts are calculated from the current `Status` cells; no unrecorded execution is assumed.

## 2. Overall Execution Results

| Status | Count |
|---|---:|
| Pass | 201 |
| Fail | 4 |
| **Total test-case rows** | **205** |

**Execution progress:** 205/205 rows (100%) have a recognized execution status (`Pass`, `Fail`)  
**Pass rate among executed Pass/Fail rows:** 98.0% (201/205).

## 3. File-Level Results

| Test Case File | Total | Pass | Fail |
|---|---:|---:|---:|
| boundary-value-test-cases.csv | 10 | 9 | 1 |
| edge-test-cases.csv | 8 | 8 | 0 |
| equivalence-partition-test-cases.csv | 62 | 61 | 1 |
| negative-test-cases.csv | 54 | 52 | 2 |
| positive-test-cases.csv | 58 | 58 | 0 |
| security-test-cases.csv | 13 | 13 | 0 |

## 4. Defect Summary
There are **4 failed test-case rows** (`TC-BTS-005`, `TC-NEG-008`, `TC-NEG-010`, `TC-027`) mapped to **3 defect reports** (`BUG-001`, `BUG-002`, `BUG-003`) in `bug-reports/`.