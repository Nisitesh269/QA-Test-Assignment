import { test } from '@playwright/test';

test('login', async ({ page }) => {
  await page.goto('https://claude.ai');
 
  await page.pause();
  await page.context().storageState({ path: 'auth.json' });
});