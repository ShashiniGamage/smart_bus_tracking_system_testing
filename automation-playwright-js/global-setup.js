const fs = require('fs');
const path = require('path');
const { api, register, loginOrThrow } = require('./utils/apiHelpers');
const { users, routes, buses } = require('./fixtures/testData');
const log = require('./utils/logger');
const { resetDb } = require('./scripts/setup-db');

const ALL_DAYS = 'Mon,Tue,Wed,Thu,Fri,Sat,Sun';

module.exports = async () => {
  await resetDb();   // fresh DB on every run, even if you started with plain `npx playwright test`
  log.step('Seeding test data through the API...');
  const admin = await loginOrThrow(users.admin.email, users.admin.password);

  const mkDriver = async (u, status) => {
    const r = await register(u, 'driver');
    if (r.status !== 201) throw new Error(`register ${u.email}: ${r.status} ${JSON.stringify(r.data)}`);
    if (status) {
      await api('PATCH', `/api/admin/drivers/${r.data.userId}/status`, { token: admin.token, body: { status } });
    }
    return r.data.userId;
  };

  const approveRoute = (id) => api('PATCH', `/api/admin/routes/${id}`, { token: admin.token, body: { status: 'approved' } });

  const setupDriverWithRoute = async (u, bus, route) => {
    await mkDriver(u, 'approved');
    const d = await loginOrThrow(u.email, u.password);
    const b = await api('POST', '/api/driver/bus', { token: d.token, body: bus });
    const r = await api('POST', '/api/driver/routes', { token: d.token, body: route });
    await approveRoute(r.data.routeId);
    const s = await api('POST', '/api/driver/schedules', {
      token: d.token, body: { route_id: r.data.routeId, departure_time: '06:00', days_of_week: ALL_DAYS },
    });
    return { token: d.token, id: d.id, busId: b.data.busId, routeId: r.data.routeId, scheduleId: s.data.scheduleId };
  };

  // Passenger
  await register(users.passenger, 'passenger');

  // Driver with bus + approved route + schedule, NO trip yet (UI tests start the trip)
  const driver = await setupDriverWithRoute(users.driver, buses.driver, routes.colomboGalle);
  // Two PENDING routes from this driver for the admin approve / reject UI tests
  const p1 = await api('POST', '/api/driver/routes', { token: driver.token, body: routes.pendingOne });
  const p2 = await api('POST', '/api/driver/routes', { token: driver.token, body: routes.pendingTwo });

  // Driver that already has an ACTIVE trip on Kandy -> Colombo (used by passenger / GPS / notification tests)
  const active = await setupDriverWithRoute(users.activeDriver, buses.activeDriver, routes.kandyColombo);
  const trip = await api('POST', '/api/driver/trips/start', {
    token: active.token, body: { route_id: active.routeId, bus_id: active.busId, schedule_id: active.scheduleId },
  });
  if (trip.status !== 201) throw new Error(`start trip failed: ${JSON.stringify(trip.data)}`);

  // Approved driver without a bus
  await mkDriver(users.newDriver, 'approved');

  // Drivers in other states
  await mkDriver(users.pendingDriver, null);
  await mkDriver(users.rejectedDriver, 'rejected');
  const toApproveId = await mkDriver(users.toApprove, null);
  const toRejectId = await mkDriver(users.toReject, null);

  const seed = {
    driver: { routeId: driver.routeId, scheduleId: driver.scheduleId, busId: driver.busId },
    pendingRoutes: { one: p1.data.routeId, two: p2.data.routeId },
    active: { tripId: trip.data.tripId, routeId: active.routeId, busId: active.busId },
    toApproveId, toRejectId,
  };
  fs.writeFileSync(path.join(__dirname, 'test-data', 'seed.json'), JSON.stringify(seed, null, 2));
  log.info('Seed done:', JSON.stringify(seed));
};
