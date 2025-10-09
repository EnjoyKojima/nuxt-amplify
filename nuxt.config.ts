export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  runtimeConfig: {
    someEnv: process.env.NUXT_SOME_ENV
  }
})
