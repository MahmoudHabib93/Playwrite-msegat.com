import { Page, Locator } from '@playwright/test';

export class LoginPage {
  readonly page: Page;
  readonly emailInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;
  readonly registerLink: Locator;

  constructor(page: Page) {
    this.page = page;
    // Base locators, adjust if testing.msegat.com uses different IDs or form controls
    this.emailInput = page.locator('input[type="email"], input[formcontrolname="email"], input[name="email"]');
    this.passwordInput = page.locator('input[type="password"], input[formcontrolname="password"], input[name="password"]');
    this.loginButton = page.locator('button[type="submit"], button:has-text("Login")');
    this.registerLink = page.locator('a[href*="register"], a:has-text("Register")');
  }

  async goto() {
    await this.page.goto('https://testing.msegat.com/login'); // update path if different
  }

  async login(email: string, password: string) {
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }

  async clickRegister() {
    await this.registerLink.click();
  }
}
