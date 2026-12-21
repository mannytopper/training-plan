const { test, expect } = require('@playwright/test');

test('a guided workout remains in History after reloading', async ({ page, baseURL }) => {
  // This test uses a fresh browser context and no live Spotify or Drive services.
  await page.route('**/*', route =>
    new URL(route.request().url()).origin === baseURL ? route.continue() : route.abort()
  );

  await page.goto('/preview/');
  const historyTab = page.getByRole('navigation').getByRole('button', { name: /History/ });
  const savedEntry = page.locator('details > summary').filter({ hasText: /Upper Body.*1 rounds?.*Guided/s });

  await historyTab.click();
  await expect(savedEntry).toHaveCount(0);
  await page.getByRole('navigation').getByRole('button', { name: /Home/ }).click();

  await page.getByRole('button', { name: /Start upper body/i }).click();
  await page.getByRole('button', { name: /Complete round & continue/i }).click();
  await page.getByRole('button', { name: /Finish & save workout/i }).click();
  await page.getByRole('alertdialog', { name: 'Finish workout' })
    .getByRole('button', { name: 'Save workout' }).click();
  await expect(page.getByText('SESSION SAVED')).toBeVisible();

  await historyTab.click();
  await expect(savedEntry).toHaveCount(1);
  await page.reload();
  await historyTab.click();
  await expect(savedEntry).toHaveCount(1);
  await expect(savedEntry).toBeVisible();
});
