import { test, expect } from '@playwright/test';

test('a first visit does not interrupt the calculator with a star prompt', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('link', { name: 'View source code on GitHub' })).toBeVisible();
  // The former first-visit prompt opened after 1.5 seconds.
  await page.waitForTimeout(2000);
  await expect(page.getByRole('dialog', { name: /enjoying the bangladesh tax calculator/i })).toHaveCount(0);
});
