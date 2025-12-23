import baseConfig from './playwright.config';
import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  ...baseConfig,                 // ← extends default config, NO duplication

  grep: /@mobile/,               // ← only mobile tests

  projects: [
    {
      name: 'iphone',
      use: { ...devices['iPhone 15 Pro'] },
    },
    {
      name: 'ipad',
      use: { ...devices['iPad Pro 11'] },
    },
  ],
});
