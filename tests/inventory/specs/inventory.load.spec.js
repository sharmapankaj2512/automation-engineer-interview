import { test, expect } from '@playwright/test';

test('products are visible after page load', async ({ page }) => {
  await page.goto('/');
  const count = await page.evaluate(
    () => document.querySelectorAll('[data-testid^="product-row-"]').length
  );
  expect(count).toBe(2);
});
