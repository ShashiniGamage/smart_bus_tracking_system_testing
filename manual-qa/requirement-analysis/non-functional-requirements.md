# Non-Functional Requirements — Smart Bus Tracking System

## 1. Introduction

This document describes the non-functional requirements of the **Smart Bus Tracking System**. These requirements define the expected quality, performance, usability, reliability, compatibility, responsiveness, availability, and data integrity of the application.

---

## 2. Performance Requirements

- The application should load pages within a reasonable time under normal network conditions.
- The system should process user actions without unnecessary delays.
- GPS location updates should be displayed to passengers as quickly as possible.
- The system should calculate and display updated ETA information when valid location data is available.

---

## 3. Usability Requirements

- The application should provide a simple and user-friendly interface.
- Navigation and important functions should be easy to understand.
- Error messages should clearly explain invalid inputs or failed actions.
- Passengers, drivers, and administrators should be able to identify the functions relevant to their roles.

---

## 4. Reliability Requirements

- The application should handle temporary GPS connection interruptions without crashing.
- The system should use timetable-based ETA when valid GPS information is unavailable, if this fallback is supported by the implementation.
- The application should display updated trip information when new data is received.
- The system should avoid displaying outdated location information as current information.

### GPS Availability and Device Compatibility

- The system should support GPS location access through the browser Geolocation API on compatible smartphones.
- GPS functionality should work when the driver grants location permission and the device's location services are enabled.
- The system should handle GPS unavailability or denied location permission without causing application failure.
- The system should use timetable-based ETA information when valid GPS location data is unavailable.

---

## 5. Compatibility Requirements

- The web application should support modern versions of commonly used browsers, including Google Chrome, Mozilla Firefox, Microsoft Edge, and Safari.
- The application should work on supported desktop and mobile browsers.
- The application should maintain its main functionality across supported browsers.

---

## 6. Responsiveness Requirements

- The user interface should adapt to desktop, tablet, and mobile screen sizes.
- Text, buttons, forms, tables, and navigation elements should remain usable on smaller screens.
- Users should be able to access the main application functions without horizontal scrolling where reasonably possible.

---

## 7. Availability Requirements

- Users should be able to access the application when the server and required services are running.
- The application should display an appropriate message when the server or required services are unavailable.
- Temporary network interruptions should not cause the application to crash.

---

## 8. Data Integrity Requirements

- The system should store user, bus, route, and trip information accurately.
- Required fields should be validated before data is submitted.
- Trip status and location information should be updated consistently.
- The application should prevent incomplete or invalid information from being saved where validation is implemented.