/*
 * Used only at build time by scripts/prerender.mjs to turn each route into
 * static HTML. This is what lets LinkedIn and search engines read every page.
 */
import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router'
import { App } from './App'

export { pages, notFoundMeta, site } from './content/site'

export function render(url: string) {
  return renderToString(
    <StrictMode>
      <StaticRouter location={url}>
        <App />
      </StaticRouter>
    </StrictMode>,
  )
}
