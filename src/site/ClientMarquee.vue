<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import type { Client } from './content'

// One row of client logos drifting left forever. Moved by script rather than
// a CSS animation so it can ease to a stop on hover and ease back off again.
defineProps<{ clients: Client[] }>()

const SPEED = 40 // px per second
const EASE = 2.5 // how quickly the speed follows its target; lower is softer
const LOGO_AREA = 4000

// Give every logo roughly the same visual area, so wide wordmarks and
// square badges look equally big. Sizes are in CSS pixels.
function logoStyle(c: Client) {
    if (!c.width || !c.height) return { height: '40px' }
    const ratio = c.width / c.height
    const area = LOGO_AREA * (c.solid ? 0.75 : 1) * (c.scale ?? 1) ** 2
    let h = Math.min(Math.sqrt(area / ratio), 60)
    const w = Math.min(h * ratio, 160)
    h = w / ratio
    return { width: `${Math.round(w)}px`, height: `${Math.round(h)}px` }
}

const track = ref<HTMLElement | null>(null)
let frame = 0
let last = 0
let offset = 0
let speed = SPEED
let target = SPEED

function tick(now: number) {
    const dt = last ? Math.min((now - last) / 1000, 0.1) : 0
    last = now
    speed += (target - speed) * Math.min(1, dt * EASE)
    const width = (track.value?.firstElementChild as HTMLElement | null)?.offsetWidth ?? 0
    if (width) {
        offset = (offset + speed * dt) % width
        track.value!.style.transform = `translate3d(${-offset}px,0,0)`
    }
    frame = requestAnimationFrame(tick)
}

const slowDown = () => (target = 0)
const speedUp = () => (target = SPEED)

onMounted(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    frame = requestAnimationFrame(tick)
})
onBeforeUnmount(() => cancelAnimationFrame(frame))

</script>

<template>
    <div class="marquee" @mouseenter="slowDown" @mouseleave="speedUp" @focusin="slowDown" @focusout="speedUp">
        <div ref="track" class="marquee-track">
            <!-- Three copies, so even very wide screens never see the end of the row. -->
            <ul
                v-for="copy in 3"
                :key="copy"
                class="clients"
                :aria-hidden="copy > 1 ? 'true' : undefined"
            >
                <li v-for="(c, i) in clients" :key="i">
                    <img
                        v-if="c.logo"
                        :src="c.logo"
                        :alt="copy === 1 ? c.name : ''"
                        :width="c.width"
                        :height="c.height"
                        :style="logoStyle(c)"
                        decoding="async"
                    />
                    <span v-else>{{ c.name }}</span>
                </li>
            </ul>
        </div>
    </div>
</template>
