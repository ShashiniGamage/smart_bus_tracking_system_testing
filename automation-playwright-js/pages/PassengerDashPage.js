const { BasePage } = require('./BasePage');

class PassengerDashPage extends BasePage {
  constructor(page) {
    super(page);
    this.welcome = page.getByRole('heading', { name: /Welcome,/ });
    this.from = page.getByPlaceholder(/^From/);
    this.to = page.getByPlaceholder(/^To/);
    this.searchBtn = page.getByRole('button', { name: 'Search', exact: true });
    this.boardingSelect = page.locator('select');
    this.trackBtn = page.getByRole('button', { name: /Track This Bus/ });
    this.stopBtn = page.getByRole('button', { name: /^\s*Stop\s*$/ });
    this.logoutBtn = page.getByRole('button', { name: /Logout/ });
  }
  async open() { await this.goto('/passenger'); }
  async search(origin, destination) {
    await this.from.fill(origin);
    await this.to.fill(destination);
    await this.searchBtn.click();
  }
  busResult(busNumber) { return this.page.getByRole('button', { name: new RegExp(busNumber) }); }
  quickRoute(o, d) { return this.page.getByRole('button', { name: `${o} → ${d}` }); }
  async trackBus(busNumber, stopName) {
    await this.busResult(busNumber).click();
    await this.boardingSelect.selectOption(stopName);   // option value = stop name
    await this.trackBtn.click();
  }
}
module.exports = { PassengerDashPage };
