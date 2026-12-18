/**
 * Pre-render: turns every route into a static HTML file.
 *
 * Why: GitHub Pages only serves files. A plain React app sends an empty page
 * that is filled in by JavaScript — fine for people, but LinkedIn's link
 * preview, and some search engines, never run that JavaScript. Pre-rendering
 * writes the finished HTML (plus the right <title> and Open Graph tags) for
 * each page, so previews and SEO work, and refreshing /projects/... never 404s.
 *
 * Runs after `vite build` (client) and `vite build --ssr` (server bundle).
 */
import fs from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const dist = path.join(root, 'dist')
const ssrEntry = path.join(root, 'dist-ssr', 'entry-server.js')

const { render, pages, notFoundMeta, site } = await import(pathToFileURL(ssrEntry).href)
const template = await fs.readFile(path.join(dist, 'index.html'), 'utf8')

const esc = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

function headFor(meta, { indexable = true } = {}) {
  const url = site.url + (meta.path === '/404' ? '/' : meta.path)
  const image = site.url + site.ogImage
  return [
    `<title>${esc(meta.title)}</title>`,
    `<meta name="description" content="${esc(meta.description)}" />`,
    indexable ? `<link rel="canonical" href="${url}" />` : `<meta name="robots" content="noindex" />`,
    `<meta property="og:type" content="${meta.path === '/' ? 'profile' : 'article'}" />`,
    `<meta property="og:site_name" content="Abdul Wasay" />`,
    `<meta property="og:title" content="${esc(meta.title)}" />`,
    `<meta property="og:description" content="${esc(meta.description)}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${image}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="Abdul Wasay — Machine Learning &amp; AI Developer" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${esc(meta.title)}" />`,
    `<meta name="twitter:description" content="${esc(meta.description)}" />`,
    `<meta name="twitter:image" content="${image}" />`,
  ].join('\n    ')
}

function page(meta, html, opts) {
  return template
    .replace(/<!--head:start-->[\s\S]*?<!--head:end-->/, headFor(meta, opts))
    .replace('<!--app-->', html)
}

for (const meta of pages) {
  const out = path.join(dist, meta.path, 'index.html')
  await fs.mkdir(path.dirname(out), { recursive: true })
  await fs.writeFile(out, page(meta, render(meta.path)))
  console.log('  prerendered', meta.path)
}

// GitHub Pages serves 404.html for any unknown path.
await fs.writeFile(path.join(dist, '404.html'), page(notFoundMeta, render('/404'), { indexable: false }))
console.log('  prerendered /404.html')

// sitemap.xml + robots.txt
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages.map((p) => `  <url><loc>${site.url}${p.path}</loc></url>`).join('\n')}
</urlset>
`
await fs.writeFile(path.join(dist, 'sitemap.xml'), sitemap)
await fs.writeFile(path.join(dist, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${site.url}/sitemap.xml\n`)

await fs.rm(path.join(root, 'dist-ssr'), { recursive: true, force: true })
console.log('  wrote sitemap.xml, robots.txt')
