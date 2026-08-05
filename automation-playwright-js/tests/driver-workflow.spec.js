const { test, expect } = require('../fixtures/customFixtures');
const { users, buses } = require('../fixtures/testData');

test.describe.configure({ mode: 'serial' });

test.describe('Driver with a bus and approved route', () => {
  test.beforeEach(async ({ loginAs, driverDash }) => {
    await loginAs(users.driver);
    await driverDash.open();
  });

  test('"My Bus" tab shows the registered bus @smoke', async ({ page, driverDash }) => {
    await driverDash.openTab('My Bus');
    await expect(page.getByText(buses.driver.bus_number)).toBeVisible();
  });

  test('"Routes" tab lists the driver\'s submitted routes', async ({ page, driverDash }) => {
    await driverDash.openTab('Routes');
    await expect(page.getByRole('heading', { name: 'My Routes' })).toBeVisible();
    await expect(page.getByText('Colombo - Galle Coastal')).toBeVisible();
    await expect(page.getByText('Pending Test Route')).toBeVisible();
  });

  test('"Schedules" tab shows the configured schedule', async ({ page, driverDash }) => {
    await driverDash.openTab('Schedules');
    await expect(page.getByRole('heading', { name: 'My Configured Schedules' })).toBeVisible();
  });

  test('Start Trip without choosing a schedule shows an error', async ({ page, driverDash }) => {
    await driverDash.startTripBtn.click();
    await expect(page.getByText('Please select a schedule to start this trip')).toBeVisible();
  });

  test('start a scheduled trip -> Active Trip panel + GPS notice @smoke', async ({ page, driverDash, seed }) => {
    await driverDash.startTripFromSchedule(seed.driver.scheduleId);
    await expect(page.getByText(/Trip started/)).toBeVisible();
    await expect(driverDash.activeTripHeading).toBeVisible();
    await expect(page.getByText(/no real GPS/)).toBeVisible();   // desktop browser warning in the UI
  });

  test('a second trip cannot be started while one is active (API rule)', async ({ seed }) => {
    const { api, loginOrThrow } = require('../utils/apiHelpers');
    const d = await loginOrThrow(users.driver.email, users.driver.password);
    const r = await api('POST', '/api/driver/trips/start', {
      token: d.token, body: { route_id: seed.driver.routeId, bus_id: seed.driver.busId, schedule_id: seed.driver.scheduleId },
    });
    expect(r.status).toBe(400);
    expect(r.data.message).toMatch(/End your current trip first/);
  });

  test('report a delay', async ({ page, driverDash }) => {
    await expect(driverDash.activeTripHeading).toBeVisible();
    await driverDash.reportDelay('Heavy traffic near Kadawatha', 30);
    await expect(page.getByText(/Delay reported/)).toBeVisible();
    await expect(page.getByText(/Heavy traffic near Kadawatha/).first()).toBeVisible();
  });

  test('end the trip', async ({ page, driverDash }) => {
    await expect(driverDash.activeTripHeading).toBeVisible();
    await driverDash.endTripBtn.click();
    await expect(page.getByText(/Trip ended/)).toBeVisible();
    await expect(driverDash.startTripBtn).toBeVisible();
  });

  test('start another trip and cancel it (confirm dialog)', async ({ page, driverDash, seed }) => {
    await driverDash.startTripFromSchedule(seed.driver.scheduleId);
    await expect(driverDash.activeTripHeading).toBeVisible();
    page.once('dialog', (d) => d.accept());
    await driverDash.cancelTripBtn.click();
    await expect(page.getByText(/Trip cancelled/)).toBeVisible();
  });
});

test.describe('Driver without a bus', () => {
  test('registers a bus from the "My Bus" tab', async ({ page, loginAs, driverDash }) => {
    await loginAs(users.newDriver);
    await driverDash.open();
    await driverDash.openTab('My Bus');
    await driverDash.registerBus(buses.newDriver);
    await expect(page.getByText(/Bus registered/)).toBeVisible();
    await expect(page.getByText(buses.newDriver.bus_number)).toBeVisible();
  });

  test('Start Trip is refused until a bus exists (fresh driver)', async ({ page, loginAs }) => {
    // use the admin-free API route: a brand-new approved driver with no bus
    const { api, register, loginOrThrow } = require('../utils/apiHelpers');
    const { uniqueEmail } = require('../utils/testHelpers');
    const admin = await loginOrThrow(users.admin.email, users.admin.password);
    const u = { name: 'No Bus', email: uniqueEmail('nobus'), password: 'Pass1234', phone: '0700000000' };
    const reg = await register(u, 'driver');
    await api('PATCH', `/api/admin/drivers/${reg.data.userId}/status`, { token: admin.token, body: { status: 'approved' } });
    await loginAs(u);
    await page.goto('/driver');
    await page.getByRole('button', { name: /Start Trip/ }).click();
    await expect(page.getByText(/Register your bus first|select a schedule/)).toBeVisible();
  });
});
