const base = require('@playwright/test');
const fs = require('fs');
const path = require('path');
const { loginOrThrow } = require('../utils/apiHelpers');
const { LoginPage } = require('../pages/LoginPage');
const { RegisterPage } = require('../pages/RegisterPage');
const { HomePage } = require('../pages/HomePage');
const { PassengerDashPage } = require('../pages/PassengerDashPage');
const { DriverDashPage } = require('../pages/DriverDashPage');
const { AdminDashPage } = require('../pages/AdminDashPage');
const { LiveRoutePage } = require('../pages/LiveRoutePage');

exports.test = base.test.extend({
  seed: async ({}, use) => {
    await use(JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'test-data', 'seed.json'), 'utf8')));
  },

  loginAs: async ({ page }, use) => {
    await use(async (user) => {
      const data = await loginOrThrow(user.email, user.password);
      await page.goto('/');
      await page.evaluate((d) => localStorage.setItem('lmt_user', JSON.stringify(d)), data);
      return data;
    });
  },

  loginPage:     async ({ page }, use) => use(new LoginPage(page)),
  registerPage:  async ({ page }, use) => use(new RegisterPage(page)),
  homePage:      async ({ page }, use) => use(new HomePage(page)),
  passengerDash: async ({ page }, use) => use(new PassengerDashPage(page)),
  driverDash:    async ({ page }, use) => use(new DriverDashPage(page)),
  adminDash:     async ({ page }, use) => use(new AdminDashPage(page)),
  liveRoute:     async ({ page }, use) => use(new LiveRoutePage(page)),
});

exports.expect = base.expect;
