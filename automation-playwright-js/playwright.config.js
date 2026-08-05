// @ts-check
const { defineConfig, devices } = require('@playwright/test');
const path = require('path');
require('dotenv').config();

const PORT = process.env.TEST_PORT || 5055;
const BACKEND_DIR = path.resolve(__dirname, process.env.BACKEND_DIR || '../../SmartBus_Tracking_System/backend');

module.exports = defineConfig({
  testDir: './tests',
  timeout: 45_000,
  expect: { timeout: 10_000 },
  // Tests share one database and depend on seeded data, so run them one by one, in order.
  fullyParallel: false,
  workers: 1,
  retries: process.env.CI ? 1 : 0,
  reporter: [
    ['list'],
    ['html', { outputFolder: `reports/html-${process.env.REPORT_NAME || 'all'}`, open: 'never' }],
    ['json', { outputFile: `reports/results-${process.env.REPORT_NAME || 'all'}.json` }],
  ],
  outputDir: 'reports/artifacts',
  globalSetup: require.resolve('./global-setup'),

  use: {
    baseURL: `http://127.0.0.1:${PORT}`,
    headless: true,
    screenshot: 'only-on-failure',
    video: process.env.NO_VIDEO ? 'off' : 'retain-on-failure',
    trace: 'retain-on-failure',
    permissions: ['geolocation'],
    geolocation: { latitude: 7.2906, longitude: 80.6337 }, // Kandy
    locale: 'en-LK',
  },

  projects: [
    {
      name: 'firefox',
      use: {
        ...devices['Desktop Firefox'],
      },
    },
    {
      name: 'chromium',
      use: {
        ...devices['Desktop Chrome'],
        launchOptions: process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {},
      },
    },
  ],
  // Starts YOUR backend against the TEST database. It also serves frontend/dist on the same port.
  webServer: {
    command: 'node server.js',
    cwd: BACKEND_DIR,
    url: `http://127.0.0.1:${PORT}/api/tracking/routes-data`,
    reuseExistingServer: false,
    timeout: 60_000,
    env: {
      PORT: String(PORT),
      DB_HOST: process.env.DB_HOST || '127.0.0.1',
      DB_PORT: process.env.DB_PORT || '3306',
      DB_USER: process.env.DB_USER || 'root',
      DB_PASSWORD: process.env.DB_PASSWORD || '',
      DB_NAME: process.env.DB_NAME || 'lankabus_test_db',
      JWT_SECRET: process.env.JWT_SECRET || 'test-secret',
    },
  },
});
