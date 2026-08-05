const { BasePage } = require('./BasePage');

class DriverDashPage extends BasePage {
  constructor(page) {
    super(page);
    this.startTripBtn = page.getByRole('button', { name: /Start Trip/ });
    this.scheduleSelect = page.locator('select').first();
    this.activeTripHeading = page.getByRole('heading', { name: 'Active Trip' });
    this.reportDelayBtn = page.getByRole('button', { name: /Report Delay/ });
    this.endTripBtn = page.getByRole('button', { name: /End Trip/ });
    this.cancelTripBtn = page.getByRole('button', { name: /Cancel Trip/ });
    // bus form
    this.busNumber = page.getByPlaceholder('ND-1234');
    this.busType = page.getByPlaceholder('Ordinary / AC Express / Semi-Luxury');
    this.busCapacity = page.getByPlaceholder('54');
    this.registerBusBtn = page.locator('form button[type="submit"]');
    // delay modal
    this.delayReason = page.getByPlaceholder(/e\.g\. Heavy traffic near/);
    this.delayMinutes = page.locator('div.fixed form input[type="number"]');   // works for old and new delay form
    this.delaySubmit = page.getByRole('button', { name: 'Report', exact: true });
  }
  async open() { await this.goto('/driver'); }
  tab(label) { return this.page.getByRole('button', { name: label }); }   // 'Trips' | 'My Bus' | 'Routes' | 'Schedules'
  async openTab(label) { await this.tab(label).click(); }
  async registerBus({ bus_number, type, capacity }) {
    await this.busNumber.fill(bus_number);
    await this.busType.fill(type);
    await this.busCapacity.fill(String(capacity));
    await this.registerBusBtn.click();
  }
  async startTripFromSchedule(scheduleId) {
    await this.scheduleSelect.selectOption(String(scheduleId));
    await this.startTripBtn.click();
  }
  async reportDelay(reason, minutes) {
    await this.reportDelayBtn.click();
    await this.delayReason.fill(reason);
    await this.delayMinutes.fill(String(minutes));
    await this.delaySubmit.click();
  }
}
module.exports = { DriverDashPage };
