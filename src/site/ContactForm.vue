<script setup lang="ts">
import { ref } from 'vue'

defineProps<{ thanks: string; email: string }>()

// Netlify Forms picks this form up from the pre-rendered HTML at deploy time.
const FORM_NAME = 'contact'
const state = ref<'idle' | 'sending' | 'sent' | 'error'>('idle')

async function submit(e: Event) {
    const form = e.target as HTMLFormElement
    if (!form.reportValidity()) return
    state.value = 'sending'
    try {
        const body = new URLSearchParams(new FormData(form) as unknown as Record<string, string>)
        const res = await fetch('/', {
            method: 'POST',
            headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
            body: body.toString()
        })
        if (!res.ok) throw new Error(`HTTP ${res.status}`)
        form.reset()
        state.value = 'sent'
    } catch (err) {
        console.error('Form submission failed:', err)
        state.value = 'error'
    }
}
</script>

<template>
    <form :name="FORM_NAME" method="POST" action="/" data-netlify="true" netlify-honeypot="bot-field" @submit.prevent="submit">
        <input type="hidden" name="form-name" :value="FORM_NAME" />
        <p class="hp" aria-hidden="true"><label>Leave empty <input name="bot-field" tabindex="-1" autocomplete="off" /></label></p>
        <div class="form-grid">
            <label>Full name<input class="field" type="text" name="name" autocomplete="name" required /></label>
            <label>Email<input class="field" type="email" name="email" autocomplete="email" required /></label>
        </div>
        <div class="form-grid">
            <label>Brand / company<input class="field" type="text" name="company" autocomplete="organization" /></label>
            <label>Timing<input class="field" type="text" name="timing" placeholder="e.g. Spring launch" /></label>
        </div>
        <label>About the project<textarea class="field" name="message" rows="4" required></textarea></label>
        <p v-if="state === 'sent'" class="sent" role="status">{{ thanks }}</p>
        <p v-else-if="state === 'error'" class="sent" role="alert">
            Something went wrong. Please email us at <a :href="`mailto:${email}`">{{ email }}</a>.
        </p>
        <button type="submit" class="send" :disabled="state === 'sending'">
            {{ state === 'sending' ? 'Sending…' : 'Send enquiry' }}
        </button>
    </form>
</template>
