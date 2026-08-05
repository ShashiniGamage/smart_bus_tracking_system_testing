const { BasePage } = require('./BasePage');

class RegisterPage extends BasePage {
  constructor(page) {
    super(page);
    this.name = page.getByPlaceholder('Full Name');
    this.email = page.getByPlaceholder('your@email.com');
    this.phone = page.getByPlaceholder('07X XXX XXXX');
    this.password = page.getByPlaceholder('Create a strong password');
    this.passengerTab = page.getByRole('button', { name: /Passenger$/ });
    this.driverTab = page.getByRole('button', { name: /Bus Driver/ });
    this.approvalNotice = page.getByText('Driver accounts require admin approval');
  }
  async open() { await this.goto('/register'); }
  async fillAndSubmit({ name, email, phone, password }, role = 'passenger') {
    if (role === 'driver') await this.driverTab.click();
    await this.name.fill(name);
    await this.email.fill(email);
    if (phone) await this.phone.fill(phone);
    await this.password.fill(password);
    await this.page.getByRole('button', { name: /^Register as/ }).click();
  }
}
module.exports = { RegisterPage };
