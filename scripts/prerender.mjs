// Turns dist/index.html into the finished homepage: renders the Vue page to
// HTML at build time (content from Storyblok's `one-pager` story when there is
// one, otherwise the defaults in src/site/content.ts) so visitors and search
// engines get the full page without waiting for JavaScript.
import { readFileSync, writeFileSync, rmSync } from 'node:fs'

const dist = new URL('../dist/', import.meta.url)
const ssrDir = new URL('../dist-ssr/', import.meta.url)
const { render, loadSiteContent } = await import(new URL('entry-server.js', ssrDir))

const version = process.env.VITE_STORYBLOK_VERSION === 'draft' ? 'draft' : 'published'
const content = await loadSiteContent({ token: process.env.VITE_STORYBLOK_TOKEN, version })
const appHtml = await render(content)

// JSON inside <script> must not be able to close the tag.
const json = JSON.stringify(content).replace(/</g, '\\u003c')

const file = new URL('index.html', dist)
const template = readFileSync(file, 'utf8')
if (!template.includes('<!--app-html-->') || !template.includes('<!--site-content-->')) {
  throw new Error('prerender: placeholders missing from dist/index.html')
}
writeFileSync(
  file,
  template
    .replace('<!--app-html-->', appHtml)
    .replace('<!--site-content-->', `<script id="site-content" type="application/json">${json}</script>`)
)
rmSync(ssrDir, { recursive: true, force: true })
console.log(`prerender: dist/index.html written (${process.env.VITE_STORYBLOK_TOKEN ? `Storyblok ${version}` : 'default content, no token'})`)
