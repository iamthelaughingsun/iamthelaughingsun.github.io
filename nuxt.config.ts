export default defineNuxtConfig({
  compatibilityDate: "2025-07-15",
  devtools: { enabled: false },
  css: ["~/site.css"],
  app: {
    head: {
      htmlAttrs: { lang: "ru" },
      title: "Аки — full-stack и мобильный разработчик",
      link: [{ rel: "icon", href: "/favicon.svg" }],
    },
  },
});
