# Test Environment — Smart Bus Tracking System

## 1. Introduction
This document describes the environment used for testing the Smart Bus Tracking System.

## 2. Application Environment
| Item | Details |
| --- | --- |
| Application Type | Web-Based Application |
| Frontend | React.js with Vite |
| Styling | Tailwind CSS |
| Backend | Node.js with Express.js |
| Database | MySQL |
| Real-Time Communication | Socket.IO |
| Map Technology | React Leaflet with OpenStreetMap |
| Routing Service | OSRM |
| Application URL | `http://localhost:3000` |

## 3. Testing Tools
| Tool | Purpose |
| --- | --- |
| Visual Studio Code | Code and test documentation management |
| Google Chrome | Web application testing |
| Postman | API testing |
| MySQL | Database testing |
| Git and GitHub | Version control and test documentation storage |
| Playwright | Selected browser automation testing |

## 4. Supported Browsers
The application is intended to support the following modern browsers:
- Google Chrome
- Mozilla Firefox
- Microsoft Edge

## 5. Supported Devices
- Desktop computers
- Laptops
- Tablets
- Smartphones

## 6. Network and GPS Requirements
- An internet connection is required for services such as OpenStreetMap tiles and OSRM routing.
- Driver GPS testing requires a compatible smartphone browser.
- Browser location permission must be granted for live GPS tracking.
- GPS-unavailable behaviour will also be checked.

## 7. Test Data
Test data will include:
- Passenger account details
- Driver account details
- Administrator account details
- Bus and route information
- Trip information
- Boarding stop details
- GPS coordinates
- Valid and invalid input values