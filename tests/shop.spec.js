const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');

test.describe('Shop', () => {
  test.beforeEach(async ({ page }) => {
    const login = new LoginPage(page);
    await login.open();
    await login.login('standard_user', 'secret_sauce');
    await expect(page).toHaveURL(/inventory\.html/);
  });

  test('adding a product updates the cart badge', async ({ page }) => {
    await page.getByTestId('add-to-cart-sauce-labs-backpack').click();
    await expect(page.locator('.shopping_cart_badge')).toHaveText('1');
  });

  test('removing a product clears the cart badge', async ({ page }) => {
    await page.getByTestId('add-to-cart-sauce-labs-backpack').click();
    await page.getByTestId('remove-sauce-labs-backpack').click();
    await expect(page.locator('.shopping_cart_badge')).toHaveCount(0);
  });

  test('sorting by price (low to high) orders the products correctly', async ({ page }) => {
    await page.locator('.product_sort_container').selectOption('lohi');

    const priceTexts = await page.locator('.inventory_item_price').allTextContents();
    const prices = priceTexts.map((p) => parseFloat(p.replace('$', '')));
    const sorted = [...prices].sort((a, b) => a - b);
    expect(prices).toEqual(sorted);
  });

  test('user can complete a checkout end to end', async ({ page }) => {
    await page.getByTestId('add-to-cart-sauce-labs-backpack').click();
    await page.locator('.shopping_cart_link').click();
    await page.getByTestId('checkout').click();

    await page.getByTestId('firstName').fill('Saad');
    await page.getByTestId('lastName').fill('Tester');
    await page.getByTestId('postalCode').fill('98693');
    await page.getByTestId('continue').click();
    await page.getByTestId('finish').click();

    await expect(page.locator('.complete-header')).toHaveText('Thank you for your order!');
  });

  test('checkout without first name shows an error', async ({ page }) => {
    await page.getByTestId('add-to-cart-sauce-labs-backpack').click();
    await page.locator('.shopping_cart_link').click();
    await page.getByTestId('checkout').click();
    await page.getByTestId('continue').click();

    await expect(page.getByTestId('error')).toContainText('First Name is required');
  });
});
