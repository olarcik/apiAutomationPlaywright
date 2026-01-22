import { defineConfig, devices } from '@playwright/test';

/**
 * Read environment variables from file.
 * https://github.com/motdotla/dotenv
 */
// import dotenv from 'dotenv';
// import path from 'path';
// dotenv.config({ path: path.resolve(__dirname, '.env') });

/**
 * See https://playwright.dev/docs/test-configuration.
 */
export default defineConfig({
  testDir: './tests',
  /* Run tests in files in parallel */
  fullyParallel: false,
  /* Retry on CI only */
  retries: process.env.CI ? 2 : 0,
  /* Opt out of parallel tests on CI. */
  workers: 1,
  /* Reporter to use. See https://playwright.dev/docs/test-reporters */
  reporter: [
  ['list'],                        // консольный список
  ['html', { open: 'never' }],     // стандартный HTML-репорт
  ['allure-playwright']            // новый репорт Allure
  ],
  /* Shared settings for all the projects below. See https://playwright.dev/docs/api/class-testoptions. */
  use: {
    trace: 'retain-on-failure'
  },

  /* Configure projects for major browsers */
  projects: [
    {
      name: 'api-testing',
      testDir: './tests/api-tests',
      //testMatch: 'example*',
      dependencies: ['api-smoke-tests']
    },
    {
      name:'api-smoke-tests',
      testMatch: 'smoke*',
      testDir: './tests/api-tets',
    },
    {
      name: 'ui-tests',
      testDir: './tests/ui-tets',
      use:{
        defaultBrowserType: 'chromium'
      }
    }

  ],
});
