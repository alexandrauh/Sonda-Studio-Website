// Content for the single-scroll homepage.
//
// The defaults below are the agreed design copy. When a Storyblok story with
// the slug `one-pager` exists, any field filled in there replaces the default
// (see README, "Editing the homepage in Storyblok"). Empty fields keep the
// default, so the page never renders blank.

export interface Project {
    client: string
    title: string
    scope: string
    image?: string
    video?: string
}

export interface ServiceColumn {
    label: string
    title: string
    items: string[]
}

export interface SiteContent {
    hero: { headline: string; caption: string; showreel?: string }
    intro: { label: string; headline: string; paragraphs: string[] }
    work: { label: string; projects: Project[] }
    approach: { headline: string; lead: ServiceColumn; support: ServiceColumn }
    clients: { label: string; names: string[] }
    contact: { headline: string; text: string; email: string; thanks: string }
    footer: { tagline: string }
    social: { instagram: string; tiktok: string; facebook: string }
}

const placeholderProjects: Project[] = [
    { client: 'Client', title: 'Campaign', scope: 'Direction · Film' },
    { client: 'Client', title: 'Campaign', scope: 'Campaign · Social' },
    { client: 'Client', title: 'Campaign', scope: 'Direction · Film' },
    { client: 'Client', title: 'Campaign', scope: 'End to end' },
    { client: 'Client', title: 'Campaign', scope: 'Direction · Film' },
    { client: 'Client', title: 'Campaign', scope: 'Campaign · Social' }
]

export const defaultContent: SiteContent = {
    hero: {
        headline: 'Campaign films, directed with intent.',
        caption: 'Showreel — 2026'
    },
    intro: {
        label: 'Sonda Studios',
        headline: 'Creative direction & campaign production for brands.',
        paragraphs: [
            'We conceive, direct and produce campaign films — from the first idea to the final cut.',
            'Around the creative, we can carry the whole campaign: production management, rollout and the social strategy that gets it seen. Bring us in at the start and we’ll guide it end to end, or drop us in wherever you need us.'
        ]
    },
    work: { label: 'Selected work', projects: placeholderProjects },
    approach: {
        headline: 'Both sides of the coin. Creative first.',
        lead: {
            label: 'We lead with',
            title: 'Creative & film',
            items: [
                'Campaign concept & creative direction',
                'Treatment, scripting & casting',
                'Film production — direction, shoot, crew',
                'Edit, grade & post-production'
            ]
        },
        support: {
            label: 'And when you need it',
            title: 'End-to-end support',
            items: [
                'Full campaign management, start to finish',
                'Social strategy & rollout planning',
                'Cutdowns and assets for every platform',
                'Ongoing social content support'
            ]
        }
    },
    clients: { label: 'Trusted by', names: Array(6).fill('Client') },
    contact: {
        headline: 'Get in touch.',
        text: 'Tell us about the campaign — where it is now and where you’d like it to go.',
        email: 'info@sondastudios.com',
        thanks: 'Thank you — we’ll be in touch shortly.'
    },
    footer: { tagline: 'Creative direction & campaign production' },
    social: {
        instagram: 'https://www.instagram.com/_sondastudios_/',
        tiktok: 'https://www.tiktok.com/@sondastudios_',
        facebook: 'https://www.facebook.com/share/1KM2h6kD3X/?mibextid=wwXIfr'
    }
}

// ---------------------------------------------------------------------------
// Storyblok

export const ONE_PAGER_SLUG = 'one-pager'

type Blok = Record<string, any>

const text = (value: unknown, fallback: string) =>
    typeof value === 'string' && value.trim() ? value.trim() : fallback

const asset = (value: unknown) =>
    value && typeof value === 'object' && typeof (value as Blok).filename === 'string' && (value as Blok).filename
        ? ((value as Blok).filename as string)
        : undefined

const lines = (value: unknown, fallback: string[]) => {
    if (typeof value !== 'string' || !value.trim()) return fallback
    return value.split('\n').map((l) => l.trim()).filter(Boolean)
}

const paragraphs = (value: unknown, fallback: string[]) => {
    if (typeof value !== 'string' || !value.trim()) return fallback
    return value.split(/\n\s*\n/).map((p) => p.replace(/\s*\n\s*/g, ' ').trim()).filter(Boolean)
}

const column = (c: Blok, prefix: string, fallback: ServiceColumn): ServiceColumn => ({
    label: text(c[`${prefix}_label`], fallback.label),
    title: text(c[`${prefix}_title`], fallback.title),
    items: lines(c[`${prefix}_items`], fallback.items)
})

/** Maps the `one-pager` story's fields onto the page, keeping defaults for empty fields. */
export function fromStoryblok(c: Blok, d: SiteContent = defaultContent): SiteContent {
    const projects: Project[] = Array.isArray(c.projects) && c.projects.length
        ? c.projects.map((p: Blok) => ({
              client: text(p.client, ''),
              title: text(p.title, ''),
              scope: text(p.scope, ''),
              image: asset(p.image),
              video: asset(p.video) ?? (text(p.video_url, '') || undefined)
          }))
        : d.work.projects
    const clientNames: string[] = Array.isArray(c.clients) && c.clients.length
        ? c.clients.map((x: Blok) => text(x.name, '')).filter(Boolean)
        : lines(c.client_names, d.clients.names)

    return {
        hero: {
            headline: text(c.hero_headline, d.hero.headline),
            caption: text(c.hero_caption, d.hero.caption),
            showreel: asset(c.showreel) ?? d.hero.showreel
        },
        intro: {
            label: text(c.intro_label, d.intro.label),
            headline: text(c.intro_headline, d.intro.headline),
            paragraphs: paragraphs(c.intro_text, d.intro.paragraphs)
        },
        work: { label: text(c.work_label, d.work.label), projects },
        approach: {
            headline: text(c.approach_headline, d.approach.headline),
            lead: column(c, 'lead', d.approach.lead),
            support: column(c, 'support', d.approach.support)
        },
        clients: { label: text(c.clients_label, d.clients.label), names: clientNames },
        contact: {
            headline: text(c.contact_headline, d.contact.headline),
            text: text(c.contact_text, d.contact.text),
            email: text(c.email, d.contact.email),
            thanks: text(c.contact_thanks, d.contact.thanks)
        },
        footer: { tagline: text(c.footer_tagline, d.footer.tagline) },
        social: {
            instagram: text(c.instagram_url, d.social.instagram),
            tiktok: text(c.tiktok_url, d.social.tiktok),
            facebook: text(c.facebook_url, d.social.facebook)
        }
    }
}

/**
 * Loads the homepage content. Used by the pre-render step at build time and,
 * inside the Storyblok editor, by the browser. Falls back to the defaults when
 * there is no token, no `one-pager` story yet, or Storyblok can't be reached.
 */
export async function loadSiteContent(opts: {
    token?: string
    version?: 'draft' | 'published'
}): Promise<SiteContent> {
    if (!opts.token) return defaultContent
    const url = new URL(`https://api.storyblok.com/v2/cdn/stories/${ONE_PAGER_SLUG}`)
    url.search = new URLSearchParams({
        token: opts.token,
        version: opts.version ?? 'published',
        cv: String(Date.now())
    }).toString()
    try {
        const res = await fetch(url)
        if (!res.ok) return defaultContent
        const { story } = await res.json()
        return story?.content ? fromStoryblok(story.content) : defaultContent
    } catch {
        return defaultContent
    }
}
