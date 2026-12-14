// Saves the old site's Storyblok stories into src/archive/snapshot.json so the
// /archive/ pages keep showing the old texts even after the stories are
// edited or restructured for the new site.
//
//   npm run archive:snapshot            # every story except the new one-pager
//   npm run archive:snapshot -- home services work contact
//
// Needs VITE_STORYBLOK_TOKEN (read from the environment or .env). With a
// preview token it also saves stories that were never published.
import { readFileSync, writeFileSync, existsSync } from 'node:fs'

const OUT = new URL('../src/archive/snapshot.json', import.meta.url)
const SKIP = new Set(['one-pager'])

function readToken() {
  if (process.env.VITE_STORYBLOK_TOKEN) return process.env.VITE_STORYBLOK_TOKEN
  const envFile = new URL('../.env', import.meta.url)
  if (existsSync(envFile)) {
    const line = readFileSync(envFile, 'utf8')
      .split('\n')
      .find((l) => l.startsWith('VITE_STORYBLOK_TOKEN='))
    if (line) return line.slice('VITE_STORYBLOK_TOKEN='.length).trim().replace(/^["']|["']$/g, '')
  }
  throw new Error('VITE_STORYBLOK_TOKEN is not set (environment or .env)')
}

async function fetchAll(token, version) {
  const stories = []
  for (let page = 1; ; page++) {
    const url = new URL('https://api.storyblok.com/v2/cdn/stories')
    url.search = new URLSearchParams({ token, version, per_page: '100', page: String(page) })
    const res = await fetch(url)
    if (!res.ok) throw new Error(`Storyblok ${version} stories: HTTP ${res.status}`)
    const { stories: batch } = await res.json()
    stories.push(...batch)
    if (batch.length < 100) return stories
  }
}

const token = readToken()
const only = new Set(process.argv.slice(2))
const wanted = (s) => (only.size ? only.has(s.full_slug) : !SKIP.has(s.full_slug))

const bySlug = {}
let drafts = []
try {
  drafts = await fetchAll(token, 'draft')
} catch (e) {
  console.warn(`Could not read drafts (${e.message}); saving published stories only.`)
}
for (const s of drafts) if (wanted(s)) bySlug[s.full_slug] = s
// Prefer what visitors actually saw: the published version, where there is one.
for (const s of await fetchAll(token, 'published')) if (wanted(s)) bySlug[s.full_slug] = s

const previous = existsSync(OUT) ? JSON.parse(readFileSync(OUT, 'utf8')) : { stories: {} }
const snapshot = {
  saved_at: new Date().toISOString(),
  note: previous.note,
  stories: { ...previous.stories, ...bySlug }
}
writeFileSync(OUT, JSON.stringify(snapshot, null, 2) + '\n')
console.log(`Saved ${Object.keys(bySlug).length} stories: ${Object.keys(bySlug).sort().join(', ')}`)
