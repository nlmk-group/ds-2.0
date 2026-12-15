import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: '.',
  testMatch: 'button-contrast.e2e.ts',
  outputDir: '../test-results/button-contrast',
  workers: 1,
  timeout: 60000,
  expect: { timeout: 30000 },
  use: {
    baseURL: process.env.STORYBOOK_URL ?? 'http://127.0.0.1:6006',
    channel: 'chrome',
    viewport: { width: 1280, height: 800 },
    trace: 'retain-on-failure'
  }
});
