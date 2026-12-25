<script setup lang="ts">
const title = 'Портфолио • Аки'
const description = 'Аки (LZVRPR) — full-stack и мобильный разработчик из Москвы. Nuxt + Go. Главный разработчик и проджект в CRSSR. Открыт для найма.'
const url = 'https://iamthelaughingsun.github.io'

useSeoMeta({
  title,
  description,
  ogTitle: title,
  ogDescription: description,
  ogUrl: url,
  ogType: 'website',
  ogLocale: 'ru_RU',
  ogSiteName: 'iamthelaughingsun.github.io',
  ogImage: `${url}/icon-512.png`,
  ogImageWidth: 512,
  ogImageHeight: 512,
  twitterCard: 'summary',
  twitterTitle: title,
  twitterDescription: description,
  twitterImage: `${url}/icon-512.png`,
})

useHead({
  htmlAttrs: { class: 'dark' },
  link: [{ rel: 'canonical', href: url }],
  meta: [{ name: 'theme-color', content: '#0f0e0d' }],
})
</script>

<template>
  <div class="flex flex-col min-h-dvh">
    <a
      href="#main"
      class="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-1/2 focus:-translate-x-1/2 focus:z-tooltip focus:rounded-md focus:bg-base focus:px-4 focus:py-2 focus:text-sm focus:text-white focus:ring-2 focus:ring-ring"
    >
      Перейти к содержимому
    </a>
    <AppHeader />
    <main id="main" class="flex flex-col">
      <HeroSection />
      <ProjectsSection />
      <ServicesSection />
      <SkillsSection />
      <AboutSection />
    </main>
    <AppFooter />
  </div>
</template>
