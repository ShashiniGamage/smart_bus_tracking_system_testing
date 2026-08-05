const { BasePage } = require('./BasePage');

class LiveRoutePage extends BasePage {
  constructor(page) {
    super(page);
    this.heading = page.getByRole('heading', { name: 'Live Bus Tracking' });
  }
  async open() { await this.goto('/live'); }
}
module.exports = { LiveRoutePage };
