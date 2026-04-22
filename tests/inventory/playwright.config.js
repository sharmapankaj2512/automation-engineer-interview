import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './specs',
  use: {
    baseURL: process.env.INVENTORY_URL || 'http://localhost:5174',
  },
  timeout: 10000,
});
