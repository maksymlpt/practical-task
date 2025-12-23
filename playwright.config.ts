import 'dotenv/config';
import { defineConfig, devices } from '@playwright/test'; 
import { RPconfig } from './reportportal.config';

export default defineConfig({
  testDir: './src/tests',
  fullyParallel: true,
  forbidOnly: !!process.env['CI'],
  retries: process.env['CI'] ? 2 : 0,
  workers: process.env['CI'] ? 1 : undefined,
  timeout: 60000,

  reporter: [
    ['html', { open: 'never', outputFolder: 'playwright-report' }],
    ['junit', { outputFile: 'reports/junit/results.xml' }],
    ...RPconfig,  
  ],
  
  use: {
   baseURL: 'https://cloud.google.com/',
    headless: true,
    storageState: 'auth/consent-state.json',       
    trace: 'on-first-retry',                      
    screenshot: 'only-on-failure',
    video: 'off',                                                                
  },
  
  projects: [
    {
      name: 'web',
      use: { ...devices['Desktop Chrome'] },
    },
  ],
expect: {
    toMatchSnapshot: {
      maxDiffPixelRatio: 0.002, 
      threshold: 0.2,           
      
    },
    timeout: 30000,
  },
});
