import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: '.',
  testMatch: 'palette-theme.e2e.ts',
  outputDir: '../test-results/palette-theme',
  workers: 1,
  timeout: 120000,
  expect: { timeout: 30000 },
  use: {
    baseURL: process.env.STORYBOOK_URL ?? 'http://127.0.0.1:6007',
    channel: 'chrome',
    viewport: { width: 1280, height: 800 },
    trace: 'retain-on-failure'
  }
});
