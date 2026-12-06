export default defineNuxtConfig({
  ssr: false,
  devtools: { enabled: true },

  runtimeConfig: {
    public: {
      ghostUrl: 'https://dtorossyan.dev/blog',
      ghostKey: '44d0e3959cc5c6fc560b1024e4',
    },
  },

  css: ['~/assets/css/main.css'],

  app: {
    head: {
      title: 'David Torossyan - Blockchain & Cybersecurity Engineer',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'description', content: 'Golang developer at Gamma Technologies. Cryptography, VPN infrastructure, HSM integrations. Building products through JaiSite.' },
        { property: 'og:title', content: 'David Torossyan - Blockchain & Cybersecurity Engineer' },
        { property: 'og:type', content: 'website' },
        { property: 'og:locale', content: 'ru_RU' },
        { property: 'og:description', content: 'Golang developer at Gamma Technologies. Cryptography, VPN infrastructure, HSM integrations. Building products through JaiSite.' },
        { property: 'og:image', content: '/images/me.webp' },
      ],
      link: [
        { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' },
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;700&family=Space+Mono:wght@400;700&display=swap' },
      ],
    },
  },

  modules: ['@nuxtjs/i18n', '@nuxt/icon'],

  i18n: {
    locales: [
      { code: 'ru', file: 'ru.json', name: 'Русский' },
      { code: 'en', file: 'en.json', name: 'English' },
    ],
    defaultLocale: 'ru',
    strategy: 'prefix',
  },

  postcss: {
    plugins: {
      tailwindcss: {},
      autoprefixer: {},
    },
  },
})
