// tests/setup/setup.js
const { test: base } = require('@playwright/test');

const test = base.extend({
  page: async ({ page, baseURL }, use) => {
    if (!baseURL) {
      throw new Error("❌ baseURL is undefined. Check playwright.config.js");
    }

    await page.goto(baseURL, { waitUntil: 'domcontentloaded' });

    try {
      await page.getByRole('button', { name: /accept all/i }).click({ timeout: 3000 });
    } catch {
      // ignore if not present
    }

    await page.waitForTimeout(2000);
    await use(page);
  }
});

const expect = base.expect;

module.exports = { test, expect };