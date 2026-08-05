const { test, expect } = require('../fixtures/customFixtures');
const { users, buses } = require('../fixtures/testData');
const { api, loginOrThrow } = require('../utils/apiHelpers');

test.describe('Passenger alerts (Socket.IO)', () => {
  test('subscribed passenger gets a delay alert when the driver reports a delay @smoke', async ({ page, loginAs, passengerDash, seed }) => {
    await loginAs(users.passenger);
    await passengerDash.open();
    await passengerDash.search('Kandy', 'Colombo');
    await passengerDash.trackBus(buses.activeDriver.bus_number, 'Colombo');
    await expect(page.getByRole('heading', { name: /Live — TEST-ACT-1/ })).toBeVisible();

    const driver = await loginOrThrow(users.activeDriver.email, users.activeDriver.password);
    const r = await api('PATCH', `/api/driver/trips/${seed.active.tripId}/delay`, {
      token: driver.token, body: { reason: 'Road works at Kadugannawa', extra_minutes: 20 },
    });
    expect(r.status).toBe(200);

    await expect(page.getByText(/Road works at Kadugannawa/).first()).toBeVisible({ timeout: 15_000 });
  });

  test('delay needs a reason (400)', async ({ seed }) => {
    const driver = await loginOrThrow(users.activeDriver.email, users.activeDriver.password);
    const r = await api('PATCH', `/api/driver/trips/${seed.active.tripId}/delay`, { token: driver.token, body: { extra_minutes: 10 } });
    expect(r.status).toBe(400);
  });

  test('passenger cannot report a delay (401/403)', async ({ seed }) => {
    const p = await loginOrThrow(users.passenger.email, users.passenger.password);
    const r = await api('PATCH', `/api/driver/trips/${seed.active.tripId}/delay`, { token: p.token, body: { reason: 'x', extra_minutes: 5 } });
    expect([401, 403]).toContain(r.status);
  });
});
