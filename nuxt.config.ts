export default defineNuxtConfig({
  devtools: { enabled: true },
  modules: ['@nuxtjs/tailwindcss'],
  css: ['~/assets/css/main.css'],
  app: {
    head: {
      title: 'Shazeefilms — Videography, Photography & Drone Coverage | Abuja',
      meta: [
        { name: 'description', content: 'Professional videography, photography, and drone coverage services in Abuja, Nigeria. Book your shoot today.' },
        { property: 'og:title', content: 'Shazeefilms — Premium Media Production in Abuja' },
        { property: 'og:description', content: 'High-quality videography, photography, and drone coverage services.' },
        { name: 'theme-color', content: '#0a0a0a' },
      ],
      link: [
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap' },
      ],
    },
  },
})
