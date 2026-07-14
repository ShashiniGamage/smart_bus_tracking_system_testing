# Functional Requirements — Smart Bus Tracking System

## 1. Introduction

This document describes the functional requirements of the **Smart Bus Tracking System**. Each requirement is assigned a unique Requirement ID (`FR-ID`) to support requirement traceability, test scenario preparation, test case design, and test execution.

---

## 2. Authentication and User Management

| Requirement ID | Functional Requirement |
| :--- | :--- |
| `FR-001` | The system shall allow passengers to register an account using a valid email address (maximum 254 characters) and a password containing a minimum of 8 characters. |
| `FR-002` | The system shall allow registered users to log in using valid credentials. |
| `FR-003` | The system shall validate login credentials and display an appropriate error message for invalid credentials. |
| `FR-004` | The system shall provide separate access based on user roles, including Passenger, Driver, and Administrator. |
| `FR-005` | The system shall allow registered drivers to submit their registration details for administrator approval. |

---

## 3. Passenger Functional Requirements

| Requirement ID | Functional Requirement |
| :--- | :--- |
| `FR-006` | The system shall allow passengers to access available bus routes and trip information. |
| `FR-007` | The system shall allow passengers to search for available bus routes or trips. |
| `FR-008` | The system shall allow passengers to select a trip. |
| `FR-009` | The system shall allow passengers to select their preferred boarding stop. |
| `FR-010` | The system shall allow passengers to subscribe to a selected trip for tracking. |
| `FR-011` | The system shall display the selected bus location on a live map. |
| `FR-012` | The system shall display the estimated arrival time (ETA) for the selected boarding stop. |
| `FR-013` | The system shall provide passengers with relevant trip notifications, including arrival, delay, and cancellation updates. |

---

## 4. Driver Functional Requirements

| Requirement ID | Functional Requirement |
| :--- | :--- |
| `FR-014` | The system shall allow registered drivers to log in using valid credentials. |
| `FR-015` | The system shall allow drivers to access their assigned bus and route information. |
| `FR-016` | The system shall allow drivers to start a trip. |
| `FR-017` | The system shall allow drivers to share their current GPS location using the browser Geolocation API on their smartphones during an active trip. |
| `FR-018` | The system shall update bus location information when new GPS coordinates are received. |
| `FR-019` | The system shall allow drivers to report trip delays. |
| `FR-020` | The system shall allow drivers to cancel an active trip. |
| `FR-021` | The system shall allow drivers to complete and end a trip. |

---

## 5. Administrator Functional Requirements

| Requirement ID | Functional Requirement |
| :--- | :--- |
| `FR-022` | The system shall allow administrators to log in through the administrator login page. |
| `FR-023` | The system shall allow administrators to view registered driver details. |
| `FR-024` | The system shall allow administrators to approve or reject driver registrations. |
| `FR-025` | The system shall allow administrators to view submitted route information. |
| `FR-026` | The system shall allow administrators to approve or reject submitted routes. |
| `FR-027` | The system shall allow administrators to monitor active trips. |

---

## 6. GPS Tracking and ETA Functional Requirements

| Requirement ID | Functional Requirement |
| :--- | :--- |
| `FR-028` | The system shall receive GPS coordinates (latitude and longitude) captured through the driver's smartphone using the browser Geolocation API during an active trip. |
| `FR-029` | The system shall provide real-time bus location updates to passengers through the tracking interface. |
| `FR-030` | The system shall calculate estimated arrival times using available bus location and route information. |
| `FR-031` | The system shall use timetable-based ETA information when live GPS location data is unavailable. |
| `FR-032` | The system shall resume GPS-based ETA updates when valid GPS location data becomes available again. |

---

## 7. Notification Functional Requirements

| Requirement ID | Functional Requirement |
| :--- | :--- |
| `FR-033` | The system shall notify passengers when the bus is approaching their selected boarding stop. |
| `FR-034` | The system shall provide an arrival notification when the bus is two stops away from the selected boarding stop. |
| `FR-035` | The system shall provide an additional arrival notification when the bus is one stop away from the selected boarding stop. |
| `FR-036` | The system shall notify passengers about relevant trip delays and cancellations. |

---

## 8. Trip Management Functional Requirements

| Requirement ID | Functional Requirement |
| :--- | :--- |
| `FR-037` | The system shall maintain trip information for passenger tracking and administrator monitoring. |
| `FR-038` | The system shall update trip status when a driver starts, delays, cancels, or completes a trip. |
| `FR-039` | The system shall provide updated trip information to relevant users. |