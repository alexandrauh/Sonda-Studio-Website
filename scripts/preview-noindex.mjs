// Keeps every deploy except the real production site out of search engines.
// Netlify sets SITE_NAME and CONTEXT during builds. Only the production
// deploy of the "sondastudios" project (sondastudios.com) stays indexable,
// so nothing needs to be removed from here at launch.
import { appendFileSync } from 'node:fs'

const LIVE_SITE = 'sondastudios'
const { SITE_NAME, CONTEXT, NETLIFY } = process.env

if (!NETLIFY) {
  console.log('preview-noindex: not a Netlify build, skipping')
} else if (SITE_NAME === LIVE_SITE && CONTEXT === 'production') {
  console.log('preview-noindex: live production site, leaving indexable')
} else {
  appendFileSync('dist/_headers', '\n/*\n  X-Robots-Tag: noindex, nofollow\n')
  console.log(`preview-noindex: ${SITE_NAME} (${CONTEXT}) marked noindex`)
}
