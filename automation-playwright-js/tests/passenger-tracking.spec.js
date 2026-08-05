const { test, expect } = require('../fixtures/customFixtures');
const { users, buses } = require('../fixtures/testData');

test.describe.configure({ mode: 'serial' });

test.describe('Passenger tracks a bus', () => {
  test.beforeEach(async ({ loginAs, passengerDash }) => {
    await loginAs(users.passenger);
    await passengerDash.open();
    await passengerDash.search('Kandy', 'Colombo');
  });

  test('selecting a bus shows the boarding-stop list with all stops @smoke', async ({ passengerDash }) => {
    await passengerDash.busResult(buses.activeDriver.bus_number).click();
    const options = passengerDash.boardingSelect.locator('option');
    await expect(options.filter({ hasText: 'Kandy' }).first()).toBeAttached();
    await expect(options.filter({ hasText: 'Kegalle' })).toBeAttached();
    await expect(options.filter({ hasText: 'Colombo' })).toBeAttached();
  });

  test('Track This Bus without choosing a stop asks for a stop', async ({ page, passengerDash }) => {
    await passengerDash.busResult(buses.activeDriver.bus_number).click();
    await passengerDash.trackBtn.click();
    await expect(page.getByText('Select your boarding stop first')).toBeVisible();
  });

  test('subscribe to a bus -> live panel appears @smoke', async ({ page, passengerDash }) => {
    await passengerDash.trackBus(buses.activeDriver.bus_number, 'Colombo');
    await expect(page.getByText(/Tracking TEST-ACT-1 from Colombo/)).toBeVisible();
    await expect(page.getByRole('heading', { name: /Live — TEST-ACT-1/ })).toBeVisible();
  });

  test('stop tracking removes the live panel', async ({ page, passengerDash }) => {
    await passengerDash.trackBus(buses.activeDriver.bus_number, 'Colombo');
    await expect(page.getByRole('heading', { name: /Live — TEST-ACT-1/ })).toBeVisible();
    await passengerDash.stopBtn.click();
    await expect(page.getByText('Tracking stopped')).toBeVisible();
    await expect(page.getByRole('heading', { name: /Live — TEST-ACT-1/ })).toHaveCount(0);
  });
});
