const { test, expect } = require('../fixtures/customFixtures');
const { users } = require('../fixtures/testData');
const { api, login, loginOrThrow } = require('../utils/apiHelpers');

test.describe.configure({ mode: 'serial' });

test.describe('Admin dashboard', () => {
  test.beforeEach(async ({ loginAs, adminDash }) => {
    await loginAs(users.admin);
    await adminDash.open();
  });

  test('dashboard shows statistics and the active trip @smoke', async ({ page, adminDash }) => {
    await expect(adminDash.stat('Active Trips')).toBeVisible();
    await expect(adminDash.stat('Pending Approvals')).toBeVisible();
    await expect(page.getByRole('cell', { name: 'TEST-ACT-1' })).toBeVisible();
  });

  test('drivers tab lists a pending driver', async ({ adminDash }) => {
    await adminDash.openTab('Drivers');
    await expect(adminDash.driverRow(users.toApprove.email)).toContainText('pending');
  });

  test('approve a driver -> status becomes approved and the driver can log in @smoke', async ({ adminDash }) => {
    await adminDash.openTab('Drivers');
    await adminDash.approveDriver(users.toApprove.email);
    await expect(adminDash.driverRow(users.toApprove.email)).toContainText('approved');
    const r = await login(users.toApprove.email, users.toApprove.password);
    expect(r.status).toBe(200);
    expect(r.data.role).toBe('driver');
  });

  test('reject a driver -> status becomes rejected and login is blocked', async ({ adminDash }) => {
    await adminDash.openTab('Drivers');
    await adminDash.rejectDriver(users.toReject.email);
    await expect(adminDash.driverRow(users.toReject.email)).toContainText('rejected');
    const r = await login(users.toReject.email, users.toReject.password);
    expect(r.status).toBe(403);
  });

  test('approve a pending route', async ({ adminDash }) => {
    await adminDash.openTab('Routes');
    await adminDash.approveRoute('Pending Test Route');
    await expect(adminDash.routeCardAny('Pending Test Route')).toContainText('approved');
  });

  test('reject a pending route', async ({ adminDash }) => {
    await adminDash.openTab('Routes');
    await adminDash.rejectRoute('Reject Test Route');
    await expect(adminDash.routeCardAny('Reject Test Route')).toContainText('rejected');
  });

  test('admin logout returns to home', async ({ page, adminDash }) => {
    await adminDash.logoutBtn.click();
    await expect(page).not.toHaveURL(/\/admin$/);
  });
});

test.describe('Admin API protection', () => {
  test('no token -> 401', async () => {
    expect((await api('GET', '/api/admin/drivers')).status).toBe(401);
  });

  test('passenger token -> blocked (401/403)', async () => {
    const p = await loginOrThrow(users.passenger.email, users.passenger.password);
    const r = await api('GET', '/api/admin/drivers', { token: p.token });
    expect([401, 403]).toContain(r.status);
  });

  test('invalid status value is rejected (400)', async () => {
    const a = await loginOrThrow(users.admin.email, users.admin.password);
    const r = await api('PATCH', '/api/admin/drivers/1/status', { token: a.token, body: { status: 'banana' } });
    expect(r.status).toBe(400);
  });
});
