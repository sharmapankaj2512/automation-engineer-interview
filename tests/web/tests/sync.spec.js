import { test, expect, chromium } from '@playwright/test';

test('stock change in Inventory Manager reflects on Storefront in real-time', async () => {
  const browser = await chromium.launch();

  // TODO 1: Create a browser context for Inventory Manager (http://localhost:5174)
  // and navigate to it

  // TODO 2: Create a second browser context for Storefront (http://localhost:5173)
  // and navigate to it

  // TODO 3: In the Inventory Manager context, set stock for product 1 to 0
  // and click Save. Wait for the POST request to complete.

  // TODO 4: In the Storefront context, assert that the availability badge
  // for product 1 shows "Out of Stock" (data-testid="availability-badge-1")
  // Hint: use waitFor to handle the real-time update

  await browser.close();
});
