// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  modules: ['@nuxt/content'],
  nitro: { preset: 'static' },
  // Pin provider behavior (removes some warnings on newer Node runtimes)
  compatibilityDate: '2025-07-01',
  content: {
    documentDriven: false,
    // Prefer native SQLite on Node >= 22.5 to avoid installing native deps
    experimental: { sqliteConnector: 'native', nativeSqlite: true }
  },
  app: {
    head: {
      title: 'Catálogo de Laptops',
      meta: [{ name: 'viewport', content: 'width=device-width, initial-scale=1' }]
    }
  }
})