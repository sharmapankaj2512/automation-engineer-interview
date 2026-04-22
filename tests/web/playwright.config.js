import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  use: {
    baseURL: process.env.STOREFRONT_URL || 'http://localhost:5173',
  },
  timeout: 30000,
});
