const { test, expect } = require('@playwright/test');
const mysql = require('mysql2/promise');

let db;

test.beforeAll(async () => {
  db = await mysql.createConnection({
    host: '127.0.0.1',
    port: Number(process.env.DB_PORT || 3306),
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_NAME || 'lankabus_test_db',
  });
});

// Every test is rolled back, so no data is saved.
test.beforeEach(async () => { await db.query('START TRANSACTION'); });
test.afterEach(async () => { await db.query('ROLLBACK'); });
test.afterAll(async () => { await db?.end(); });

// Runs the setup statements one by one, then returns the rows of the JOIN query.
async function joinResult(setup, query) {
  for (const statement of setup.split(';').map((s) => s.trim()).filter(Boolean)) {
    await db.query(statement);
  }
  const [rows] = await db.query(query);
  return rows;
}

test("DBTC-016 Active trip shows bus, route and driver details", async () => {
  const rows = await joinResult(`
INSERT INTO Users(name,email,password,role) VALUES('Join16','join16@test.lk','x','driver');
SET @join16 = LAST_INSERT_ID();
INSERT INTO Buses(bus_number,driver_id) VALUES('J-16',@join16);
SET @bus = LAST_INSERT_ID();
INSERT INTO Routes(driver_id,from_location,to_location,route_name,status) VALUES(@join16,'Join Town A','Join Town B','Join Route 16','approved');
SET @r = LAST_INSERT_ID();
INSERT INTO Trips(route_id,driver_id,bus_id,status) VALUES(@r,@join16,@bus,'active');
SET @t = LAST_INSERT_ID();
  `, `
SELECT b.bus_number, r.route_name, u.name AS driver_name
FROM Trips t
INNER JOIN Buses b ON b.id = t.bus_id
INNER JOIN Routes r ON r.id = t.route_id
INNER JOIN Users u ON u.id = t.driver_id
WHERE t.id = @t
  `);
  expect(rows).toEqual([{"bus_number": "J-16", "route_name": "Join Route 16", "driver_name": "Join16"}]);
});

test("DBTC-017 Route stops are listed in the correct order", async () => {
  const rows = await joinResult(`
INSERT INTO Routes(driver_id,from_location,to_location,route_name,status) VALUES(NULL,'Join Town A','Join Town B','Join Route 17','approved');
SET @r = LAST_INSERT_ID();
INSERT INTO Route_Stops(route_id,stop_name,stop_order,offset_minutes) VALUES(@r,'Stop2',2,30);
INSERT INTO Route_Stops(route_id,stop_name,stop_order,offset_minutes) VALUES(@r,'Stop1',1,0);
  `, `
SELECT r.route_name, s.stop_name
FROM Routes r
INNER JOIN Route_Stops s ON s.route_id = r.id
WHERE r.id = @r
ORDER BY s.stop_order
  `);
  expect(rows).toEqual([{"route_name": "Join Route 17", "stop_name": "Stop1"}, {"route_name": "Join Route 17", "stop_name": "Stop2"}]);
});

test("DBTC-018 Driver without a bus is still listed", async () => {
  const rows = await joinResult(`
INSERT INTO Users(name,email,password,role) VALUES('Join18','join18@test.lk','x','driver');
SET @join18 = LAST_INSERT_ID();
  `, `
SELECT u.name, b.bus_number
FROM Users u
LEFT JOIN Buses b ON b.driver_id = u.id
WHERE u.id = @join18
  `);
  expect(rows).toEqual([{"name": "Join18", "bus_number": null}]);
});

test("DBTC-019 Passenger search returns only approved routes", async () => {
  const rows = await joinResult(`
INSERT INTO Routes(driver_id,from_location,to_location,route_name,status) VALUES(NULL,'Join Town A','Join Town B','Join Route 19 Approved','approved');
SET @ra = LAST_INSERT_ID();
INSERT INTO Trips(route_id,driver_id,bus_id,status) VALUES(@ra,NULL,NULL,'active');
SET @t1 = LAST_INSERT_ID();
INSERT INTO Routes(driver_id,from_location,to_location,route_name,status) VALUES(NULL,'Join Town A','Join Town B','Join Route 19 Pending','pending');
SET @rp = LAST_INSERT_ID();
INSERT INTO Trips(route_id,driver_id,bus_id,status) VALUES(@rp,NULL,NULL,'active');
SET @t2 = LAST_INSERT_ID();
  `, `
SELECT r.route_name
FROM Routes r
INNER JOIN Trips t ON t.route_id = r.id
WHERE r.status = 'approved' AND r.id IN (@ra, @rp)
  `);
  expect(rows).toEqual([{"route_name": "Join Route 19 Approved"}]);
});

