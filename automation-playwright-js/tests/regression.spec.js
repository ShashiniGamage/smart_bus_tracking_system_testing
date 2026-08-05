const { test, expect } = require('../fixtures/customFixtures');
const { users } = require('../fixtures/testData');
const { api, register, login, loginOrThrow } = require('../utils/apiHelpers');
const { uniqueEmail } = require('../utils/testHelpers');


test.describe('Known bugs (expected to fail until fixed)', () => {
  test('BUG-001: driver name "12345" should be rejected', async () => {
    //test.fail();
    const r = await register({ name: '12345', email: uniqueEmail('b1'), password: 'Pass1234', phone: '0712345678' }, 'driver');
    expect(r.status).toBe(400);
  });

  test('BUG-002: phone "abc123" should be rejected', async () => {
    //test.fail();
    const r = await register({ name: 'Phone Bug', email: uniqueEmail('b2'), password: 'Pass1234', phone: 'abc123' }, 'driver');
    expect(r.status).toBe(400);
  });

  for (const capacity of [-1, 0]) {
    test(`BUG-003: bus capacity ${capacity} should be rejected`, async () => {
      //test.fail();
      const admin = await loginOrThrow(users.admin.email, users.admin.password);
      const u = { name: 'Cap Test', email: uniqueEmail('cap'), password: 'Pass1234', phone: '0712345678' };
      const reg = await register(u, 'driver');
      await api('PATCH', `/api/admin/drivers/${reg.data.userId}/status`, { token: admin.token, body: { status: 'approved' } });
      const d = await loginOrThrow(u.email, u.password);
      const r = await api('POST', '/api/driver/bus', {
        token: d.token, body: { bus_number: `CAP-${Math.abs(capacity)}-${Date.now() % 100000}`, type: 'Ordinary', capacity, average_speed: 40 },
      });
      expect(r.status).toBe(400);
    });
  }
});

test.describe('Security & business-rule regression (API)', () => {
  test('self-registering with role "admin" does NOT create an admin', async () => {
    const u = { name: 'Sneaky', email: uniqueEmail('sneaky'), password: 'Pass1234', phone: '0712345678' };
    const r = await api('POST', '/api/auth/register', { body: { ...u, role: 'admin' } });
    expect(r.status).toBe(201);
    const l = await login(u.email, u.password);
    expect(l.data.role).toBe('passenger');
  });

  test('profile never returns the password hash', async () => {
    const p = await loginOrThrow(users.passenger.email, users.passenger.password);
    const r = await api('GET', '/api/auth/profile', { token: p.token });
    expect(r.status).toBe(200);
    expect(JSON.stringify(r.data)).not.toMatch(/password/i);
  });

  test('tampered / garbage JWT is rejected (401)', async () => {
    const r = await api('GET', '/api/auth/profile', { token: 'not.a.token' });
    expect(r.status).toBe(401);
  });

  test('passenger cannot register a bus (401/403)', async () => {
    const p = await loginOrThrow(users.passenger.email, users.passenger.password);
    const r = await api('POST', '/api/driver/bus', { token: p.token, body: { bus_number: 'HACK-1', capacity: 10 } });
    expect([401, 403]).toContain(r.status);
  });

  test('duplicate bus number is rejected (400)', async () => {
    const d = await loginOrThrow(users.newDriver.email, users.newDriver.password);
    const r = await api('POST', '/api/driver/bus', { token: d.token, body: { bus_number: 'TEST-DRV-1', capacity: 40 } });
    expect(r.status).toBe(400);
  });

  test('e-mail is case-insensitive at login', async () => {
    const r = await login(users.passenger.email.toUpperCase(), users.passenger.password);
    expect(r.status).toBe(200);
  });

  test('registration with an invalid e-mail format is rejected (400)', async () => {
    const r = await api('POST', '/api/auth/register', { body: { name: 'Bad Mail', email: 'not-an-email', password: 'Pass1234' } });
    expect(r.status).toBe(400);
  });

  test('registration with a blank name is rejected (400)', async () => {
    const r = await api('POST', '/api/auth/register', { body: { name: '   ', email: uniqueEmail('blank'), password: 'Pass1234' } });
    expect(r.status).toBe(400);
  });

  test('e-mail longer than 254 characters is rejected (400)', async () => {
    const email = 'a'.repeat(250) + '@test.lk';
    const r = await api('POST', '/api/auth/register', { body: { name: 'Long', email, password: 'Pass1234' } });
    expect(r.status).toBe(400);
  });

  test('SQL-injection login attempt fails safely (401)', async () => {
    const r = await login("' OR '1'='1", "' OR '1'='1");
    expect([400, 401]).toContain(r.status);
  });
});
