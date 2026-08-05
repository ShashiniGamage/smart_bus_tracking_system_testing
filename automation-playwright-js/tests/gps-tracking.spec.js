const { test, expect } = require('../fixtures/customFixtures');
const { users } = require('../fixtures/testData');
const { api, loginOrThrow } = require('../utils/apiHelpers');

test.describe.configure({ mode: 'serial' });

let driverToken, passengerToken;
test.beforeAll(async () => {
  driverToken = (await loginOrThrow(users.activeDriver.email, users.activeDriver.password)).token;
  passengerToken = (await loginOrThrow(users.passenger.email, users.passenger.password)).token;
});

const ping = (tripId, body, token = driverToken) =>
  api('POST', '/api/tracking/update-location', { token, body: { trip_id: tripId, is_gps_active: true, ...body } });

test.describe('GPS location updates', () => {
  test('driver sends a good GPS fix near Kegalle -> accepted @smoke', async ({ seed }) => {
    const r = await ping(seed.active.tripId, { lat: 7.2513, lng: 80.3464, accuracy: 20, speed: 12 });
    expect(r.status).toBe(200);
    expect(r.data.gpsAccepted).toBe(true);
  });

  test('stored position matches the last fix', async ({ seed }) => {
    const r = await api('GET', `/api/tracking/trip/${seed.active.tripId}`, { token: passengerToken });
    expect(r.status).toBe(200);
    expect(Number(r.data.current_lat)).toBeCloseTo(7.2513, 3);
    expect(Number(r.data.current_lng)).toBeCloseTo(80.3464, 3);
    expect(r.data.eta).toBeDefined();
  });

  test('very inaccurate fix (> 150 m) is ignored', async ({ seed }) => {
    const r = await ping(seed.active.tripId, { lat: 7.0, lng: 80.0, accuracy: 500 });
    expect(r.status).toBe(200);
    expect(r.data.gpsAccepted).toBe(false);
  });

  test('impossible coordinates are ignored', async ({ seed }) => {
    const r = await ping(seed.active.tripId, { lat: 999, lng: 999, accuracy: 10 });
    expect(r.status).toBe(200);
    expect(r.data.gpsAccepted).toBe(false);
  });

  test('GPS switched off -> server falls back (no fix stored)', async ({ seed }) => {
    const r = await api('POST', '/api/tracking/update-location', {
      token: driverToken, body: { trip_id: seed.active.tripId, is_gps_active: false },
    });
    expect(r.status).toBe(200);
    expect(r.data.gpsAccepted).toBe(false);
  });

  test('unknown trip id -> 404', async () => {
    const r = await ping(999999, { lat: 7.25, lng: 80.34, accuracy: 10 });
    expect(r.status).toBe(404);
  });

  test('no token -> 401', async ({ seed }) => {
    const r = await api('POST', '/api/tracking/update-location', { body: { trip_id: seed.active.tripId, lat: 7.2, lng: 80.3 } });
    expect(r.status).toBe(401);
  });

  test('a passenger cannot push GPS updates (401/403)', async ({ seed }) => {
    const r = await ping(seed.active.tripId, { lat: 7.25, lng: 80.34, accuracy: 10 }, passengerToken);
    expect([401, 403]).toContain(r.status);
  });

  test("another driver cannot update someone else's trip", async ({ seed }) => {
    const other = await loginOrThrow(users.driver.email, users.driver.password);
    const r = await ping(seed.active.tripId, { lat: 7.25, lng: 80.34, accuracy: 10 }, other.token);
    expect(r.status).toBe(404);
  });
});
