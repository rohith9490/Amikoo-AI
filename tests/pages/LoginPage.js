// Page Object for the Bug Tracker Login page.
// All locators and actions for /login are defined here.
// Tests should never reference raw selectors directly.

export class LoginPage {
  constructor(page) {
    this.page           = page;
    this.emailInput     = page.getByRole('textbox', { name: /email/i });
    this.passwordInput  = page.locator('input[type="password"]');
    this.loginButton    = page.getByRole('button', { name: /login/i });
    this.errorMessage   = page.getByRole('alert');
  }

  // Navigate to the login page and wait until fully loaded.
  async goto() {
    await this.page.goto('/login');
    await this.page.waitForLoadState('networkidle');
  }

  // Fill in credentials and submit the login form.
  async login(email, password) {
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }
}
