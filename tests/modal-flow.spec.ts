import { test, expect } from '@playwright/test';
import { gotoTab } from './utils/helpers';

test.describe('Modal Confirmation Flow', () => {
  test('nested modal confirms, both modals close, and result shows confirmed', async ({ page }) => {
    await page.goto('/');
    await gotoTab(page, 'Responsive');

    await page.getByRole('button', { name: 'Open Modal' }).click();

    const firstModalHeading = page.getByText('Confirmation Required', { exact: true });
    await expect(firstModalHeading).toBeVisible();

    await page.getByRole('button', { name: 'Show Details' }).click();

    const nestedModalHeading = page.getByText('Final Confirmation', { exact: true });
    await expect(nestedModalHeading).toBeVisible();

    await page.getByRole('button', { name: 'Confirm', exact: true }).click();

    await expect(firstModalHeading).toBeHidden();
    await expect(nestedModalHeading).toBeHidden();

    await expect(page.getByText(/result:\s*confirmed/i)).toBeVisible();
  });
});
