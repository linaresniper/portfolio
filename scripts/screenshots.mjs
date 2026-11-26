import { chromium } from 'playwright';
import { mkdir, copyFile } from 'node:fs/promises';
import sharp from 'sharp';

const outDir = new URL('../src/assets/projects/', import.meta.url);
await mkdir(outDir, { recursive: true });

const targets = [
  {
    name: 'foundy',
    url: 'https://127.0.0.1:4322/',
    wait: 9000,
    https: true,
    action: async (page) => {
      const btn = page.getByRole('button', { name: /Modo escritorio/i });
      if (await btn.count()) await btn.first().click();
      await page.waitForTimeout(7000);
    },
  },
  {
    name: 'asentli-vr',
    url: 'http://127.0.0.1:4323/',
    wait: 5000,
    action: async (page) => {
      const btn = page.getByRole('button', { name: /Modo escritorio/i });
      if (await btn.count()) await btn.first().click();
      await page.waitForTimeout(7000);
    },
  },
  {
    name: 'thecatapi',
    url: 'https://thecatapi-sigma.vercel.app',
    wait: 2500,
    action: async (page) => {
      const btn = page.getByRole('button', { name: /Buscar/i });
      if (await btn.count()) await btn.first().click();
      await page.waitForTimeout(6000);
    },
  },
];

const browser = await chromium.launch({
  executablePath: '/usr/bin/google-chrome',
  args: [
    '--no-sandbox',
    '--disable-dev-shm-usage',
    '--enable-unsafe-swiftshader',
    '--use-gl=angle',
    '--use-angle=swiftshader',
  ],
});

for (const t of targets) {
  const context = await browser.newContext({
    viewport: { width: 1600, height: 1000 },
    deviceScaleFactor: 1,
    ignoreHTTPSErrors: !!t.https,
    colorScheme: 'dark',
  });
  const page = await context.newPage();
  try {
    await page.goto(t.url, { waitUntil: 'domcontentloaded', timeout: 60000 });
    await page.waitForTimeout(t.wait);
    if (t.action) await t.action(page);
    const png = await page.screenshot({ type: 'png' });
    await sharp(png)
      .resize({ width: 1600, withoutEnlargement: true })
      .webp({ quality: 84 })
      .toFile(new URL(`${t.name}.webp`, outDir).pathname);
    console.log('ok', t.name);
  } catch (err) {
    console.error('fail', t.name, err.message);
  } finally {
    await context.close();
  }
}

await browser.close();

// Toeicito: use the real app captures from the project docs
const ibis = '/home/rodri/Escritorio/ibis/docs/capturas/';
for (const [src, dest] of [
  ['inicio-pc.png', 'toeicito.webp'],
  ['practica-pc.png', 'toeicito-practica.webp'],
  ['walter-cel.png', 'toeicito-walter.webp'],
]) {
  await sharp(ibis + src).webp({ quality: 86 }).toFile(new URL(dest, outDir).pathname);
  console.log('ok', dest);
}
