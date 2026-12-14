import { createApp, createSSRApp } from 'vue'
import OnePage from './OnePage.vue'
import { defaultContent, loadSiteContent, type SiteContent } from './content'
import './site.css'

const root = document.getElementById('app')!
const dataEl = document.getElementById('site-content')
const prerendered = !!root.firstElementChild && !!dataEl

async function start() {
    let content: SiteContent = prerendered ? JSON.parse(dataEl!.textContent || '{}') : defaultContent

    // In dev, and inside the Storyblok editor, read the latest draft so edits
    // show up without a rebuild. Visitors get the content baked in at build time.
    const inEditor = new URLSearchParams(location.search).has('_storyblok')
    if (import.meta.env.DEV || inEditor) {
        content = await loadSiteContent({
            token: import.meta.env.VITE_STORYBLOK_TOKEN,
            version: 'draft'
        })
        createApp(OnePage, { content }).mount(root)
        return
    }

    ;(prerendered ? createSSRApp : createApp)(OnePage, { content }).mount(root)
}

start()
