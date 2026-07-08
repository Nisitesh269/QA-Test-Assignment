import { test, expect } from '@playwright/test';
import { gotoTab } from './utils/helpers';

test.describe('Dynamic ID Handling', () => {
  test('selecting an item by name survives ID regeneration', async ({ page }) => {
    await page.goto('/');
    await gotoTab(page, 'Flaky Selectors');
    const dynamicIdsCard = page.locator('div', { has: page.getByText('Dynamic IDs', { exact: false }) }).first();
    const regenerateButton = dynamicIdsCard.getByRole('button', { name: 'Regenerate All IDs' });

    for (let i = 0; i < 3; i++) {
      await regenerateButton.click();
    }

    const betaItem = dynamicIdsCard.getByText('Beta', { exact: true });
    await betaItem.click();

    await expect(dynamicIdsCard.getByText(/selected:\s*beta/i)).toBeVisible();
  });
});
