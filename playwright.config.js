
const { devices } = require('@playwright/test');

module.exports = {
  testDir: './tests',
  timeout: 60_000,
  retries: 0,
  use: {
    headless: false, 
    screenshot: 'only-on-failure',
    trace: 'on-first-retry',
  },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
  ],
};
