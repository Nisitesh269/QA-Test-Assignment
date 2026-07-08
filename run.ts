import { chromium } from 'playwright';

(async () => {
  const context = await chromium.launchPersistentContext(
    'C:\\Users\\Admin\\AppData\\Local\\Google\\Chrome\\User Data',
    {
      channel: 'chrome',
      headless: false,
    }
  );

  const page = await context.newPage();

  await page.goto('https://claude.ai/public/artifacts/1e02a9a5-4f20-4f19-a7ba-6c3f16c6eab9');

  await page.waitForTimeout(600000);
})();