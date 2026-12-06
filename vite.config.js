import { fileURLToPath, URL } from 'node:url'
import process from 'node:process'

import { defineConfig, loadEnv } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueDevTools from 'vite-plugin-vue-devtools'
import tailwindcss from '@tailwindcss/vite'

import seoPlugin from './seo.plugin.js'

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  // loadEnv combina los .env con process.env (este tiene prioridad, p. ej. ENV en Docker).
  const env = loadEnv(mode, process.cwd(), 'VITE_')

  return {
    plugins: [vue(), vueDevTools(), tailwindcss(), seoPlugin(env.VITE_SITE_URL)],
    resolve: {
      alias: {
        '@': fileURLToPath(new URL('./src', import.meta.url)),
      },
    },
  }
})
