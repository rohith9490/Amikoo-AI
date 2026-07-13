import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage.js';

test.describe('Login Page', () => {

  // Verify all required UI elements are present on the login page.
  test('renders email, password fields and login button', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();

    await expect(loginPage.emailInput).toBeVisible();
    await expect(loginPage.passwordInput).toBeVisible();
    await expect(loginPage.loginButton).toBeVisible();
  });

  // Valid credentials should redirect to the dashboard with a welcome greeting.
  test('successful login redirects to dashboard', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login(process.env.TEST_EMAIL, process.env.TEST_PASSWORD);

    await expect(page.getByText(/Welcome back/i)).toBeVisible();
  });

  // Invalid credentials should surface an error message to the user.
  test('shows error on invalid credentials', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login('invalid@test.com', 'wrongpassword');

    await expect(loginPage.errorMessage).toBeVisible();
  });

  // Submitting with no email should trigger a validation error.
  test('shows error when email is empty', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login('', 'somepassword');

    await expect(loginPage.errorMessage).toBeVisible();
  });

  // Submitting with no password should trigger a validation error.
  test('shows error when password is empty', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login('user@example.com', '');

    await expect(loginPage.errorMessage).toBeVisible();
  });

});