test("DBTC-020 Subscription shows passenger, route and boarding stop", async () => {
  const rows = await joinResult(`
INSERT INTO Users(name,email,password,role) VALUES('Join20','join20@test.lk','x','passenger');
SET @join20 = LAST_INSERT_ID();
INSERT INTO Routes(driver_id,from_location,to_location,route_name,status) VALUES(NULL,'Join Town A','Join Town B','Join Route 20','approved');
SET @r = LAST_INSERT_ID();
INSERT INTO Route_Stops(route_id,stop_name,stop_order,offset_minutes) VALUES(@r,'Stop1',1,0);
INSERT INTO Trips(route_id,driver_id,bus_id,status) VALUES(@r,NULL,NULL,'active');
SET @t = LAST_INSERT_ID();
INSERT INTO Subscriptions(passenger_id,trip_id,boarding_stop) VALUES(@join20,@t,'Stop1');
  `, `
SELECT u.name, r.route_name, s.boarding_stop
FROM Subscriptions s
INNER JOIN Users u ON u.id = s.passenger_id
INNER JOIN Trips t ON t.id = s.trip_id
INNER JOIN Routes r ON r.id = t.route_id
WHERE u.id = @join20
  `);
  expect(rows).toEqual([{"name": "Join20", "route_name": "Join Route 20", "boarding_stop": "Stop1"}]);
});

test("DBTC-021 Deleting a route leaves no orphan stops", async () => {
  const rows = await joinResult(`
INSERT INTO Routes(driver_id,from_location,to_location,route_name,status) VALUES(NULL,'Join Town A','Join Town B','Join Route 21','approved');
SET @r = LAST_INSERT_ID();
INSERT INTO Route_Stops(route_id,stop_name,stop_order,offset_minutes) VALUES(@r,'Stop1',1,0);
INSERT INTO Route_Stops(route_id,stop_name,stop_order,offset_minutes) VALUES(@r,'Stop2',2,0);
DELETE FROM Routes WHERE id = @r;
  `, `
SELECT s.stop_name
FROM Route_Stops s
LEFT JOIN Routes r ON r.id = s.route_id
WHERE s.route_id = @r AND r.id IS NULL
  `);
  expect(rows).toEqual([]);
});

test("DBTC-022 Approved route must have at least one stop", async () => {
  const rows = await joinResult(`
INSERT INTO Routes(driver_id,from_location,to_location,route_name,status) VALUES(NULL,'Join Town A','Join Town B','Join Route 22','approved');
SET @r = LAST_INSERT_ID();
  `, `
SELECT r.route_name, s.stop_name
FROM Routes r
LEFT JOIN Route_Stops s ON s.route_id = r.id
WHERE r.id = @r AND r.status = 'approved' AND s.id IS NULL
  `);
  expect(rows).toEqual([]);
});

test("DBTC-023 Stop travel time must not decrease along the route", async () => {
  const rows = await joinResult(`
INSERT INTO Routes(driver_id,from_location,to_location,route_name,status) VALUES(NULL,'Join Town A','Join Town B','Join Route 23','approved');
SET @r = LAST_INSERT_ID();
INSERT INTO Route_Stops(route_id,stop_name,stop_order,offset_minutes) VALUES(@r,'Stop1',1,60);
INSERT INTO Route_Stops(route_id,stop_name,stop_order,offset_minutes) VALUES(@r,'Stop2',2,10);
  `, `
SELECT a.stop_name AS stop, a.offset_minutes AS minutes, b.stop_name AS next_stop, b.offset_minutes AS next_minutes
FROM Route_Stops a
INNER JOIN Route_Stops b ON b.route_id = a.route_id AND b.stop_order = a.stop_order + 1
WHERE a.route_id = @r AND b.offset_minutes < a.offset_minutes
  `);
  expect(rows).toEqual([]);
});

test("DBTC-024 Passenger has only one active subscription", async () => {
  const rows = await joinResult(`
INSERT INTO Users(name,email,password,role) VALUES('Join24','join24@test.lk','x','passenger');
SET @join24 = LAST_INSERT_ID();
INSERT INTO Routes(driver_id,from_location,to_location,route_name,status) VALUES(NULL,'Join Town A','Join Town B','Join Route 24','approved');
SET @r = LAST_INSERT_ID();
INSERT INTO Route_Stops(route_id,stop_name,stop_order,offset_minutes) VALUES(@r,'Stop1',1,0);
INSERT INTO Trips(route_id,driver_id,bus_id,status) VALUES(@r,NULL,NULL,'active');
SET @t1 = LAST_INSERT_ID();
INSERT INTO Trips(route_id,driver_id,bus_id,status) VALUES(@r,NULL,NULL,'active');
SET @t2 = LAST_INSERT_ID();
INSERT INTO Subscriptions(passenger_id,trip_id,boarding_stop) VALUES(@join24,@t1,'Stop1');
INSERT INTO Subscriptions(passenger_id,trip_id,boarding_stop) VALUES(@join24,@t2,'Stop1');
  `, `
SELECT u.name, COUNT(*) AS active_subscriptions
FROM Users u
INNER JOIN Subscriptions s ON s.passenger_id = u.id
WHERE u.id = @join24 AND s.is_active = 1
GROUP BY u.id, u.name
HAVING COUNT(*) > 1
  `);
  expect(rows).toEqual([]);
});
