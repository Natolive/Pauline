import tailwindcss from '@tailwindcss/vite'

export default defineNuxtConfig({
  compatibilityDate: '2024-04-03',
  devtools: { enabled: true },

  ssr: true,
  nitro: { preset: 'static' },

  vite: {
    plugins: [tailwindcss()],
  },

  css: ['~/assets/css/main.css'],

  modules: [
    '@nuxtjs/seo',
    '@nuxtjs/sitemap',
    '@nuxt/image',
    '@nuxtjs/google-fonts',
    '@vueuse/motion/nuxt',
  ],

  googleFonts: {
    families: {
      'Playfair+Display': [400, 600],
      Inter: [400, 500],
    },
    display: 'swap',
    preload: true,
  },

  site: {
    url: 'https://paulinedufour-osteopathe.fr',
    name: 'Pauline Dufour Ostéopathe',
    description:
      'Ostéopathe D.O. à Le Crès (34920). Consultations adultes, nourrissons, femmes enceintes et sportifs. Prise de rendez-vous sur Doctolib.',
    defaultLocale: 'fr',
  },

  sitemap: {
    urls: [
      '/',
      '/osteopathie',
      '/parcours',
      '/cabinet',
      '/tarifs',
      '/contact',
    ],
  },

  robots: {
    disallow: [],
  },

  image: {
    quality: 85,
    format: ['webp', 'jpg'],
  },

  ogImage: {
    enabled: false,
  },

  typescript: {
    strict: true,
    typeCheck: false,
  },

  app: {
    pageTransition: { name: 'page', mode: 'out-in' },
    head: {
      htmlAttrs: { lang: 'fr' },
      charset: 'utf-8',
      viewport: 'width=device-width, initial-scale=1',
      link: [
        { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' },
        { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
        { rel: 'icon', type: 'image/png', sizes: '96x96', href: '/favicon-96x96.png' },
        { rel: 'apple-touch-icon', sizes: '180x180', href: '/apple-touch-icon.png' },
        { rel: 'manifest', href: '/site.webmanifest' },
      ],
      meta: [
        { name: 'theme-color', content: '#47654a' },
      ],
    },
  },
})
