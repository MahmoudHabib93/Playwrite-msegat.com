# Msegat Playwright POM Framework

This is a clean, simple Playwright automation project leveraging TypeScript and the **Page Object Model (POM)** design pattern. It demonstrates the ability to scaffold a modern UI testing framework from scratch.

## Project Structure

```text
├── playwright.config.ts      # Main Playwright configuration (browsers, retries, etc.)
├── package.json              # Project dependencies
├── pages/                    # Page Object Models
│   ├── LoginPage.ts          # Locators and methods for the Login page
│   └── RegistrationPage.ts   # Locators and methods for the Registration page
└── tests/                    # E2E Test Specs
    └── msegat.spec.ts        # Test execution using the Page Objects
```

## Setup & Running the Tests

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Install Playwright Browsers** (if missing)
   ```bash
   npx playwright install
   ```

3. **Run the Tests** (Headless mode)
   ```bash
   npx playwright test
   ```

4. **Run the Tests with UI Mode** (Visual debugger)
   ```bash
   npx playwright test --ui
   ```

## Key Highlights

- **Maintainability:** Selectors and page-specific logic are decoupled from test assertions.
- **TypeScript First:** taking advantage of strict typing and fast in-editor feedback.
- **Scalable:** Easy to add new page objects (e.g., `DashboardPage`, `ProfilePage`) out of the box.
