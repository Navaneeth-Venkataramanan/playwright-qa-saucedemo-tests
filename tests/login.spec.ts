import { test, expect, type Page } from '@playwright/test';

const PASSWORD = 'secret_sauce';

async function login(page: Page, username: string, password = PASSWORD) {
  await page.goto('/');
  await page.getByTestId('username').fill(username);
  await page.getByTestId('password').fill(password);
  await page.getByTestId('login-button').click();
}

test('standard user logs in and lands on the product list', async ({ page }) => {
  await login(page, 'standard_user');
  await expect(page).toHaveURL(/inventory\.html/);
  await expect(page.locator('.inventory_item')).toHaveCount(6);
});

test('wrong password shows a clear error and stays on login', async ({ page }) => {
  await login(page, 'standard_user', 'wrong-password');
  await expect(page.getByTestId('error')).toContainText(
    'Username and password do not match any user in this service',
  );
  await expect(page).toHaveURL('https://www.saucedemo.com/');
});

test('locked-out user gets a locked-out message, not a silent failure', async ({ page }) => {
  await login(page, 'locked_out_user');
  await expect(page.getByTestId('error')).toContainText('Sorry, this user has been locked out');
});

test('logout returns to the login page', async ({ page }) => {
  await login(page, 'standard_user');
  await page.locator('#react-burger-menu-btn').click();
  await page.locator('#logout_sidebar_link').click();
  await expect(page.getByTestId('login-button')).toBeVisible();
});
