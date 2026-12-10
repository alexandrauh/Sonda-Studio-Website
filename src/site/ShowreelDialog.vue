<script setup lang="ts">
import { nextTick, ref } from 'vue'

defineProps<{ src?: string; title?: string }>()
const emit = defineEmits<{ closed: [] }>()

const el = ref<HTMLDialogElement | null>(null)
const video = ref<HTMLVideoElement | null>(null)

async function open() {
    el.value?.showModal()
    await nextTick()
    video.value?.play().catch(() => {})
}

function onClose() {
    video.value?.pause()
    emit('closed')
}

defineExpose({ open })
</script>

<template>
    <dialog ref="el" class="reel" :aria-label="title || 'Video'" @close="onClose" @click.self="el?.close()">
        <button type="button" class="reel-close" aria-label="Close video" @click="el?.close()">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19" /></svg>
        </button>
        <video v-if="src" ref="video" :src="src" controls playsinline preload="none"></video>
    </dialog>
</template>
