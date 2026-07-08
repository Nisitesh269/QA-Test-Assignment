import { test, expect } from '@playwright/test';
import { gotoTab } from './utils/helpers';

test.describe('Load and Verify List Items', () => {
  test('loading more items three times yields 15 items with mixed statuses', async ({ page }) => {
    await page.goto('/');
    await gotoTab(page, 'Timing Challenges');

    const loadMoreButton = page.getByRole('button', { name: 'Load More Items' });

    const listItems = page.getByText(/^Item \d+$/);
    const totalItemsLabel = page.getByText(/total items:\s*\d+/i);

    for (let click = 1; click <= 3; click++) {
      const countBefore = await listItems.count();
      await loadMoreButton.click();

      await expect
        .poll(async () => listItems.count(), { timeout: 10_000 })
        .toBeGreaterThan(countBefore);
    }

    await expect(listItems).toHaveCount(15);
    await expect(totalItemsLabel).toHaveText(/total items:\s*15/i);

    await expect(page.getByText('active', { exact: true }).first()).toBeVisible();
    await expect(page.getByText('pending', { exact: true }).first()).toBeVisible();
  });
});
