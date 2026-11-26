import { chromium } from 'playwright';
import { writeFile } from 'node:fs/promises';
import sharp from 'sharp';

const root = '/home/rodri/Escritorio/portfolio';
const photo = `${root}/src/assets/rodrigo.webp`;
const out = `${root}/public/og.png`;

const photoB64 = (await sharp(photo).resize(560, 700, { fit: 'cover', position: 'top' }).png().toBuffer()).toString(
  'base64',
);

const font = (family, file, style = 'normal', weight = '400') =>
  `@font-face{font-family:"${family}";src:url("file://${root}/node_modules/${file}") format("woff2");font-style:${style};font-weight:${weight};font-display:block}`;

const html = `<!doctype html>
<html><head><meta charset="utf-8"><style>
${font('Poppins', '@fontsource/poppins/files/poppins-latin-400-normal.woff2')}
${font('Poppins', '@fontsource/poppins/files/poppins-latin-400-italic.woff2', 'italic')}
${font('Poppins', '@fontsource/poppins/files/poppins-latin-600-normal.woff2', 'normal', '600')}
${font('Poppins', '@fontsource/poppins/files/poppins-latin-700-normal.woff2', 'normal', '700')}

*{box-sizing:border-box;margin:0;padding:0}
html,body{width:1200px;height:630px;overflow:hidden;background:#08070d}
body{
  position:relative;
  color:#ffffff;
  font-family:"Poppins",system-ui,sans-serif;
  padding:64px 68px 52px;
  display:grid;
  grid-template-columns:minmax(0,1fr) 292px;
  gap:56px;
  background:
    radial-gradient(760px 520px at 88% 6%, rgba(169,112,255,.2), transparent 68%),
    radial-gradient(620px 420px at 2% 100%, rgba(91,156,255,.12), transparent 70%),
    #08070d;
}
.grain{position:absolute;inset:0;opacity:.055;pointer-events:none;
  background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='140' height='140'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='4'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")}
.rule{position:absolute;left:0;top:64px;bottom:52px;width:1px;background:linear-gradient(180deg,#a970ff,#5b9cff 45%,#3ddcc0 85%,transparent)}
.left{display:flex;flex-direction:column;justify-content:space-between;min-width:0;padding-left:26px}
.top{display:flex;align-items:center;gap:12px;font-family:"Poppins",system-ui,sans-serif;font-size:12px;letter-spacing:.2em;text-transform:uppercase;color:#a09db9}
.dot{width:7px;height:7px;border-radius:50%;background:#a970ff}
.mid{padding-block:8px}
h1{font-family:"Poppins",system-ui,sans-serif;font-weight:700;font-size:100px;line-height:.92;letter-spacing:-.045em}
h1 em{font-style:italic;font-weight:400;color:#5b9cff}
.sub{margin-top:22px;font-family:"Poppins",system-ui,sans-serif;font-size:13px;line-height:1.9;letter-spacing:.14em;text-transform:uppercase;color:#d9d7e8;max-width:22ch}
.foot{display:flex;align-items:end;justify-content:space-between;gap:20px;border-top:1px solid rgba(255,255,255,.16);padding-top:16px;font-family:"Poppins",system-ui,sans-serif;font-size:11px;letter-spacing:.14em;text-transform:uppercase;color:#726d8e}
.foot b{color:#ffffff;font-weight:600}
.photo{position:relative;align-self:end}
.photo img{width:100%;height:466px;object-fit:cover;object-position:50% 8%;border:1px solid rgba(255,255,255,.26)}
.photo::before{content:"";position:absolute;left:-9px;top:14px;bottom:14px;width:2px;background:linear-gradient(180deg,#a970ff,#5b9cff 52%,#3ddcc0)}
.cap{display:flex;justify-content:space-between;gap:8px;margin-top:9px;font-family:"Poppins",system-ui,sans-serif;font-size:9px;letter-spacing:.12em;text-transform:uppercase;color:#a09db9}
</style></head>
<body>
  <div class="grain"></div>
  <div class="rule"></div>
  <div class="left">
    <div class="top"><span class="dot"></span>Portfolio · 2026</div>
    <div class="mid">
      <h1>Rodrigo<br><em>Linares</em></h1>
      <p class="sub">Estudiante, desarrollador web y programador</p>
    </div>
    <div class="foot"><span><b>El Salvador</b> · Lourdes, La Libertad</span><span>rodrigolinares.vercel.app</span></div>
  </div>
  <figure class="photo">
    <img src="data:image/png;base64,${photoB64}" alt="">
    <figcaption class="cap"><span>Rodrigo Linares</span><span>ES · EN</span></figcaption>
  </figure>
</body></html>`;

await writeFile('/tmp/opencode/og.html', html);
await writeFile('/tmp/opencode/og-photo.png', Buffer.from(photoB64, 'base64'));

const browser = await chromium.launch({
  executablePath: '/usr/bin/google-chrome',
  args: ['--no-sandbox', '--disable-dev-shm-usage', '--allow-file-access-from-files'],
});
const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 2 });
await page.goto('file:///tmp/opencode/og.html', { waitUntil: 'load' });
await page.evaluate(() => document.fonts.ready);
await page.waitForTimeout(400);
const png = await page.screenshot({ type: 'png' });
await sharp(png).resize(1200, 630).png({ quality: 92 }).toFile(out);
await browser.close();

// Apple touch icon from the SVG mark
await sharp(`${root}/public/favicon.svg`, { density: 600 })
  .resize(180, 180)
  .png()
  .toFile(`${root}/public/apple-touch-icon.png`);

console.log('og + icon ok');
