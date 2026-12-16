import tailwindcss from '@tailwindcss/vite'

export default defineNuxtConfig({
  modules: ['@nuxt/eslint', '@nuxt/test-utils/module', '@nuxtjs/i18n', '@nuxtjs/seo'],

  devtools: { enabled: true },

  app: {
    head: {
      meta: [
        { name: 'theme-color', content: '#080707' },
        { name: 'format-detection', content: 'telephone=no, date=no, email=no, address=no' },
      ],
      link: [
        { rel: 'icon', type: 'image/png', href: '/images/marks/cross.png' },
        { rel: 'apple-touch-icon', href: '/images/marks/touch-icon.png' },
      ],
    },
  },

  css: ['~/assets/css/fonts.css', '~/assets/css/main.css'],

  site: { name: 'Julia Kupina' },

  devServer: { port: 5190 },

  // Pages have no server data, so payload files would be empty extra requests
  experimental: { payloadExtraction: false },

  // GitHub Pages redirects /ru to /ru/ for ru/index.html, but serves ru.html as is
  nitro: { prerender: { autoSubfolderIndex: false } },

  compatibilityDate: '2026-12-01',

  vite: { plugins: [tailwindcss()] },

  typescript: { strict: true },

  eslint: { config: { stylistic: false } },

  i18n: {
    baseUrl: process.env.NUXT_SITE_URL,
    defaultLocale: 'en',
    strategy: 'prefix_except_default',
    locales: [
      { code: 'en', language: 'en-US', name: 'English', file: 'en.ts' },
      { code: 'ru', language: 'ru-RU', name: 'Русский', file: 'ru.ts' },
      { code: 'sr', language: 'sr-Latn-RS', name: 'Srpski', file: 'sr.ts' },
    ],
    detectBrowserLanguage: false,
    experimental: { typedOptionsAndMessages: 'default' },
  },

  skewProtection: false,

  // Previews are drawn by scripts/og-images.ts with the site fonts, which this module cannot load without @nuxt/fonts
  ogImage: { enabled: false },
})
