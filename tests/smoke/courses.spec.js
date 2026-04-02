// tests/smoke/courses.spec.js
const { test, expect } = require('../setup/setup');
const { logStep } = require('../../utils/logger/logger');

test('@smoke Courses page loads', async ({ page }) => {

  logStep('Checking Courses page');

  const coursesLink = page.getByRole('link', { name: /courses/i }).first();
  await coursesLink.waitFor({ state: 'visible', timeout: 5000 });
  await coursesLink.click();

  await page.waitForURL(/courses/, { timeout: 10000 });
  await expect(page).toHaveURL(/courses/);
  await expect(page.locator('body')).toContainText(/course/i);

});