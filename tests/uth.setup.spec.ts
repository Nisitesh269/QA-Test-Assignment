import { test } from '@playwright/test';

test('Login to Claude', async ({ page }) => {
  await page.goto('https://claude.ai');

  await page.pause();

  await page.context().storageState({ path: 'auth.json' });
});