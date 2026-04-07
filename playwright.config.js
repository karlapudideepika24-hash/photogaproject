// @ts-check
import { defineConfig, devices } from '@playwright/test';

export default defineConfig({

  // ✅ Global test timeout (each test max time)
  timeout: 60000, // 1 minute

  // ✅ Test folder
  testDir: './tests/playwright',

  // ✅ Parallel execution
  fullyParallel: true,

  // ✅ Prevent test.only in CI
  forbidOnly: !!process.env.CI,

  // ✅ Retry failed tests
  retries: process.env.CI ? 2 : 0,

  // ✅ Workers (parallel threads)
  workers: process.env.CI ? 1 : undefined,

  // ✅ Report
  reporter: 'html',

  // ✅ Global settings
  use: {
    // 👉 Action timeout (click, fill, etc.)
    actionTimeout: 10000, // 10 sec

    // 👉 Page navigation timeout
    navigationTimeout: 30000, // 30 sec

    // 👉 Base URL (optional but recommended)
    baseURL: 'https://13.127.122.73.nip.io/',

    // 👉 Screenshot on failure
    screenshot: 'only-on-failure',

    // 👉 Video recording
    video: 'retain-on-failure',

    // 👉 Trace (for debugging)
    trace: 'on-first-retry',
  },

  // ✅ Browser configuration
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'] },
    },
    {
      name: 'webkit',
      use: { ...devices['Desktop Safari'] },
    },
  ],

});