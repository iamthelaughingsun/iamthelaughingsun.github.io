export default defineNuxtConfig({
  compatibilityDate: "2025-07-15",
  devtools: { enabled: false },
  css: ["~/site.css"],
  app: {
    head: {
      htmlAttrs: { lang: "ru" },
      title: "SNRSUI — компоненты для Vue",
      link: [{ rel: "icon", href: "/favicon.svg" }],
    },
  },
});
