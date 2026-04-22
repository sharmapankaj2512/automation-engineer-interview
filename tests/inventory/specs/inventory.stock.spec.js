import { test, expect } from '@playwright/test';

test.beforeAll(async ({ request }) => {
  await request.post('/products/1/stock', { data: { stock: 10 } });
});

test('can set stock to zero', async ({ page }) => {
  await page.goto('/');
  await page.getByTestId('stock-input-1').fill('0');
  await page.getByTestId('save-button-1').click();
  await page.waitForResponse('**/products/1/stock');
  const value = await page.getByTestId('stock-input-1').inputValue();
  expect(value).toBe('0');
});

test('stock is zero from previous test', async ({ page }) => {
  await page.goto('/');
  const value = await page.getByTestId('stock-input-1').inputValue();
  expect(value).toBe('0');
});
