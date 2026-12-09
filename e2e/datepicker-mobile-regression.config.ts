import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: '.',
  testMatch: 'datepicker-mobile-regression.e2e.ts',
  workers: 2,
  timeout: 60000,
  expect: { timeout: 10000 },
  use: {
    baseURL: 'http://127.0.0.1:6007',
    channel: 'chrome',
    hasTouch: true,
    trace: 'retain-on-failure'
  },
  projects: [
    { name: '375-light', use: { viewport: { width: 375, height: 432 }, colorScheme: 'light' } },
    { name: '375-dark', use: { viewport: { width: 375, height: 432 }, colorScheme: 'dark' } },
    { name: '320-light', use: { viewport: { width: 320, height: 568 }, colorScheme: 'light' } }
  ]
});
