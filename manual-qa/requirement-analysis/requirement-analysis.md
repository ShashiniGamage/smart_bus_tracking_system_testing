# Requirement Analysis — Smart Bus Tracking System

## 1. Project Overview

| Attribute | Details |
| :--- | :--- |
| **Project Name** | Smart Bus Tracking System |
| **Project Type** | Web-Based Application |
| **Project Purpose** | Provide bus route information, live bus tracking, estimated arrival times (ETA), and trip management facilities |

The **Smart Bus Tracking System** is designed to improve access to public transportation information by providing dedicated features and workflows for **Passengers**, **Drivers**, and **Administrators**.

The system allows passengers to access bus information and track buses, while drivers manage their trips and administrators handle system operations.

---

## 2. Project Objectives

- Allow passengers to search for available bus routes and trips.
- Provide live bus location tracking.
- Display estimated arrival times (ETA).
- Notify passengers about bus arrivals, delays, and trip updates.
- Allow drivers to manage their assigned buses and trips.
- Allow administrators to manage driver registrations, routes, and bus operations.

---

## 3. Application Overview

The application supports three primary user roles, each with different responsibilities and functionalities.

### 3.1 Passenger

Passengers can:

- Register and log in.
- View available routes and schedules.
- Search for buses and trips.
- Select a trip and boarding stop.
- Subscribe to a selected trip.
- Track bus locations on a live map.
- View estimated arrival times.
- Receive arrival, delay, and trip-related notifications.

### 3.2 Driver

Drivers can:

- Register and log in.
- Register bus information.
- Manage available route and stop information.
- Manage bus schedules.
- Start and manage trips.
- Share GPS location updates.
- Report trip delays.
- Cancel or complete trips.

### 3.3 Administrator

Administrators can:

- Log in through the administrator login page.
- View registered drivers.
- Approve or reject driver registrations.
- View and manage submitted routes.
- Approve or reject routes.
- Monitor active trips.
- View available trip incident information.

---

## 4. Main System Modules

| Module | Description |
| :--- | :--- |
| **Authentication** | User registration, login, and role-based access |
| **Passenger Management** | Route search, trip subscriptions, and live tracking |
| **Driver Management** | Bus information and trip management |
| **Admin Management** | Driver approvals, route approvals, and trip monitoring |
| **GPS Tracking** | Receiving and updating bus location information |
| **ETA Calculation** | Calculating estimated bus arrival times |
| **Notifications** | Providing arrival, delay, and trip updates |
| **Database** | Storing application, user, route, and trip information |
| **Real-Time Communication** | Providing live updates using Socket.IO |

---

## 5. Technology Stack

| Layer | Technology |
| :--- | :--- |
| **Frontend** | React.js |
| **Build Tool** | Vite |
| **Styling** | Tailwind CSS |
| **Backend** | Node.js |
| **Backend Framework** | Express.js |
| **Database** | MySQL |
| **Real-Time Communication** | Socket.IO |
| **Map Integration** | React Leaflet |
| **Map Data** | OpenStreetMap |
| **Route Calculation** | OSRM |
| **Authentication** | JWT |
| **Password Hashing** | bcryptjs |

### GPS Location Source

The system uses the driver's smartphone as the GPS data source. The driver's current location is captured through the browser Geolocation API using the smartphone's built-in location services.

The captured GPS coordinates (latitude and longitude) are sent to the backend server for real-time bus tracking and ETA calculation.

A dedicated external GPS tracking device is not used in this project because separate GPS hardware resources are not available.

---

## 6. QA Testing Objectives

The main objectives of testing this application are to:

- Verify that the implemented features work according to their expected behavior.
- Identify functional defects and input validation issues.
- Verify authentication and role-based access.
- Validate GPS location updates and ETA calculations.
- Verify passenger arrival, delay, and trip notifications.
- Test API responses and database operations.
- Evaluate the user interface and responsive behavior.
- Verify that existing functionality continues to work after application changes.
- Identify and document defects with appropriate evidence.

---

## 7. Testing Approach

The application will be evaluated using the following testing activities:

- Manual Functional Testing
- Positive and Negative Testing
- Boundary Value Analysis
- Equivalence Partitioning
- UI and Usability Testing
- Responsive and Cross-Browser Testing
- API Testing
- Database Testing
- Regression Testing
- Playwright Automation Testing

---

## 8. Test Basis

The following materials will be used as the basis for testing:

- Smart Bus Tracking System source code
- Frontend pages and components
- Backend API routes and controllers
- Database schema
- Existing project documentation
- Implemented application features and expected behavior

---

## 9. Expected QA Deliverables

The expected QA deliverables include:

- Requirement Analysis Document
- Functional and Non-Functional Requirements
- Test Plan and Test Strategy
- Requirement Traceability Matrix (RTM)
- Test Scenarios and Test Cases
- Bug Reports
- Test Execution Results
- API Testing Evidence
- Database Testing Evidence
- Automation Test Scripts
- Test Evidence and Screenshots
- Final Test Summary Report