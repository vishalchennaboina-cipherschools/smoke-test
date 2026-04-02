// tests/smoke/resume.spec.js
const { test, expect } = require('../setup/setup');
const { logStep } = require('../../utils/logger/logger');

test('@smoke Resume page loads', async ({ page }) => {

  logStep('Checking Resume page');

  await page.getByRole('link', { name: /resume/i }).click();
  await expect(page).toHaveURL(/resume/);
  await expect(page.locator('body')).toContainText(/resume/i);

});