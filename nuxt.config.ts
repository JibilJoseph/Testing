// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  devtools: { enabled: true },

  // Force SPA mode for static hosting
  ssr: false,

  // Configure for static generation
  nitro: {
    prerender: {
      routes: ["/"],
    },
  },

  // Ensure compatibility date
  compatibilityDate: "2024-04-03",
});
