import { defineNuxtConfig } from 'nuxt/config'

export default defineNuxtConfig({
  extends: [
    './layers/theme',
  ],
  modules: [
    '@nuxtjs/tailwindcss',
  ],
  future: {
    compatibilityVersion: 4,
  },
})
