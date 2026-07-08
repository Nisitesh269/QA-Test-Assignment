import { test, expect } from '@playwright/test';
import { gotoTab } from './utils/helpers';

test.describe('Delayed Button Flow', () => {
  test('confirm action becomes enabled after processing and can be completed', async ({ page }) => {
    await page.goto('/');
    await gotoTab(page, 'Timing Challenges');

    const startButton = page.getByRole('button', { name: 'Start Process' });
    await startButton.click();

    const confirmButton = page.getByRole('button', { name: /confirm action/i });

    await expect(confirmButton).toBeEnabled({ timeout: 8_000 });

    const confirmationsBefore = await page.getByText(/confirmations:\s*\d+/i).textContent();

    await confirmButton.click();

    await expect(page.getByText(/success/i)).toBeVisible();

    if (confirmationsBefore) {
      await expect(page.getByText(/confirmations:\s*\d+/i)).not.toHaveText(confirmationsBefore);
    }
  });
});
