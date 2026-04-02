// tests/smoke/appLoad.spec.js
const { test, expect } = require('../setup/setup');
const { logStep } = require('../../utils/logger/logger');

test('@smoke App loads', async ({ page }) => {

  logStep('Checking homepage load');

  await expect(
    page.locator('h1, h2').filter({
      hasText: new RegExp(process.env.HOME_TEXT, 'i')
    }).first()
  ).toBeVisible({ timeout: 10000 });

});