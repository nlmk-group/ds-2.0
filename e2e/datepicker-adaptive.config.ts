import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: '.',
  testMatch: 'datepicker-adaptive.e2e.ts',
  workers: 2,
  timeout: 120000,
  expect: { timeout: 15000 },
  use: {
    baseURL: process.env.DATEPICKER_STORYBOOK_URL || 'http://127.0.0.1:6007',
    channel: process.env.PLAYWRIGHT_CHANNEL || 'chrome',
    trace: 'retain-on-failure'
  },
  projects: [320, 360, 375, 390, 430, 1280, 1920].flatMap(width =>
    (['light', 'dark'] as const).map(colorScheme => ({
      name: `${width}-${colorScheme}`,
      use: { viewport: { width, height: 812 }, colorScheme, hasTouch: width <= 430, isMobile: width <= 430 }
    }))
  )
});
