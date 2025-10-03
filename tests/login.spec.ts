import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/loginPage';

test('login test', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.goto();
  await loginPage.login('tomsmith', 'SuperSecretPassword!');
  await expect(page.locator('h2')).toContainText('Secure Area');
});
