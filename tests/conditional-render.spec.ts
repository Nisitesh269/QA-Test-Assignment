import { test, expect } from '@playwright/test';
import { gotoTab } from './utils/helpers';

test.describe('Conditional Login Flow', () => {
  test('admin and standard logins render the correct, mutually exclusive panel', async ({ page }) => {
  
    await page.goto('/');
    await gotoTab(page, 'Flaky Selectors');

    const adminPanel = page.getByText('Admin Panel', { exact: true });
    const standardPanel = page.getByText('User Dashboard', { exact: true });
    const logoutButton = page.getByRole('button', { name: 'Logout' });

 
    if (await logoutButton.isVisible().catch(() => false)) {
      await logoutButton.click();
    }
    await page.getByRole('button', { name: 'Admin User' }).click();

    await expect(page.getByText(/welcome,\s*admin user!?/i)).toBeVisible();
    await expect(adminPanel).toBeVisible();
    await expect(standardPanel).toBeHidden();

    await logoutButton.click();

    await page.getByRole('button', { name: 'Standard User' }).click();

    await expect(page.getByText(/welcome,\s*standard user!?/i)).toBeVisible();
    await expect(standardPanel).toBeVisible();
    await expect(adminPanel).toBeHidden();
  });
});
