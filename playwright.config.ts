import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  // Own port: a dev server on 4321 (with the dev toolbar) must never be reused by the tests.
  use: { baseURL: 'http://localhost:4399' },
  webServer: { command: 'npm run build && npm run preview -- --port 4399 --strictPort', url: 'http://localhost:4399', reuseExistingServer: false, timeout: 120_000 },
  projects: [
    { name: 'desktop', use: { ...devices['Desktop Chrome'] } },
    { name: 'mobile', use: { ...devices['Pixel 7'] } },
  ],
});
