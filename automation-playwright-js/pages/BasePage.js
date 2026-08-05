class BasePage {
  constructor(page) { this.page = page; }
  async goto(url = '/') { await this.page.goto(url); }
 
  message(text) { return this.page.getByText(text).first(); }
}
module.exports = { BasePage };
