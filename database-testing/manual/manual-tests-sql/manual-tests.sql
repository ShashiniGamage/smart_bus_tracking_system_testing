USE lankabus_test_db;

-- ===== DBTC-001: All required tables exist =====
SHOW TABLES;

-- ===== DBTC-002: Duplicate email is rejected =====
START TRANSACTION;
INSERT INTO Users(name,email,password,role) VALUES('A','user02@test.lk','x','driver');
INSERT INTO Users(name,email,password,role) VALUES('B','user02@test.lk','x','driver');
ROLLBACK;

-- ===== DBTC-003: User cannot be created without a role =====
START TRANSACTION;
INSERT INTO Users(name,email,password) VALUES('A','user03@test.lk','x');
SELECT email, role FROM Users WHERE email='user03@test.lk';
ROLLBACK;

-- ===== DBTC-004: Name longer than 100 characters is rejected =====
INSERT INTO Users(name,email,password,role) VALUES(REPEAT('a',101),'user04@test.lk','x','driver');

-- ===== DBTC-005: Email longer than 255 characters is rejected =====
INSERT INTO Users(name,email,password,role) VALUES('A',REPEAT('a',256),'x','driver');

-- ===== DBTC-006: Invalid role is rejected =====
INSERT INTO Users(name,email,password,role) VALUES('A','user06@test.lk','x','manager');

-- ===== DBTC-007: New user gets a default status =====
START TRANSACTION;
INSERT INTO Users(name,email,password,role) VALUES('A','user07@test.lk','x','passenger');
SELECT status FROM Users WHERE email='user07@test.lk';
ROLLBACK;

-- ===== DBTC-008: Duplicate bus number is rejected =====
START TRANSACTION;
INSERT INTO Buses(bus_number) VALUES('BUS-08');
INSERT INTO Buses(bus_number) VALUES('BUS-08');
ROLLBACK;

-- ===== DBTC-009: Bus number is required =====
INSERT INTO Buses(type) VALUES('AC');

-- ===== DBTC-010: Negative bus capacity is rejected =====
START TRANSACTION;
INSERT INTO Buses(bus_number,capacity) VALUES('BUS-102',-1);
SELECT bus_number, capacity FROM Buses WHERE bus_number='BUS-102';
ROLLBACK;

-- ===== DBTC-011: Bus with an unknown driver is rejected =====
INSERT INTO Buses(bus_number,driver_id) VALUES('BUS-11',99999999);

-- ===== DBTC-012: Invalid trip status is rejected =====
INSERT INTO Trips(status) VALUES('paused');

-- ===== DBTC-013: Boarding stop must be on the trip route =====
START TRANSACTION;
INSERT INTO Routes(from_location,to_location,route_name,status) VALUES('Colombo','Kandy','Test Route 13','approved');
SET @route = LAST_INSERT_ID();
INSERT INTO Route_Stops(route_id,stop_name,stop_order) VALUES(@route,'Colombo',1);
INSERT INTO Trips(route_id,status) VALUES(@route,'active');
SET @trip = LAST_INSERT_ID();
INSERT INTO Users(name,email,password,role) VALUES('P','user13@test.lk','x','passenger');
INSERT INTO Subscriptions(passenger_id,trip_id,boarding_stop) VALUES(LAST_INSERT_ID(),@trip,'Mars');
SELECT trip_id, boarding_stop FROM Subscriptions WHERE trip_id=@trip;
ROLLBACK;

-- ===== DBTC-014: Trip cannot use a route that is not approved =====
START TRANSACTION;
INSERT INTO Routes(from_location,to_location,route_name,status) VALUES('A','B','Test Route 14','pending');
INSERT INTO Trips(route_id,status) VALUES(LAST_INSERT_ID(),'active');
SELECT t.status AS trip_status, r.status AS route_status FROM Trips t JOIN Routes r ON r.id=t.route_id WHERE r.route_name='Test Route 14';
ROLLBACK;

