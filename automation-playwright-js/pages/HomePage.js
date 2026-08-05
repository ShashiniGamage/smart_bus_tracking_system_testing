const { BasePage } = require('./BasePage');

class HomePage extends BasePage {
  constructor(page) {
    super(page);
    this.hero = page.locator('h1').first();
    this.nav = page.locator('nav');
    this.footer = page.locator('footer');
  }
  async open() { await this.goto('/'); }
  navLink(label) { return this.nav.getByRole('link', { name: label, exact: true }); }
}
module.exports = { HomePage };
