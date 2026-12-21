// https://nuxt.com/docs/api/configuration/nuxt-config

// nuxt.config's app.head.link entries are static strings resolved at build
// time — Nuxt does not run them through baseURL the way it does bundled
// assets, so the prefix has to be applied here by hand.
const baseURL = process.env.NUXT_APP_BASE_URL || '/'
const asset = (path: string) => (baseURL === '/' ? path : baseURL.replace(/\/$/, '') + path)

export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: false },
  modules: ['shadcn-nuxt', '@nuxtjs/tailwindcss', '@nuxt/fonts'],
  shadcn: {
    prefix: '',
    componentDir: './app/components/ui'
  },
  css: ['~/assets/css/main.css'],
  fonts: {
    defaults: {
      subsets: ['latin', 'cyrillic'],
      weights: [400, 500, 600, 700],
      styles: ['normal', 'italic'],
    },
    families: [
      { name: 'Raleway', provider: 'google', global: true },
      { name: 'Inter', provider: 'google', global: true },
    ],
  },
  // The prerender crawler always starts at '/', which 404s once baseURL isn't
  // '/' (GitHub Pages project site) — point it at the real prefixed route.
  nitro: {
    prerender: {
      routes: [baseURL],
    },
  },
  app: {
    // A GitHub Pages project site is served from /<repo>/, so every asset and
    // link needs that prefix; a user site (<owner>.github.io) is served from
    // the root. The CI workflow picks the right one and passes it via env;
    // defaults to '/' for local dev and any future custom-domain deploy.
    baseURL,
    head: {
      htmlAttrs: { lang: 'ru' },
      link: [
        { rel: 'icon', href: asset('/favicon.ico'), sizes: '48x48' },
        { rel: 'icon', href: asset('/favicon.svg'), type: 'image/svg+xml' },
        { rel: 'apple-touch-icon', href: asset('/apple-touch-icon.png') },
        { rel: 'manifest', href: asset('/site.webmanifest') },
      ],
    },
  },
})
