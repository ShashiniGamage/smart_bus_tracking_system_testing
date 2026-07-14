# Testing Scope — Smart Bus Tracking System

## 1. Introduction
This document defines the scope of testing for the Smart Bus Tracking System. It identifies the functionalities and testing activities that will be included and excluded from the QA testing process.

## 2. In-Scope Testing
The following functionalities and areas are included in the testing scope.

### 2.1 Authentication and User Management
- Passenger registration.
- User login and logout.
- Invalid login handling.
- Role-based access for Passenger, Driver, and Administrator.
- Driver registration and approval status.

### 2.2 Passenger Functionalities
- View available routes and trip information.
- Search for bus routes and trips.
- Select a trip and boarding stop.
- Subscribe to a trip for tracking.
- Unsubscribe from a selected trip.
- View live bus location on a map.
- View estimated arrival time (ETA).
- Receive arrival, delay, and cancellation notifications.

### 2.3 Driver Functionalities
- Driver login.
- View registered bus, routes, and schedules.
- Register a bus.
- Submit routes for administrator approval.
- Create schedules for approved routes.
- Start, delay, cancel, and complete trips.
- Share GPS location using the driver's smartphone during active trips.
- Capture the driver's current location through the browser Geolocation API.
- Send GPS coordinates (latitude and longitude) to the backend server.

### 2.4 Administrator Functionalities
- Administrator login.
- View registered drivers.
- Approve or reject driver registrations.
- View submitted routes.
- Approve or reject submitted routes.
- Monitor active trips.
- View delayed and cancelled trip information.

### 2.5 GPS Tracking and ETA Testing
- Verify GPS location capture using the driver's smartphone.
- Verify browser Geolocation API functionality.
- Verify GPS coordinate transmission to the backend server.
- Verify real-time bus location updates.
- Verify ETA calculations using available GPS and route information.
- Verify timetable-based ETA when GPS data is unavailable or invalid.
- Verify GPS-based ETA resumes when valid location data becomes available again.
- Verify behavior when location permission is denied or device location services are disabled.

A dedicated external GPS tracking device is not required. GPS testing will use the driver's smartphone and its built-in location services.

### 2.6 Additional Testing Areas
- Functional Testing.
- Positive and Negative Testing.
- Boundary Value Analysis.
- Equivalence Partitioning.
- UI Testing.
- Usability Testing.
- Responsive Testing.
- Cross-Browser Testing.
- Compatibility Testing.
- Regression Testing.
- API Testing using Postman.
- Database Testing using MySQL.
- Selected Automation Testing using Playwright.

## 3. Out-of-Scope Testing
The following activities are excluded from the current QA testing scope:
- Security and penetration testing.
- Independent testing of external services beyond their integration with the application.
- Native Android and iOS application testing.
- Email and SMS notification testing, as these features are not implemented.
- Password reset functionality.
- Profile editing functionality.
- Bus, route, and schedule editing or deletion.
- Administrator management of buses.
- Creation of scheduled trips through the user interface.
- Testing with dedicated external GPS tracking hardware.

## 4. Testing Limitations
The following limitations may affect testing activities:
- GPS testing depends on the driver's smartphone, location permission, and device location services.
- GPS accuracy may vary depending on the device and surrounding environment.
- Real-time tracking may be affected by network connectivity.
- Map display and route-related features may depend on external services.
- Test results may vary depending on browser versions and testing environments.
- Some scenarios may require suitable test accounts and sample data.
- Physical smartphone availability may limit the number of devices used for compatibility testing.

## 5. Scope Management
Any changes to the testing scope should be reviewed and documented. New or modified requirements should be reflected in the related test scenarios, test cases, and Requirement Traceability Matrix (RTM).