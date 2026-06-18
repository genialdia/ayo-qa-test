// @ts-check
const { defineConfig } = require('@playwright/test');

/**
 * Konfigurasi minimal Playwright Test.
 * Studi Kasus 1 adalah validasi data (price mismatch & double booking),
 * bukan automation browser, sehingga tidak memerlukan konfigurasi `use.browserName`
 * ataupun instalasi browser. Playwright Test tetap dipakai sebagai test runner
 * (test(), expect(), reporting HTML, dll).
 */
module.exports = defineConfig({
  testDir: './tests',
  fullyParallel: true,
  reporter: [['list'], ['html', { open: 'never' }]],
  retries: 0,
  timeout: 30_000,
});