-- ===== DBTC-015: Driver cannot use another driver's bus =====
START TRANSACTION;
INSERT INTO Users(name,email,password,role) VALUES('DriverA','user15a@test.lk','x','driver');
SET @a = LAST_INSERT_ID();
INSERT INTO Users(name,email,password,role) VALUES('DriverB','user15b@test.lk','x','driver');
INSERT INTO Buses(bus_number,driver_id) VALUES('BUS-15',LAST_INSERT_ID());
INSERT INTO Trips(bus_id,driver_id,status) VALUES(LAST_INSERT_ID(),@a,'active');
SELECT t.driver_id AS trip_driver, b.driver_id AS bus_owner FROM Trips t JOIN Buses b ON b.id=t.bus_id WHERE b.bus_number='BUS-15';
ROLLBACK;
-- ===== DBTC-016: Active trip shows bus, route and driver details =====
START TRANSACTION;
INSERT INTO Users(name,email,password,role) VALUES('Join16','join16@test.lk','x','driver');
SET @join16 = LAST_INSERT_ID();
INSERT INTO Buses(bus_number,driver_id) VALUES('J-16',@join16);
SET @bus = LAST_INSERT_ID();
INSERT INTO Routes(driver_id,from_location,to_location,route_name,status) VALUES(@join16,'Join Town A','Join Town B','Join Route 16','approved');
SET @r = LAST_INSERT_ID();
INSERT INTO Trips(route_id,driver_id,bus_id,status) VALUES(@r,@join16,@bus,'active');
SET @t = LAST_INSERT_ID();
SELECT b.bus_number, r.route_name, u.name AS driver_name
FROM Trips t
INNER JOIN Buses b ON b.id = t.bus_id
INNER JOIN Routes r ON r.id = t.route_id
INNER JOIN Users u ON u.id = t.driver_id
WHERE t.id = @t;
ROLLBACK;

-- ===== DBTC-017: Route stops are listed in the correct order =====
START TRANSACTION;
INSERT INTO Routes(driver_id,from_location,to_location,route_name,status) VALUES(NULL,'Join Town A','Join Town B','Join Route 17','approved');
SET @r = LAST_INSERT_ID();
INSERT INTO Route_Stops(route_id,stop_name,stop_order,offset_minutes) VALUES(@r,'Stop2',2,30);
INSERT INTO Route_Stops(route_id,stop_name,stop_order,offset_minutes) VALUES(@r,'Stop1',1,0);
SELECT r.route_name, s.stop_name
FROM Routes r
INNER JOIN Route_Stops s ON s.route_id = r.id
WHERE r.id = @r
ORDER BY s.stop_order;
ROLLBACK;

-- ===== DBTC-018: Driver without a bus is still listed =====
START TRANSACTION;
INSERT INTO Users(name,email,password,role) VALUES('Join18','join18@test.lk','x','driver');
SET @join18 = LAST_INSERT_ID();
SELECT u.name, b.bus_number
FROM Users u
LEFT JOIN Buses b ON b.driver_id = u.id
WHERE u.id = @join18;
ROLLBACK;

-- ===== DBTC-019: Passenger search returns only approved routes =====
START TRANSACTION;
INSERT INTO Routes(driver_id,from_location,to_location,route_name,status) VALUES(NULL,'Join Town A','Join Town B','Join Route 19 Approved','approved');
SET @ra = LAST_INSERT_ID();
INSERT INTO Trips(route_id,driver_id,bus_id,status) VALUES(@ra,NULL,NULL,'active');
SET @t1 = LAST_INSERT_ID();
INSERT INTO Routes(driver_id,from_location,to_location,route_name,status) VALUES(NULL,'Join Town A','Join Town B','Join Route 19 Pending','pending');
SET @rp = LAST_INSERT_ID();
INSERT INTO Trips(route_id,driver_id,bus_id,status) VALUES(@rp,NULL,NULL,'active');
SET @t2 = LAST_INSERT_ID();
SELECT r.route_name
FROM Routes r
INNER JOIN Trips t ON t.route_id = r.id
WHERE r.status = 'approved' AND r.id IN (@ra, @rp);
ROLLBACK;

-- ===== DBTC-020: Subscription shows passenger, route and boarding stop =====
START TRANSACTION;
INSERT INTO Users(name,email,password,role) VALUES('Join20','join20@test.lk','x','passenger');
SET @join20 = LAST_INSERT_ID();
INSERT INTO Routes(driver_id,from_location,to_location,route_name,status) VALUES(NULL,'Join Town A','Join Town B','Join Route 20','approved');
SET @r = LAST_INSERT_ID();
INSERT INTO Route_Stops(route_id,stop_name,stop_order,offset_minutes) VALUES(@r,'Stop1',1,0);
INSERT INTO Trips(route_id,driver_id,bus_id,status) VALUES(@r,NULL,NULL,'active');
SET @t = LAST_INSERT_ID();
INSERT INTO Subscriptions(passenger_id,trip_id,boarding_stop) VALUES(@join20,@t,'Stop1');
SELECT u.name, r.route_name, s.boarding_stop
FROM Subscriptions s
INNER JOIN Users u ON u.id = s.passenger_id
INNER JOIN Trips t ON t.id = s.trip_id
INNER JOIN Routes r ON r.id = t.route_id
WHERE u.id = @join20;
ROLLBACK;

