// pages/LoginPage.js

class LoginPage {
  constructor(page) {
    this.page = page;
  }

  async login(username, password) {
    await this.page.goto('https://smoc.actilligence.com/ccc/main.htm#!/');
    await this.page.getByRole('textbox', { name: 'User Name' }).click();
    await this.page.getByRole('textbox', { name: 'User Name' }).fill(username);
    await this.page.getByRole('textbox', { name: 'User Name' }).press('Tab');
    await this.page.getByRole('textbox', { name: 'Password' }).fill(password);
    await this.page.getByRole('link', { name: 'input Login' }).click();
  }
}

module.exports = { LoginPage };
