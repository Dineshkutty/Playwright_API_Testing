const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({
  testDir: './tests',
  timeout: 30000,
  retries: 1,
  projects: [{ name: 'api', testDir: 'tests/api' }],
 use: {
  baseURL: process.env.BASE_URL || 'https://reqres.in',
  extraHTTPHeaders: { 'Content-Type': 'application/json' }
},
  reporter: [['list'], ['html', { open: 'never' }]]
});
