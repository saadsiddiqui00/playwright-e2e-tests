# Playwright E2E Tests

End-to-end tests for the demo web shop [saucedemo.com](https://www.saucedemo.com), written with **Playwright** in **JavaScript**.
The tests use the **Page Object Model** and run automatically on every push with **GitHub Actions**.

## What is tested

| Area | Test | What it checks |
|---|---|---|
| Login | valid user can log in | Correct login opens the product page |
| Login | wrong password shows an error | Error message for a wrong password |
| Login | locked out user cannot log in | Error message for a blocked user |
| Login | empty username shows an error | Validation of an empty field |
| Shop | adding a product updates the cart badge | Cart counter goes to 1 |
| Shop | removing a product clears the cart badge | Cart counter disappears again |
| Shop | sorting by price (low to high) | Prices are in the right order |
| Shop | complete a checkout end to end | Full order flow until "Thank you for your order!" |
| Shop | checkout without first name | Form validation in checkout |

## Project structure

```
pages/LoginPage.js       Page Object for the login page
tests/login.spec.js      Login tests
tests/shop.spec.js       Cart, sorting and checkout tests
playwright.config.js     Settings (base URL, browser, reports)
.github/workflows/       CI pipeline (GitHub Actions)
```

## How to run

```bash
npm install
npx playwright install chromium
npx playwright test
npx playwright show-report
```

Node.js must be installed.

## Tools

Playwright · JavaScript · Page Object Model · GitHub Actions (CI)
