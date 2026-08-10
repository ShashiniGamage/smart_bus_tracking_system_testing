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
  await db.query("SET SESSION sql_mode = 'STRICT_TRANS_TABLES'");
});

// Every test is rolled back, so no data is saved.
test.beforeEach(async () => { await db.query('START TRANSACTION'); });
test.afterEach(async () => { await db.query('ROLLBACK'); });
test.afterAll(async () => { await db?.end(); });

const run = async (sql, values) => (await db.query(sql, values))[0];
const expectError = (sql, code) => expect(run(sql)).rejects.toMatchObject({ code });

const addUser = async (email, role) =>
  (await run("INSERT INTO Users(name,email,password,role) VALUES('Auto',?,'x',?)", [email, role])).insertId;

const addRoute = async (status) =>
  (await run("INSERT INTO Routes(from_location,to_location,route_name,status) VALUES('Colombo','Kandy','Auto Route',?)", [status])).insertId;

test('DBTC-001 All required tables exist', async () => {
  const tables = (await run('SHOW TABLES')).map((row) => Object.values(row)[0].toLowerCase());
  expect(tables.sort()).toEqual(['buses', 'route_stops', 'routes', 'schedules', 'subscriptions', 'trips', 'users']);
});

test('DBTC-002 Duplicate email is rejected', async () => {
  await addUser('auto02@test.lk', 'driver');
  await expect(addUser('auto02@test.lk', 'driver')).rejects.toMatchObject({ code: 'ER_DUP_ENTRY' });
});

test('DBTC-003 User cannot be created without a role', async () => {
  await expect(run("INSERT INTO Users(name,email,password) VALUES('Auto','auto03@test.lk','x')")).rejects.toThrow();
});

test('DBTC-004 Name longer than 100 characters is rejected', async () => {
  await expectError("INSERT INTO Users(name,email,password,role) VALUES(REPEAT('a',101),'auto04@test.lk','x','driver')", 'ER_DATA_TOO_LONG');
});

test('DBTC-005 Email longer than 255 characters is rejected', async () => {
  await expectError("INSERT INTO Users(name,email,password,role) VALUES('Auto',REPEAT('a',256),'x','driver')", 'ER_DATA_TOO_LONG');
});

test('DBTC-006 Invalid role is rejected', async () => {
  await expectError("INSERT INTO Users(name,email,password,role) VALUES('Auto','auto06@test.lk','x','manager')", 'WARN_DATA_TRUNCATED');
});

test('DBTC-007 New user gets a default status', async () => {
  const id = await addUser('auto07@test.lk', 'passenger');
  expect(await run('SELECT status FROM Users WHERE id=?', [id])).toEqual([{ status: 'approved' }]);
});

test('DBTC-008 Duplicate bus number is rejected', async () => {
  await run("INSERT INTO Buses(bus_number) VALUES('AUTO-08')");
  await expectError("INSERT INTO Buses(bus_number) VALUES('AUTO-08')", 'ER_DUP_ENTRY');
});

test('DBTC-009 Bus number is required', async () => {
  await expectError("INSERT INTO Buses(type) VALUES('AC')", 'ER_NO_DEFAULT_FOR_FIELD');
});

test('DBTC-010 Negative bus capacity is rejected', async () => {
  await expect(run("INSERT INTO Buses(bus_number,capacity) VALUES('AUTO-10',-1)")).rejects.toThrow();
});

test('DBTC-011 Bus with an unknown driver is rejected', async () => {
  await expectError("INSERT INTO Buses(bus_number,driver_id) VALUES('AUTO-11',99999999)", 'ER_NO_REFERENCED_ROW_2');
});

test('DBTC-012 Invalid trip status is rejected', async () => {
  await expectError("INSERT INTO Trips(status) VALUES('paused')", 'WARN_DATA_TRUNCATED');
});

test('DBTC-013 Boarding stop must be on the trip route', async () => {
  const routeId = await addRoute('approved');
  await run("INSERT INTO Route_Stops(route_id,stop_name,stop_order) VALUES(?,'Colombo',1)", [routeId]);
  const trip = await run("INSERT INTO Trips(route_id,status) VALUES(?,'active')", [routeId]);
  const passengerId = await addUser('auto13@test.lk', 'passenger');

  await expect(run("INSERT INTO Subscriptions(passenger_id,trip_id,boarding_stop) VALUES(?,?,'Mars')",
    [passengerId, trip.insertId])).rejects.toThrow();
});

test('DBTC-014 Trip cannot use a route that is not approved', async () => {
  const routeId = await addRoute('pending');
  await expect(run("INSERT INTO Trips(route_id,status) VALUES(?,'active')", [routeId])).rejects.toThrow();
});

test("DBTC-015 Driver cannot use another driver's bus", async () => {
  const driverA = await addUser('auto15a@test.lk', 'driver');
  const driverB = await addUser('auto15b@test.lk', 'driver');
  const bus = await run("INSERT INTO Buses(bus_number,driver_id) VALUES('AUTO-15',?)", [driverB]);

  await expect(run("INSERT INTO Trips(bus_id,driver_id,status) VALUES(?,?,'active')",
    [bus.insertId, driverA])).rejects.toThrow();
});
