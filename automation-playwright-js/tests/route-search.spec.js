const { test, expect } = require('../fixtures/customFixtures');
const { users, buses } = require('../fixtures/testData');
const { api } = require('../utils/apiHelpers');

test.describe('Passenger route search (seeded: Kandy -> Colombo has bus TEST-ACT-1)', () => {
  test.beforeEach(async ({ loginAs, passengerDash }) => {
    await loginAs(users.passenger);
    await passengerDash.open();
  });

  test('search finds the active bus @smoke', async ({ passengerDash }) => {
    await passengerDash.search('Kandy', 'Colombo');
    await expect(passengerDash.busResult(buses.activeDriver.bus_number)).toBeVisible();
  });

  test('search is case-insensitive', async ({ passengerDash }) => {
    await passengerDash.search('kandy', 'COLOMBO');
    await expect(passengerDash.busResult(buses.activeDriver.bus_number)).toBeVisible();
  });

  test('route with no running bus shows no bus result', async ({ passengerDash }) => {
    await passengerDash.search('Colombo', 'Jaffna');
    await expect(passengerDash.busResult(buses.activeDriver.bus_number)).toHaveCount(0);
  });

  test('reverse direction (Colombo -> Kandy) does not return the Kandy -> Colombo bus', async ({ passengerDash }) => {
    await passengerDash.search('Colombo', 'Kandy');
    await expect(passengerDash.busResult(buses.activeDriver.bus_number)).toHaveCount(0);
  });

  test('quick-route chip fills both fields', async ({ passengerDash }) => {
    await passengerDash.quickRoute('Kandy', 'Colombo').click();
    await expect(passengerDash.from).toHaveValue('Kandy');
    await expect(passengerDash.to).toHaveValue('Colombo');
  });

  test('empty search is blocked (fields are required)', async ({ page, passengerDash }) => {
    await passengerDash.searchBtn.click();
    await expect(page).toHaveURL(/\/passenger$/);
    await expect(page.getByRole('button', { name: /TEST-/ })).toHaveCount(0);
  });

  test('SQL-injection text in search does not break the page', async ({ page, passengerDash }) => {
    await passengerDash.search("' OR 1=1 --", "x'; DROP TABLE Users;--");
    await expect(passengerDash.welcome).toBeVisible();
    await expect(page.getByText('Server error')).toHaveCount(0);
  });
});

test.describe('Search API', () => {
  test('requires login (401 without token)', async () => {
    const r = await api('GET', '/api/tracking/search?origin=Kandy&destination=Colombo');
    expect(r.status).toBe(401);
  });

  test('needs both origin and destination (400)', async () => {
    const { loginOrThrow } = require('../utils/apiHelpers');
    const p = await loginOrThrow(users.passenger.email, users.passenger.password);
    const r = await api('GET', '/api/tracking/search?origin=Kandy', { token: p.token });
    expect(r.status).toBe(400);
  });

  test('routes-data is public and lists approved routes with stops', async () => {
    const r = await api('GET', '/api/tracking/routes-data');
    expect(r.status).toBe(200);
    expect(Array.isArray(r.data.routes)).toBeTruthy();
    expect(Array.isArray(r.data.stops)).toBeTruthy();
    expect(r.data.routes.map((x) => x.route_name)).toContain('Kandy - Colombo Express');
  });
});
