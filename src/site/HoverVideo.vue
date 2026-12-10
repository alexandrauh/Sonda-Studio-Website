<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'

// A muted, looping video that shows its first frame (or poster) and plays
// while the pointer is over its parent element (the hero or the work tile frame). On touch
// screens, which have no hover, it plays while it is on screen instead.
defineProps<{ src: string; poster?: string }>()

const video = ref<HTMLVideoElement | null>(null)
let observer: IntersectionObserver | null = null
let target: HTMLElement | null = null

// The parent gets `is-playing` while the video runs, so the play cue can fade out.
const setPlaying = (on: boolean) => video.value?.parentElement?.classList.toggle('is-playing', on)
const onPlay = () => setPlaying(true)
const onPause = () => setPlaying(false)

const play = () => video.value?.play().catch(() => {})
const pause = () => video.value?.pause()

onMounted(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    if (window.matchMedia('(hover: hover)').matches) {
        target = video.value?.parentElement ?? null
        target?.addEventListener('mouseenter', play)
        target?.addEventListener('mouseleave', pause)
    } else if (video.value) {
        observer = new IntersectionObserver(([entry]) => (entry?.isIntersecting ? play() : pause()), {
            threshold: 0.6
        })
        observer.observe(video.value)
    }
})

onBeforeUnmount(() => {
    target?.removeEventListener('mouseenter', play)
    target?.removeEventListener('mouseleave', pause)
    observer?.disconnect()
})
</script>

<template>
    <video
        ref="video"
        class="hover-video"
        :src="poster ? src : `${src}#t=0.1`"
        :poster="poster"
        muted
        loop
        playsinline
        preload="metadata"
        disablepictureinpicture
        aria-hidden="true"
        @play="onPlay"
        @pause="onPause"
    ></video>
</template>
