// Draws the link previews for chats and social networks, public/images/og/{locale}.jpg, and the home screen icon
import { readFile } from 'node:fs/promises'
import { extname, join } from 'node:path'
import { chromium } from '@playwright/test'
import en from '../i18n/locales/en.ts'
import ru from '../i18n/locales/ru.ts'
import sr from '../i18n/locales/sr.ts'

const ORIGIN = 'http://og.local'
const TILES = ['t00', 't03', 't14', 't05', 't09', 't01', 't12', 't06', 't15', 't02', 't11', 't07']
const TYPES: Record<string, string> = {
  '.css': 'text/css',
  '.jpg': 'image/jpeg',
  '.png': 'image/png',
  '.woff2': 'font/woff2',
}

const html = (texts: typeof en) => `<!doctype html>
<html lang="${texts === en ? 'en' : texts === ru ? 'ru' : 'sr'}">
<head>
<link rel="stylesheet" href="/fonts.css">
<style>
  * { box-sizing: border-box; margin: 0; }
  body { width: 1200px; height: 630px; overflow: hidden; background: #080707; color: #f1ede8; font-family: Manrope; }
  .wall { position: absolute; top: -40px; right: -60px; display: grid; grid-template-columns: repeat(4, 170px); gap: 6px;
    transform: rotate(-4deg); opacity: .55; }
  .wall img { width: 170px; height: 170px; object-fit: cover; display: block; }
  .shade { position: absolute; inset: 0;
    background: linear-gradient(90deg, #080707 0%, #080707 34%, rgba(8,7,7,.82) 52%, rgba(34,3,10,.35) 100%),
      radial-gradient(circle at 85% 90%, rgba(110,11,29,.55), transparent 55%); }
  .card { position: absolute; border-radius: 10px; box-shadow: 0 30px 60px -18px rgba(0,0,0,.95), 0 0 0 1px rgba(255,255,255,.08); }
  .one { width: 400px; right: 56px; top: 64px; transform: rotate(6deg); }
  .two { width: 380px; right: 150px; top: 350px; transform: rotate(-8deg); }
  .content { position: absolute; left: 72px; top: 64px; bottom: 64px; width: 560px; display: flex; flex-direction: column; }
  .logo { display: flex; align-items: center; gap: 14px; font: 700 24px Cinzel; letter-spacing: .14em; color: #e4e2e2; }
  .logo img { height: 58px; }
  h1 { margin-top: auto; font: 900 80px/.95 'Playfair Display';
    background: linear-gradient(176deg, #fff 0%, #d4d4d4 30%, #5e5e5e 49%, #f4f4f4 56%, #a9a9a9 78%, #ececec 100%);
    -webkit-background-clip: text; background-clip: text; color: transparent; }
  h1 span { display: block; padding-left: .6em; font-weight: 700; font-style: italic; white-space: nowrap; }
  p { margin-top: 30px; font: 600 26px Manrope; color: #d7d0c9; }
  p b { color: #fff; }
</style>
</head>
<body>
  <div class="wall">${TILES.map((tile) => `<img src="/images/tiles/${tile}.jpg">`).join('')}</div>
  <div class="shade"></div>
  <img class="card one" src="/images/works/bluesun-front.jpg">
  <img class="card two" src="/images/works/ksuqkq-front.jpg">
  <div class="content">
    <div class="logo"><img src="/images/marks/cross.png">JULIA KUPINA</div>
    <h1>${texts.hero.titleStart}<span>${texts.hero.titleEnd}</span></h1>
    <p>${texts.footer.services}</p>
  </div>
</body>
</html>`

const browser = await chromium.launch()
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } })
await page.route(`${ORIGIN}/**`, async (route) => {
  const path = new URL(route.request().url()).pathname
  if (path === '/') return route.fulfill({ body: '', contentType: 'text/html' })
  const file = path === '/fonts.css' ? 'app/assets/css/fonts.css' : join('public', path)
  await route.fulfill({ body: await readFile(file), contentType: TYPES[extname(file)] })
})
for (const [locale, texts] of Object.entries({ en, ru, sr })) {
  await page.goto(`${ORIGIN}/`)
  await page.setContent(html(texts), { waitUntil: 'networkidle' })
  await page.evaluate(() => document.fonts.ready)
  // WhatsApp drops previews heavier than about 300 KB
  await page.screenshot({ path: `public/images/og/${locale}.jpg`, quality: 88 })
}
await page.setViewportSize({ width: 180, height: 180 })
await page.setContent(
  '<body style="margin:0;display:grid;place-items:center;height:180px;background:#080707"><img src="/images/marks/cross.png" style="width:132px"></body>',
  { waitUntil: 'networkidle' },
)
await page.screenshot({ path: 'public/images/marks/touch-icon.png' })
await browser.close()
