import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: '.',
  testMatch: 'timepicker-adaptive.e2e.ts',
  workers: 2,
  timeout: 120000,
  use: { baseURL: 'http://127.0.0.1:6007', channel: 'chrome', trace: 'retain-on-failure' },
  projects: [
    { name: '320-light', use: { viewport: { width: 320, height: 568 }, colorScheme: 'light' } },
    { name: '375-dark', use: { viewport: { width: 375, height: 667 }, colorScheme: 'dark' } },
    { name: 'desktop', use: { viewport: { width: 1280, height: 720 } } }
  ]
});
