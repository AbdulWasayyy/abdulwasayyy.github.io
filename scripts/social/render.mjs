/**
 * Renders the social preview image and the PNG icons.
 * Run from the project root:  node scripts/social/render.mjs
 * Needs Playwright (npx playwright install chromium) — it is not a site dependency.
 */
import { chromium } from 'playwright'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const here = path.dirname(fileURLToPath(import.meta.url))
const pub = path.resolve(here, '../../public')
const browser = await chromium.launch()

const og = await browser.newPage({ viewport: { width: 1200, height: 630 } })
await og.goto(pathToFileURL(path.join(here, 'og-image.html')).href)
await og.evaluate(() => document.fonts.ready)
await og.screenshot({ path: path.join(pub, 'og-image.png') })

for (const [name, size] of [['favicon-32.png', 32], ['apple-touch-icon.png', 180]]) {
  const p = await browser.newPage({ viewport: { width: size, height: size } })
  const pad = name.startsWith('apple') ? 'background:#111318' : 'background:transparent'
  await p.setContent(`<body style="margin:0;${pad}"><img src="${pathToFileURL(path.join(pub, 'favicon.svg')).href}" style="width:100%;height:100%;display:block"></body>`)
  await p.waitForTimeout(100)
  await p.screenshot({ path: path.join(pub, name), omitBackground: !name.startsWith('apple') })
}

await browser.close()
console.log('wrote public/og-image.png, favicon-32.png, apple-touch-icon.png')
