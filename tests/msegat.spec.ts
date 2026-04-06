import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { RegistrationPage } from '../pages/RegistrationPage';

test.describe('Msegat Authentication Flow', () => {
  test('Successful registration', async ({ page }) => {
    const registrationPage = new RegistrationPage(page);
    await registrationPage.goto();
    
    // Using placeholder test data
    await registrationPage.register('Test User', 'testuser123@example.com', '+966500000000', 'Password123!');
    
    // Assert on successful registration, e.g., redirection to login or dashboard
    await expect(page).toHaveURL(/.*login|.*dashboard/);
  });

  test('Successful login', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    
    await loginPage.login('testuser123@example.com', 'Password123!');
    
    // Assert successful login
    await expect(page).toHaveURL(/.*dashboard/);
  });
});