-- ===== DBTC-021: Deleting a route leaves no orphan stops =====
START TRANSACTION;
INSERT INTO Routes(driver_id,from_location,to_location,route_name,status) VALUES(NULL,'Join Town A','Join Town B','Join Route 21','approved');
SET @r = LAST_INSERT_ID();
INSERT INTO Route_Stops(route_id,stop_name,stop_order,offset_minutes) VALUES(@r,'Stop1',1,0);
INSERT INTO Route_Stops(route_id,stop_name,stop_order,offset_minutes) VALUES(@r,'Stop2',2,0);
DELETE FROM Routes WHERE id = @r;
SELECT s.stop_name
FROM Route_Stops s
LEFT JOIN Routes r ON r.id = s.route_id
WHERE s.route_id = @r AND r.id IS NULL;
ROLLBACK;

-- ===== DBTC-022: Approved route must have at least one stop =====
START TRANSACTION;
INSERT INTO Routes(driver_id,from_location,to_location,route_name,status) VALUES(NULL,'Join Town A','Join Town B','Join Route 22','approved');
SET @r = LAST_INSERT_ID();
SELECT r.route_name, s.stop_name
FROM Routes r
LEFT JOIN Route_Stops s ON s.route_id = r.id
WHERE r.id = @r AND r.status = 'approved' AND s.id IS NULL;
ROLLBACK;

-- ===== DBTC-023: Stop travel time must not decrease along the route =====
START TRANSACTION;
INSERT INTO Routes(driver_id,from_location,to_location,route_name,status) VALUES(NULL,'Join Town A','Join Town B','Join Route 23','approved');
SET @r = LAST_INSERT_ID();
INSERT INTO Route_Stops(route_id,stop_name,stop_order,offset_minutes) VALUES(@r,'Stop1',1,60);
INSERT INTO Route_Stops(route_id,stop_name,stop_order,offset_minutes) VALUES(@r,'Stop2',2,10);
SELECT a.stop_name AS stop, a.offset_minutes AS minutes, b.stop_name AS next_stop, b.offset_minutes AS next_minutes
FROM Route_Stops a
INNER JOIN Route_Stops b ON b.route_id = a.route_id AND b.stop_order = a.stop_order + 1
WHERE a.route_id = @r AND b.offset_minutes < a.offset_minutes;
ROLLBACK;

-- ===== DBTC-024: Passenger has only one active subscription =====
START TRANSACTION;
INSERT INTO Users(name,email,password,role) VALUES('Join24','join24@test.lk','x','passenger');
SET @join24 = LAST_INSERT_ID();
INSERT INTO Routes(driver_id,from_location,to_location,route_name,status) VALUES(NULL,'Join Town A','Join Town B','Join Route 24','approved');
SET @r = LAST_INSERT_ID();
INSERT INTO Route_Stops(route_id,stop_name,stop_order,offset_minutes) VALUES(@r,'Stop1',1,0);
INSERT INTO Trips(route_id,driver_id,bus_id,status) VALUES(@r,NULL,NULL,'active');
SET @t1 = LAST_INSERT_ID();
INSERT INTO Trips(route_id,driver_id,bus_id,status) VALUES(@r,NULL,NULL,'active');
SET @t2 = LAST_INSERT_ID();
INSERT INTO Subscriptions(passenger_id,trip_id,boarding_stop) VALUES(@join25,@t1,'Stop1');
INSERT INTO Subscriptions(passenger_id,trip_id,boarding_stop) VALUES(@join25,@t2,'Stop1');
SELECT u.name, COUNT(*) AS active_subscriptions
FROM Users u
INNER JOIN Subscriptions s ON s.passenger_id = u.id
WHERE u.id = @join24 AND s.is_active = 1
GROUP BY u.id, u.name
HAVING COUNT(*) > 1;
ROLLBACK;
