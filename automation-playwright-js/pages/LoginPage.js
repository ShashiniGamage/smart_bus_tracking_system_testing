const { BasePage } = require('./BasePage');

class LoginPage extends BasePage {
  constructor(page) {
    super(page);
    this.email = page.getByPlaceholder('your@email.com');
    this.password = page.getByPlaceholder('Enter your password');
    this.submit = page.getByRole('button', { name: 'Login to Dashboard' });
    this.heading = page.getByRole('heading', { name: 'Welcome Back' });
    this.toggleEye = page.locator('input[placeholder="Enter your password"] ~ button');
  }
  async open() { await this.goto('/login'); }
  async login(email, password) {
    await this.email.fill(email);
    await this.password.fill(password);
    await this.submit.click();
  }
  /** Admin has its own hidden page */
  async adminLogin(email, password) {
    await this.goto('/admin-access');
    await this.page.getByPlaceholder('admin@email.com').fill(email);
    await this.page.getByPlaceholder('Enter password').fill(password);
    await this.page.getByRole('button', { name: 'Access Admin Panel' }).click();
  }
}
module.exports = { LoginPage };
