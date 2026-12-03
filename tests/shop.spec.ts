import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.goto('/');
  await page.getByTestId('username').fill('standard_user');
  await page.getByTestId('password').fill('secret_sauce');
  await page.getByTestId('login-button').click();
  await expect(page).toHaveURL(/inventory\.html/);
});

test('sorting by price low-to-high actually orders prices ascending', async ({ page }) => {
  await page.getByTestId('product-sort-container').selectOption('lohi');
  const prices = await page.locator('.inventory_item_price').allTextContents();
  const values = prices.map((p) => parseFloat(p.replace('$', '')));
  const sorted = [...values].sort((a, b) => a - b);
  expect(values).toEqual(sorted);
});

test('adding the backpack shows badge 1 and the item in the cart', async ({ page }) => {
  await page.getByTestId('add-to-cart-sauce-labs-backpack').click();
  await expect(page.getByTestId('shopping-cart-badge')).toHaveText('1');
  await page.getByTestId('shopping-cart-link').click();
  await expect(page.locator('.cart_item')).toHaveCount(1);
  await expect(page.locator('.cart_item')).toContainText('Sauce Labs Backpack');
});

test('adding two items then removing one leaves one in the cart', async ({ page }) => {
  await page.getByTestId('add-to-cart-sauce-labs-backpack').click();
  await page.getByTestId('add-to-cart-sauce-labs-bike-light').click();
  await expect(page.getByTestId('shopping-cart-badge')).toHaveText('2');
  await page.getByTestId('shopping-cart-link').click();
  await page.getByTestId('remove-sauce-labs-bike-light').click();
  await expect(page.locator('.cart_item')).toHaveCount(1);
  await expect(page.getByTestId('shopping-cart-badge')).toHaveText('1');
});

test('product detail page shows the same name and price as the list', async ({ page }) => {
  await page.locator('[data-test="item-4-title-link"]').click();
  await expect(page.locator('.inventory_details_name')).toHaveText('Sauce Labs Backpack');
  await expect(page.locator('.inventory_details_price')).toHaveText('$29.99');
});
