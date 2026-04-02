// tests/smoke/navigation.spec.js
const { test, expect } = require('../setup/setup');
const { logStep } = require('../../utils/logger/logger');

test('@smoke Navigation works', async ({ page }) => {

  logStep('Checking navigation');

  await page.getByRole('link', { name: /courses/i }).click();
  await expect(page).toHaveURL(/courses/);

  await page.getByRole('link', { name: /resume/i }).click();
  await expect(page).toHaveURL(/resume/);

});