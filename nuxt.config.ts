export default defineNuxtConfig({
  compatibilityDate: '2024-11-19',
  modules: ['@nuxtjs/tailwindcss'],
  routeRules: {
    '/products': { ssr: false },
    '/products/**': { ssr: false }
  },
  app: { head: { title: 'Fake Store' } }
})
