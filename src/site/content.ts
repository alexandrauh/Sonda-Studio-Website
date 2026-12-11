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

export interface Client {
    name: string
    /** Logo image URL. Logos sit on a white strip, so white backgrounds are fine. */
    logo?: string
    /** Pixel size of the logo file, used to size every logo to the same visual weight. */
    width?: number
    height?: number
    /** Logo is a solid block (e.g. white on black), so it reads heavier and is drawn a little smaller. */
    solid?: boolean
    /** Optical correction for a logo that still looks too light or too heavy (1 = no change). */
    scale?: number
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
    clients: { label: string; list: Client[] }
    contact: { headline: string; text: string; email: string; thanks: string }
    footer: { tagline: string }
    social: { instagram: string; tiktok: string; facebook: string }
}

const defaultClients: Client[] = [
        { name: 'Masta', logo: '/clients/masta.webp', width: 240, height: 240, solid: true },
        { name: 'David Lloyd Clubs', logo: '/clients/david-lloyd-clubs.webp', width: 617, height: 240 },
        { name: 'Pennsylvania Castle Estate', logo: '/clients/pennsylvania-castle-estate.webp', width: 489, height: 240, scale: 1.2 },
        { name: 'Science in Sport', logo: '/clients/science-in-sport.webp', width: 383, height: 240 },
        { name: 'Applied Horsemanship', logo: '/clients/applied-horsemanship.webp', width: 202, height: 240 },
        { name: 'Holland Cooper', logo: '/clients/holland-cooper.webp', width: 720, height: 47 },
        { name: 'Restorative Solutions', logo: '/clients/restorative-solutions.webp', width: 698, height: 194 },
        { name: 'Annette Paterakis', logo: '/clients/annette-paterakis.webp', width: 720, height: 187 },
        { name: 'Becky Downie', logo: '/clients/becky-downie.webp', width: 623, height: 240 },
        { name: 'Angus Corrie-Deane', logo: '/clients/angus-corrie-deane.webp', width: 720, height: 152 },
        { name: 'Duncan Equine Group', logo: '/clients/duncan-equine-group.webp', width: 231, height: 155 },
        { name: 'Harry Hall', logo: '/clients/harry-hall.webp', width: 240, height: 240, solid: true },
        { name: 'Horsemanship Hub', logo: '/clients/horsemanship-hub.webp', width: 720, height: 113 },
        { name: 'Matt Hampson Foundation', logo: '/clients/matt-hampson-foundation.webp', width: 720, height: 226 },
        { name: 'Ben Atkinson Method', logo: '/clients/ben-atkinson-method.webp', width: 132, height: 240, solid: true },
        { name: 'Albion Saddlemakers', logo: '/clients/albion-saddlemakers.webp', width: 284, height: 150 },
        { name: 'British Grooms Association', logo: '/clients/british-grooms-association.webp', width: 213, height: 240 },
        { name: 'Saffron Cresswell', logo: '/clients/saffron-cresswell.webp', width: 720, height: 204 },
        { name: 'Magna Horses', logo: '/clients/magna-horses.webp', width: 330, height: 240 }
]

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
    clients: { label: 'Trusted by', list: defaultClients },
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
    const clientList: Client[] = Array.isArray(c.clients) && c.clients.length
        ? c.clients
              .map((x: Blok) => {
                  const logo = asset(x.logo)
                  // Storyblok asset URLs carry the image size: /f/<space>/<width>x<height>/...
                  const size = logo?.match(/\/(\d+)x(\d+)\//)
                  return {
                      name: text(x.name, ''),
                      logo,
                      width: size ? Number(size[1]) : undefined,
                      height: size ? Number(size[2]) : undefined,
                      solid: x.solid === true,
                      scale: Number(x.scale) > 0 ? Number(x.scale) : undefined
                  }
              })
              .filter((x: Client) => x.name || x.logo)
        : d.clients.list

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
        clients: { label: text(c.clients_label, d.clients.label), list: clientList },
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
