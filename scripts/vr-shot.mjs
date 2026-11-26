import { chromium } from 'playwright';
import sharp from 'sharp';

const outDir = new URL('../src/assets/projects/', import.meta.url);
const browser = await chromium.launch({
  executablePath: '/usr/bin/google-chrome',
  args: ['--no-sandbox', '--disable-dev-shm-usage', '--enable-unsafe-swiftshader', '--use-gl=angle', '--use-angle=swiftshader'],
});
const context = await browser.newContext({ viewport: { width: 1600, height: 1000 }, colorScheme: 'dark' });
const page = await context.newPage();
await page.goto('http://127.0.0.1:4323/', { waitUntil: 'domcontentloaded' });
await page.waitForTimeout(4000);
const splash = await page.screenshot({ type: 'png' });
await sharp(splash).webp({ quality: 86 }).toFile(new URL('asentli-vr-cover.webp', outDir).pathname);

const btn = page.getByRole('button', { name: /Modo escritorio/i });
if (await btn.count()) await btn.first().click();
await page.waitForTimeout(15000);
const scene = await page.screenshot({ type: 'png' });
await sharp(scene)
  .modulate({ brightness: 1.9 })
  .linear(1.25, -18)
  .webp({ quality: 86 })
  .toFile(new URL('asentli-vr-scene.webp', outDir).pathname);

await browser.close();
console.log('ok');
