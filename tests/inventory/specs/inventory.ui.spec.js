import { test, expect } from '@playwright/test';

test('update stock for USB-C Cable', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByTestId('product-row-2')).toBeVisible();

  const stockInput = page.locator('input[type="number"]').first();
  const saveButton = page.locator('button').first();

  await stockInput.fill('3');
  await saveButton.click();
  await page.waitForResponse('**/products/*/stock');

  const updatedStock = await page.evaluate(() => {
    const inputs = document.querySelectorAll('input[type="number"]');
    return inputs[1].value;
  });
  expect(updatedStock).toBe('3');
});
