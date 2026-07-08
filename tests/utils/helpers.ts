import { Page, expect } from '@playwright/test';

export async function gotoTab(page: Page, tabName: string) {
  const tab = page.getByRole('tab', { name: tabName }).or(
    page.getByRole('button', { name: tabName })
  );
  await tab.first().click();
  await expect(tab.first()).toBeVisible();
}


export async function waitForLoadingToFinish(page: Page) {
  const loadingIndicator = page.getByText(/loading/i).or(
    page.locator('[aria-busy="true"], [data-loading="true"]')
  );

  try {
    await loadingIndicator.first().waitFor({ state: 'visible', timeout: 1000 });
    await loadingIndicator.first().waitFor({ state: 'hidden', timeout: 10_000 });
  } catch {
  }
}
