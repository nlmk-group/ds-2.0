import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: '.',
  testMatch: 'dialog-layout.e2e.ts',
  workers: 2,
  timeout: 120000,
  expect: { timeout: 60000 },
  outputDir: '../test-results/dialog-layout',
  use: { baseURL: 'http://127.0.0.1:6007', channel: 'chrome', trace: 'retain-on-failure' },
  projects: [320, 375, 430].flatMap(width =>
    (['light', 'dark'] as const).map(colorScheme => ({
      name: `${width}-${colorScheme}`,
      use: { viewport: { width, height: 812 }, colorScheme, hasTouch: true, isMobile: true }
    }))
  )
});
