const { BasePage } = require('./BasePage');

class AdminDashPage extends BasePage {
  constructor(page) {
    super(page);
    this.logoutBtn = page.getByRole('button', { name: /Logout/ });
  }
  async open() { await this.goto('/admin'); }
  tab(label) { return this.page.getByRole('button', { name: label }); }   // 'Dashboard' | 'Drivers' | 'Routes'
  async openTab(label) { await this.tab(label).click(); }
  stat(label) { return this.page.getByText(label, { exact: true }); }
  driverRow(email) { return this.page.getByRole('row').filter({ hasText: email }); }
  async approveDriver(email) { await this.driverRow(email).getByRole('button', { name: /Approve/ }).click(); }
  async rejectDriver(email) { await this.driverRow(email).getByRole('button', { name: /Reject/ }).click(); }
  /** The card of one route on the "Routes" tab */
  routeCard(routeName) {
    return this.page.getByRole('heading', { name: routeName, exact: true })
      .locator('xpath=ancestor::div[.//button[contains(., "Approve")]][1]');
  }
  /** Card that still exists after the buttons disappear (to check the status badge) */
  routeCardAny(routeName) { return this.page.locator('div.border-2').filter({ hasText: routeName }); }
  async approveRoute(name) { await this.routeCard(name).getByRole('button', { name: /^\s*Approve\s*$/ }).click(); }
  async rejectRoute(name) { await this.routeCard(name).getByRole('button', { name: /Reject/ }).click(); }
}
module.exports = { AdminDashPage };
