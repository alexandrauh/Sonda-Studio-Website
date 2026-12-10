import { createSSRApp } from 'vue'
import { renderToString } from 'vue/server-renderer'
import OnePage from './OnePage.vue'
import type { SiteContent } from './content'

export { loadSiteContent } from './content'

export function render(content: SiteContent): Promise<string> {
    return renderToString(createSSRApp(OnePage, { content }))
}
