import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import tailwindcss from '@tailwindcss/vite'
import basicSsl from '@vitejs/plugin-basic-ssl'
import { fileURLToPath } from 'node:url'

// Two pages:
//   index.html          the single-scroll homepage (pre-rendered, see scripts/prerender.mjs)
//   archive/index.html  the previous site, kept at unlinked /archive/ URLs
// https://vite.dev/config/
export default defineConfig(({ command }) => ({
  plugins: [
    vue(),
    tailwindcss(),
    ...(command === 'serve' ? [basicSsl()] : []),
  ],
  server: {
    https: {},
  },
  build: {
    rollupOptions: {
      input: {
        main: fileURLToPath(new URL('./index.html', import.meta.url)),
        archive: fileURLToPath(new URL('./archive/index.html', import.meta.url)),
      },
      output: {
        manualChunks(id) {
          if (/node_modules\/(@vue|vue)\//.test(id)) return 'vue'
        },
      },
    },
  },
}))
