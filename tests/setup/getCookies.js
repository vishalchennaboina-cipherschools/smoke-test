import { chromium } from 'playwright';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';



const __dirname = path.dirname(fileURLToPath(import.meta.url));
const COOKIES_PATH = path.resolve(__dirname, '../../k6/cookies.json');
const TARGET_URL = 'https://www.cipherschools.com';

// Increase time for CAPTCHA + login
const LOGIN_TIMEOUT_MS = 180000; // 3 minutes

(async () => {
  console.log('🚀 Launching browser (incognito)...');

  const browser = await chromium.launch({
    headless: false,
    slowMo: 50,
  });

  // ✅ Incognito-like clean context + anti-detection tweaks
  const context = await browser.newContext({
    userAgent:
      'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 ' +
      '(KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36',
    viewport: { width: 1280, height: 800 },
    locale: 'en-US',
    timezoneId: 'Asia/Kolkata',
  });

  const page = await context.newPage();

  console.log(`🌐 Opening ${TARGET_URL}`);
  await page.goto(TARGET_URL, { waitUntil: 'networkidle' });

  console.log('\n👉 Do this in browser:');
  console.log('1. Solve CAPTCHA');
  console.log('2. Login manually');
  console.log('3. Wait until dashboard/home page loads\n');

  // Wait for user login manually
  await page.waitForTimeout(LOGIN_TIMEOUT_MS);

  // ✅ Extract cookies after login
  const cookies = await context.cookies();

  if (!cookies || cookies.length === 0) {
    console.error('❌ No cookies found. Login might have failed.');
    await browser.close();
    process.exit(1);
  }

  // Save cookies
  fs.mkdirSync(path.dirname(COOKIES_PATH), { recursive: true });
  fs.writeFileSync(COOKIES_PATH, JSON.stringify(cookies, null, 2));

  console.log(`✅ ${cookies.length} cookies saved → ${COOKIES_PATH}`);

  await browser.close();
})();