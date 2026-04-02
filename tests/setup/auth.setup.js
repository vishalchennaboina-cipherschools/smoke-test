import { test } from '@playwright/test';

test('login and save session', async ({ page, baseURL }) => {

  await page.goto(baseURL);

  // Handle cookie
  try {
    const btn = page.getByRole('button', { name: /accept all/i });
    if (await btn.isVisible()) await btn.click();
  } catch {}

  // Click Signin
  await page.getByRole('link', { name: /signin/i }).click();

  // Fill login details
  await page.getByPlaceholder(/email/i).fill(process.env.VALID_EMAIL);
  await page.getByPlaceholder(/password/i).fill(process.env.VALID_PASSWORD);

  await page.pause(); // solve captcha manually

  // Save session
  await page.context().storageState({ path: 'storageState.json' });
});