import { ref, type Ref } from 'vue'
import { useStoryblok, type ISbStoryData } from '@storyblok/vue'
import snapshot from '../snapshot.json'

type StoryblokVersion = 'draft' | 'published'
type StoryblokOptions = NonNullable<Parameters<typeof useStoryblok>[1]>

const savedStories = (snapshot as unknown as { stories: Record<string, ISbStoryData> }).stories

function isStoryblokVersion(value: string | undefined): value is StoryblokVersion {
    return value === 'draft' || value === 'published'
}

export function resolveStoryblokVersion(): StoryblokVersion {
    const explicitVersion = import.meta.env.VITE_STORYBLOK_VERSION
    if (isStoryblokVersion(explicitVersion)) {
        return explicitVersion
    }

    return import.meta.env.DEV ? 'draft' : 'published'
}

/**
 * Archive pages show the saved copy in ../snapshot.json first, so the old
 * texts survive even after the Storyblok stories are changed for the new site.
 * A page that has no saved copy yet falls back to the live Storyblok story.
 * Refresh the saved copy with `npm run archive:snapshot`.
 */
export async function useStoryblokContent(
    slug: string,
    options: StoryblokOptions = {}
): Promise<Ref<ISbStoryData | null>> {
    const saved = savedStories[slug]
    if (saved) {
        return ref(saved)
    }

    return useStoryblok(slug, {
        ...options,
        version: resolveStoryblokVersion()
    }) as Promise<Ref<ISbStoryData | null>>
}
