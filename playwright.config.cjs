const { defineConfig, devices } = require('@playwright/test');

const baseURL = 'http://127.0.0.1:8765';

module.exports = defineConfig({
  testDir: './tests',
  use: { baseURL, serviceWorkers: 'block', trace: 'retain-on-failure' },
  projects: [
    { name: 'Android Chromium', use: { ...devices['Pixel 7'] } },
    { name: 'iPhone WebKit', use: { ...devices['iPhone 13'] } },
  ],
  webServer: {
    command: 'python3 -m http.server 8765 --bind 127.0.0.1',
    url: baseURL + '/preview/',
    reuseExistingServer: false,
  },
});
