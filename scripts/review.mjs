import { chromium } from 'playwright';
import { mkdir } from 'node:fs/promises';

const outDir = '/tmp/opencode/shots';
await mkdir(outDir, { recursive: true });

const targets = [
  { name: 'home', path: '/', width: 1440 },
  { name: 'home-mobile', path: '/', width: 390 },
  { name: 'projects', path: '/proyectos', width: 1440 },
  { name: 'toeicito', path: '/proyectos/toeicito', width: 1440 },
  { name: 'about', path: '/sobre-mi', width: 1440 },
  { name: 'cv', path: '/cv', width: 1440 },
  { name: 'en-home', path: '/en/', width: 1440 },
];

const browser = await chromium.launch({
  executablePath: '/usr/bin/google-chrome',
  args: ['--no-sandbox', '--disable-dev-shm-usage'],
});

for (const t of targets) {
  const page = await browser.newPage({
    viewport: { width: t.width, height: 900 },
    deviceScaleFactor: 1,
    colorScheme: 'dark',
  });
  const errors = [];
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
  page.on('pageerror', (e) => errors.push(e.message));

  await page.goto(`http://127.0.0.1:4325${t.path}`, { waitUntil: 'networkidle' });
  await page.evaluate(async () => {
    const step = Math.round(window.innerHeight * 0.7);
    for (let y = 0; y < document.body.scrollHeight; y += step) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 90));
    }
    window.scrollTo(0, 0);
  });
  await page.waitForTimeout(900);
  await page.evaluate(() => {
    document.querySelectorAll('[data-reveal]').forEach((el) => el.classList.add('is-in'));
    document.querySelectorAll('.marquee-track').forEach((el) => (el.style.animation = 'none'));
  });
  await page.waitForTimeout(400);
  await page.screenshot({ path: `${outDir}/${t.name}.png`, fullPage: true });
  console.log(t.name, 'ok', errors.length ? `errors: ${errors.join(' | ')}` : '');
  await page.close();
}

await browser.close();
