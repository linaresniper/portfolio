import { chromium } from 'playwright';
import { readFile } from 'node:fs/promises';
import sharp from 'sharp';

const outDir = new URL('../src/assets/projects/', import.meta.url);
const font = async (file) =>
  (await readFile(new URL(`../node_modules/@fontsource/poppins/files/${file}`, import.meta.url))).toString('base64');
const poppins400 = await font('poppins-latin-400-normal.woff2');
const poppins700 = await font('poppins-latin-700-normal.woff2');

const covers = [
  {
    name: 'murph',
    label: 'murph',
    accent: '#5b9cff',
    lines: [
      ['cmd', '$ uv run murph'],
      ['dim', 'murph 0.4.0 · cerebro listo'],
      ['key', 'proveedor   ', 'groq · gpt-oss-120b'],
      ['key', 'herramientas', '14 nativas · 3 servidores MCP'],
      ['gap', ''],
      ['cmd', '> recuérdame comprar café mañana a las 9'],
      ['ok', '[agenda] recordatorio creado · mañana 09:00'],
      ['gap', ''],
      ['cmd', '> ¿qué tengo pendiente?'],
      ['out', '1  comprar café            mañana 09:00'],
      ['out', '2  revisar el deploy       hoy'],
      ['out', '3  leer el capítulo 4      viernes'],
      ['gap', ''],
      ['cmd', '> /model local'],
      ['dim', 'cambiando a ollama · qwen2.5-coder:7b'],
      ['ok', 'listo. sin internet, sin claves.'],
    ],
  },
  {
    name: 'tele',
    label: 'tele',
    accent: '#3ddcc0',
    lines: [
      ['cmd', '$ python tele.py estado'],
      ['key', 'dispositivo ', 'Smart_TV · Android 4.4.2'],
      ['key', 'paquetes    ', '187 instalados'],
      ['key', 'basura      ', '23 apps · 8 servicios'],
      ['key', 'respaldo    ', 'backups/2026-11-16-174628.json'],
      ['gap', ''],
      ['cmd', '$ python tele.py limpiar --dry-run'],
      ['ok', '[ok] respaldo verificado'],
      ['ok', '[ok] 23 apps marcadas para desactivar'],
      ['ok', '[ok] 8 servicios marcados'],
      ['dim', 'modo reversible · nada se borra'],
      ['gap', ''],
      ['cmd', '$ python tele.py restaurar'],
      ['ok', '[ok] televisor restaurado al estado original'],
    ],
  },
  {
    name: 'dictado',
    label: 'dictado',
    accent: '#a970ff',
    lines: [
      ['cmd', '$ python dictado.py'],
      ['key', 'voz     ', 'Piper · es_MX-claude-high'],
      ['key', 'modo    ', 'local · sin internet'],
      ['key', 'lector  ', 'por fragmentos · pausa y repetir'],
      ['gap', ''],
      ['dim', 'ventana abierta · Ctrl+C para salir'],
      ['gap', ''],
      ['cmd', '> "Si no se puede usar con un celular'],
      ['out', '   barato y con el teclado, no sirve."'],
      ['gap', ''],
      ['ok', '[voz] fragmento 3/3 · listo para copiar'],
    ],
  },
];

function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function html(c) {
  const body = c.lines
    .map((l) => {
      if (l[0] === 'gap') return '<div class="gap"></div>';
      if (l[0] === 'key')
        return `<div class="line"><span class="key">${esc(l[1])}</span><span class="out">${esc(l[2])}</span></div>`;
      const cls = l[0];
      return `<div class="line ${cls}">${esc(l[1])}</div>`;
    })
    .join('');
  return `<!doctype html><html><head><meta charset="utf-8"><style>
    @font-face{font-family:"Poppins";src:url(data:font/woff2;base64,${poppins400}) format("woff2");font-weight:400;font-display:block}
    @font-face{font-family:"Poppins";src:url(data:font/woff2;base64,${poppins700}) format("woff2");font-weight:700;font-display:block}
    *{box-sizing:border-box;margin:0;padding:0}
    html,body{width:1600px;height:1000px;background:#08070d;overflow:hidden}
    body{
      font-family:"Poppins","DejaVu Sans",system-ui,sans-serif;
      color:#ffffff;
      background:
        radial-gradient(900px 500px at 85% 10%, ${c.accent}18, transparent 70%),
        radial-gradient(700px 400px at 10% 90%, rgba(255,255,255,.03), transparent 70%),
        #08070d;
      padding:56px;
      display:flex;flex-direction:column;
      position:relative;
    }
    .grain{position:absolute;inset:0;opacity:.05;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='3'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")}
    .top{display:flex;align-items:center;gap:14px;border-bottom:1px solid rgba(255,255,255,.12);padding-bottom:22px;margin-bottom:38px}
    .dots{display:flex;gap:8px}
    .dots i{width:11px;height:11px;border-radius:50%;background:rgba(255,255,255,.2);display:block}
    .dots i:first-child{background:${c.accent}}
    .title{font-size:15px;letter-spacing:.14em;text-transform:uppercase;color:#a09db9}
    .label{margin-left:auto;font-family:"Poppins","DejaVu Sans",system-ui,sans-serif;font-size:44px;color:#ffffff;letter-spacing:-.01em}
    .term{font-size:25px;line-height:1.62;letter-spacing:-.01em;flex:1}
    .line{white-space:pre}
    .gap{height:18px}
    .cmd{color:#ffffff}
    .cmd::first-letter{color:${c.accent}}
    .dim{color:#726d8e}
    .key{display:inline-block;min-width:190px;color:${c.accent}}
    .out{color:#d9d7e8}
    .ok{color:${c.accent}}
    .foot{display:flex;justify-content:space-between;align-items:end;border-top:1px solid rgba(255,255,255,.12);padding-top:22px;color:#726d8e;font-size:14px;letter-spacing:.1em;text-transform:uppercase}
    .foot b{color:#ffffff;font-weight:400}
  </style></head><body>
    <div class="grain"></div>
    <div class="top"><div class="dots"><i></i><i></i><i></i></div><span class="title">terminal</span><span class="label">${c.label}</span></div>
    <div class="term">${body}</div>
    <div class="foot"><span>rodrigo linares · el salvador</span><b>2026</b></div>
  </body></html>`;
}

const browser = await chromium.launch({
  executablePath: '/usr/bin/google-chrome',
  args: ['--no-sandbox', '--disable-dev-shm-usage'],
});

for (const c of covers) {
  const page = await browser.newPage({ viewport: { width: 1600, height: 1000 } });
  await page.setContent(html(c), { waitUntil: 'load' });
  await page.waitForTimeout(300);
  const png = await page.screenshot({ type: 'png' });
  await sharp(png).webp({ quality: 86 }).toFile(new URL(`${c.name}.webp`, outDir).pathname);
  await page.close();
  console.log('ok', c.name);
}

await browser.close();
