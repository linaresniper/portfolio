import { chromium } from 'playwright';

const base = process.env.PORTFOLIO_URL ?? 'http://127.0.0.1:4325';
const root = new URL('../public/', import.meta.url).pathname;

const browser = await chromium.launch({
  executablePath: '/usr/bin/google-chrome',
  args: ['--no-sandbox', '--disable-dev-shm-usage'],
});

for (const lang of ['es', 'en']) {
  const path = lang === 'es' ? '/cv' : '/en/cv';
  const page = await browser.newPage({ viewport: { width: 1100, height: 1400 }, colorScheme: 'light' });
  await page.goto(`${base}${path}`, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(300);

  const output = `${root}rodrigo-linares-cv-${lang}.pdf`;
  await page.pdf({
    path: output,
    format: 'A4',
    preferCSSPageSize: true,
    printBackground: true,
    displayHeaderFooter: false,
  });
  console.log('ok', output);
  await page.close();
}

await browser.close();
