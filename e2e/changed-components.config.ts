import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: '.',
  testMatch: 'changed-components.e2e.ts',
  workers: 2,
  timeout: 120000,
  expect: { timeout: 20000 },
  outputDir: '../test-results/changed-components',
  use: { baseURL: 'http://127.0.0.1:6007', channel: 'chrome', trace: 'retain-on-failure' },
  projects: [320, 768, 1280, 1920].flatMap(width =>
    (['light', 'dark'] as const).map(colorScheme => ({
      name: `${width}-${colorScheme}`,
      use: { viewport: { width, height: 900 }, colorScheme, hasTouch: width < 1000 }
    }))
  )
});
