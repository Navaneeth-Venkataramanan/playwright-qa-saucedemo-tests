import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.goto('/');
  await page.getByTestId('username').fill('standard_user');
  await page.getByTestId('password').fill('secret_sauce');
  await page.getByTestId('login-button').click();
  await page.getByTestId('add-to-cart-sauce-labs-backpack').click();
  await page.getByTestId('shopping-cart-link').click();
  await page.getByTestId('checkout').click();
});

test('full checkout journey ends on the order-confirmation page', async ({ page }) => {
  await page.getByTestId('firstName').fill('Navaneeth');
  await page.getByTestId('lastName').fill('Test');
  await page.getByTestId('postalCode').fill('SW1A 1AA');
  await page.getByTestId('continue').click();
  await expect(page.locator('.summary_subtotal_label')).toContainText('$29.99');
  await page.getByTestId('finish').click();
  await expect(page.getByTestId('complete-header')).toHaveText('Thank you for your order!');
});

test('checkout without a first name blocks progress with an error', async ({ page }) => {
  await page.getByTestId('lastName').fill('Test');
  await page.getByTestId('postalCode').fill('SW1A 1AA');
  await page.getByTestId('continue').click();
  await expect(page.getByTestId('error')).toContainText('First Name is required');
  await expect(page).toHaveURL(/checkout-step-one\.html/);
});

test('cancelling from checkout step two returns to the cart', async ({ page }) => {
  await page.getByTestId('firstName').fill('Navaneeth');
  await page.getByTestId('lastName').fill('Test');
  await page.getByTestId('postalCode').fill('SW1A 1AA');
  await page.getByTestId('continue').click();
  await page.getByTestId('cancel').click();
  await expect(page).toHaveURL(/inventory\.html/);
});
