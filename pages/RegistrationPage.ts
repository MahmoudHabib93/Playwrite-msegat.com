import { Page, Locator } from '@playwright/test';

export class RegistrationPage {
  readonly page: Page;
  readonly fullNameInput: Locator;
  readonly emailInput: Locator;
  readonly phoneInput: Locator;
  readonly passwordInput: Locator;
  readonly confirmPasswordInput: Locator;
  readonly registerButton: Locator;

  constructor(page: Page) {
    this.page = page;
    // Guessing generic fields for Msegat registration
    this.fullNameInput = page.locator('input[formcontrolname="fullName"], input[name="fullName"], input[name="name"]');
    this.emailInput = page.locator('input[formcontrolname="email"], input[type="email"]');
    this.phoneInput = page.locator('input[formcontrolname="phone"], input[type="tel"]');
    this.passwordInput = page.locator('input[formcontrolname="password"], input[type="password"]').first();
    this.confirmPasswordInput = page.locator('input[formcontrolname="passwordConfirmation"], input[name="confirmPassword"]');
    this.registerButton = page.locator('button[type="submit"], button:has-text("Register")');
  }

  async goto() {
    await this.page.goto('https://testing.msegat.com/register'); // adjust path if necessary
  }

  async register(fullName, email, phone, password) {
    await this.fullNameInput.fill(fullName);
    await this.emailInput.fill(email);
    await this.phoneInput.fill(phone);
    await this.passwordInput.fill(password);
    await this.confirmPasswordInput.fill(password);
    await this.registerButton.click();
  }
}
