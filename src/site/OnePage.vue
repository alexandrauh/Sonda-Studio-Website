<script setup lang="ts">
import { computed, ref } from 'vue'
import type { SiteContent } from './content'
import ContactForm from './ContactForm.vue'
import ShowreelDialog from './ShowreelDialog.vue'
import defaultShowreel from '../assets/videos/hero-video.mp4'

const props = defineProps<{ content: SiteContent }>()

const year = new Date().getFullYear()
const projectCount = computed(() => String(props.content.work.projects.length).padStart(2, '0'))
const showreel = computed(() => props.content.hero.showreel || defaultShowreel)

const dialog = ref<InstanceType<typeof ShowreelDialog> | null>(null)
const playing = ref<{ src: string; title: string } | null>(null)

function play(src: string, title: string) {
    playing.value = { src, title }
    dialog.value?.open()
}
</script>

<template>
    <header class="site-header">
        <div class="wrap hbar">
            <a href="#top" class="logo" aria-label="Sonda Studios, back to top">
                <img src="/wordmark.svg" alt="Sonda Studios" width="825" height="152" />
            </a>
            <nav aria-label="Main" class="nav-links">
                <a href="#work">Work</a>
                <a href="#approach" class="hide-sm">Approach</a>
                <a href="#contact">Contact</a>
                <a :href="`mailto:${content.contact.email}`" aria-label="Email us" class="ico hide-sm">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="1" /><path d="M3 6l9 7 9-7" /></svg>
                </a>
                <a :href="content.social.instagram" aria-label="Sonda Studios on Instagram" class="ico hide-sm" target="_blank" rel="noopener">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" /></svg>
                </a>
            </nav>
        </div>
    </header>

    <main>
        <section id="top" class="hero" aria-label="Showreel">
            <button type="button" class="play" aria-label="Play showreel" @click="play(showreel, 'Showreel')">
                <span class="ring">
                    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true"><path d="M7 4.5v15l12.5-7.5z" /></svg>
                </span>
                <span class="txt">Play showreel</span>
            </button>
            <div class="wrap hero-foot">
                <h1 class="hero-line serif">{{ content.hero.headline }}</h1>
                <p>{{ content.hero.caption }}</p>
            </div>
        </section>

        <section class="intro" aria-labelledby="intro-h">
            <div class="wrap split">
                <div>
                    <p class="label">{{ content.intro.label }}</p>
                    <h2 id="intro-h" class="intro-line serif">{{ content.intro.headline }}</h2>
                </div>
                <div class="intro-body">
                    <p v-for="(p, i) in content.intro.paragraphs" :key="i">{{ p }}</p>
                </div>
            </div>
        </section>

        <section id="work" class="work" aria-labelledby="work-h">
            <div class="wrap">
                <div class="sec-head">
                    <h2 id="work-h" class="label">{{ content.work.label }}</h2>
                    <span>{{ projectCount }} projects</span>
                </div>
                <div class="work-grid">
                    <component
                        :is="p.video ? 'button' : 'div'"
                        v-for="(p, i) in content.work.projects"
                        :key="i"
                        class="tile"
                        :type="p.video ? 'button' : undefined"
                        :aria-label="p.video ? `Play ${p.client} – ${p.title}` : undefined"
                        @click="p.video && play(p.video, `${p.client} – ${p.title}`)"
                    >
                        <div class="frame">
                            <img v-if="p.image" :src="p.image" alt="" loading="lazy" decoding="async" />
                            <span class="playdot" aria-hidden="true">
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M7 4.5v15l12.5-7.5z" /></svg>
                            </span>
                            <small v-if="!p.image">Film still / looping preview</small>
                        </div>
                        <div class="meta">
                            <span class="t serif">{{ p.client }} <i>|</i> {{ p.title }}</span>
                            <span class="s">{{ p.scope }}</span>
                        </div>
                    </component>
                </div>
            </div>
        </section>

        <section id="approach" class="approach" aria-labelledby="approach-h">
            <div class="wrap">
                <h2 id="approach-h" class="serif">{{ content.approach.headline }}</h2>
                <div class="split">
                    <div
                        v-for="(col, key) in { lead: content.approach.lead, support: content.approach.support }"
                        :key="key"
                        :class="['col', { lead: key === 'lead' }]"
                    >
                        <p class="label">{{ col.label }}</p>
                        <h3 class="serif">{{ col.title }}</h3>
                        <ul>
                            <li v-for="item in col.items" :key="item">{{ item }}</li>
                        </ul>
                    </div>
                </div>
            </div>
        </section>

        <section class="clients-sec" aria-labelledby="clients-h">
            <div class="wrap">
                <h2 id="clients-h" class="label">{{ content.clients.label }}</h2>
                <ul class="clients">
                    <li v-for="(name, i) in content.clients.names" :key="i">{{ name }}</li>
                </ul>
            </div>
        </section>

        <section id="contact" class="contact" aria-labelledby="contact-h">
            <div class="wrap split">
                <div class="contact-l">
                    <h2 id="contact-h" class="serif">{{ content.contact.headline }}</h2>
                    <p>{{ content.contact.text }}</p>
                    <a class="mail" :href="`mailto:${content.contact.email}`">{{ content.contact.email }}</a>
                </div>
                <ContactForm :thanks="content.contact.thanks" :email="content.contact.email" />
            </div>
        </section>
    </main>

    <footer class="site-footer">
        <div class="wrap fbar">
            <div class="fl">
                <span>{{ content.footer.tagline }}</span>
                <span>© {{ year }} Sonda Studios</span>
            </div>
            <div class="fr">
                <a :href="content.social.instagram" target="_blank" rel="noopener">Instagram</a>
                <a :href="content.social.tiktok" target="_blank" rel="noopener">TikTok</a>
                <a :href="content.social.facebook" target="_blank" rel="noopener">Facebook</a>
                <a href="#top">Back to top</a>
            </div>
        </div>
    </footer>

    <ShowreelDialog ref="dialog" :src="playing?.src" :title="playing?.title" @closed="playing = null" />
</template>
