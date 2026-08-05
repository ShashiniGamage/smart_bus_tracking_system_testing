const { test, expect } = require('../fixtures/customFixtures');
const { users } = require('../fixtures/testData');
const { uniqueEmail, randomPhone } = require('../utils/testHelpers');
const data = require('../test-data/test-data.json');

test.describe('Login', () => {
  test('login page shows the form @smoke', async ({ loginPage }) => {
    await loginPage.open();
    await expect(loginPage.heading).toBeVisible();
    await expect(loginPage.email).toBeVisible();
    await expect(loginPage.password).toBeVisible();
    await expect(loginPage.submit).toBeEnabled();
  });

  test('passenger logs in and lands on the passenger dashboard @smoke', async ({ page, loginPage }) => {
    await loginPage.open();
    await loginPage.login(users.passenger.email, users.passenger.password);
    await expect(page).toHaveURL(/\/passenger$/);
    await expect(page.getByRole('heading', { name: /Welcome, Test/ })).toBeVisible();
  });

  test('approved driver logs in and lands on the driver dashboard @smoke', async ({ page, loginPage }) => {
    await loginPage.open();
    await loginPage.login(users.driver.email, users.driver.password);
    await expect(page).toHaveURL(/\/driver$/);
  });

  test('admin logs in through /admin-access @smoke', async ({ page, loginPage }) => {
    await loginPage.adminLogin(users.admin.email, users.admin.password);
    await expect(page).toHaveURL(/\/admin$/);
  });

  for (const c of data.invalidLogins) {
    test(`login rejected: ${c.case}`, async ({ page, loginPage }) => {
      await loginPage.open();
      await loginPage.login(c.email, c.password);
      await expect(page.getByText(new RegExp(c.message))).toBeVisible();
      await expect(page).toHaveURL(/\/login$/);
    });
  }

  test('empty form is blocked by the browser (stays on /login)', async ({ page, loginPage }) => {
    await loginPage.open();
    await loginPage.submit.click();
    await expect(page).toHaveURL(/\/login$/);
  });

  test('password field can be shown / hidden with the eye icon', async ({ loginPage }) => {
    await loginPage.open();
    await loginPage.password.fill('Pass1234');
    await expect(loginPage.password).toHaveAttribute('type', 'password');
    await loginPage.toggleEye.click();
    await expect(loginPage.password).toHaveAttribute('type', 'text');
  });

  test('passenger cannot use the admin login page', async ({ page, loginPage }) => {
    await loginPage.adminLogin(users.passenger.email, users.passenger.password);
    await expect(page.getByText('This login is for administrators only.')).toBeVisible();
    await expect(page).not.toHaveURL(/\/admin$/);
  });
});

test.describe('Registration', () => {
  test('passenger registers, sees success message, is sent to /login @smoke', async ({ page, registerPage }) => {
    await registerPage.open();
    await registerPage.fillAndSubmit({ name: 'New Passenger', email: uniqueEmail('pax'), phone: randomPhone(), password: 'Abcd1234' });
    await expect(page.getByText('User registered successfully')).toBeVisible();
    await expect(page).toHaveURL(/\/login$/, { timeout: 8000 });
  });

  test('driver registration shows the approval notice and "awaiting approval" message', async ({ page, registerPage }) => {
    await registerPage.open();
    await registerPage.driverTab.click();
    await expect(registerPage.approvalNotice).toBeVisible();
    await registerPage.fillAndSubmit({ name: 'Driver Reg', email: uniqueEmail('drv'), phone: randomPhone(), password: 'Abcd1234' }, 'driver');
    await expect(page.getByText('Awaiting admin approval')).toBeVisible();
  });

  test('duplicate e-mail is rejected', async ({ page, registerPage }) => {
    await registerPage.open();
    await registerPage.fillAndSubmit({ name: 'Dup', email: users.passenger.email, phone: randomPhone(), password: 'Abcd1234' });
    await expect(page.getByText('User already exists')).toBeVisible();
  });

  for (const len of data.badPasswordLengths) {
    test(`password of ${len} characters is rejected by the server`, async ({ page, registerPage }) => {
      await registerPage.open();
      await registerPage.fillAndSubmit({ name: 'Len Test', email: uniqueEmail('len'), phone: randomPhone(), password: 'a'.repeat(len) });
      await expect(page.getByText('Password must be exactly 8 characters')).toBeVisible();
    });
  }

  test('password shorter than 6 is blocked by the browser', async ({ page, registerPage }) => {
    await registerPage.open();
    await registerPage.fillAndSubmit({ name: 'Short', email: uniqueEmail('short'), phone: randomPhone(), password: 'abc' });
    await expect(page).toHaveURL(/\/register$/);
    await expect(page.getByText(/registered/i)).toHaveCount(0);
  });

  test('?role=driver pre-selects the driver tab', async ({ page, registerPage }) => {
    await page.goto('/register?role=driver');
    await expect(registerPage.approvalNotice).toBeVisible();
  });
});

test.describe('Sessions & route guards', () => {
  test('logout clears the session and returns to the login page', async ({ page, loginPage, passengerDash }) => {
    await loginPage.open();
    await loginPage.login(users.passenger.email, users.passenger.password);
    await expect(page).toHaveURL(/\/passenger$/);
    await passengerDash.logoutBtn.click();
    await expect(page).toHaveURL(/\/login$/);
    await page.goto('/passenger');
    await expect(page).toHaveURL(/\/login$/);
  });

  for (const p of ['/passenger', '/driver', '/admin']) {
    test(`anonymous visitor on ${p} is redirected to /login`, async ({ page }) => {
      await page.goto(p);
      await expect(page).toHaveURL(/\/login$/);
    });
  }

  test('passenger opening /admin or /driver is sent back to /passenger', async ({ page, loginAs }) => {
    await loginAs(users.passenger);
    await page.goto('/admin');
    await expect(page).toHaveURL(/\/passenger$/);
    await page.goto('/driver');
    await expect(page).toHaveURL(/\/passenger$/);
  });
});
