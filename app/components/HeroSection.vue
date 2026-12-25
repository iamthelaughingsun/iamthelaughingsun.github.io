<script setup lang="ts">
import { Button } from '@/components/ui/button'
</script>

<template>
  <section class="relative flex flex-col items-center text-center gap-10 pt-40 lg:pt-56 pb-24 lg:pb-48 px-6 lg:px-0 overflow-hidden">
    <!-- Grid background -->
    <div
      aria-hidden="true"
      class="absolute inset-0 z-0 mask-b-from-80"
      style="background-image: linear-gradient(to right, #80808012 1px, transparent 1px), linear-gradient(to bottom, #80808012 1px, transparent 1px); background-size: 24px 24px;"
    />
    <!-- Red ambient glow -->
    <div aria-hidden="true" class="absolute inset-0 z-0 pointer-events-none" style="background: radial-gradient(ellipse 80% 50% at 50% 20%, rgba(239,68,68,0.07), transparent)" />

    <!-- Heading -->
    <h1 class="relative z-10 text-white font-raleway font-bold text-[48px] lg:text-[80px] leading-[1.08] lg:leading-[1.05] text-balance animate-fade-in">
      Привет, я
      <br class="lg:hidden">
      <span class="text-red-500 italic tracking-tight"> Аки</span>.
      <br>
      <span class="text-red-500 italic tracking-tight">Full-stack</span>
      <span> &amp; Mobile</span>
      <br class="lg:hidden">
      <span> разработчик.</span>
    </h1>

    <!-- Description -->
    <p class="relative z-10 text-[13px] lg:text-[15px] font-ui text-white/80 max-w-md lg:max-w-3xl leading-relaxed text-pretty animate-fade-in [animation-delay:100ms]">
      Живу в Москве, пишу веб-приложения и мобильные клиенты. Мой основной стек —
      <span class="text-white">Nuxt + Go</span>. В <a class="text-white underline underline-offset-4" href="https://crssr.ru">CRSSR</a>
      я главный разработчик и проджект. Открыт для найма.
    </p>

    <!-- CTA buttons -->
    <div class="relative z-10 flex flex-wrap gap-3 items-center justify-center animate-fade-in [animation-delay:200ms]">
      <Button
        as="a"
        href="#projects"
        variant="outline"
        class="flex gap-2 items-center rounded-md border border-red-500/60 bg-red-500/[0.06] hover:bg-red-500/10 hover:border-red-500 text-white text-xs font-ui h-9 px-5 touch-manipulation transition-colors duration-200"
      >
        <span aria-hidden="true" class="size-4 inline-block bg-current" :style="iconMask('/icons/arrow-down.svg')" />
        Мои работы
      </Button>
      <Button
        as="a"
        href="https://github.com/iamthelaughingsun"
        target="_blank"
        rel="noopener noreferrer"
        variant="outline"
        class="flex gap-2 items-center rounded-md border-white/20 bg-transparent hover:bg-white/5 hover:border-white text-white text-xs font-ui h-9 px-5 touch-manipulation transition-colors duration-200"
      >
        <span aria-hidden="true" class="size-4 inline-block bg-current" :style="iconMask('/icons/github.svg')" />
        GitHub
      </Button>
      <Button
        as="a"
        href="https://t.me/lzvrpr"
        target="_blank"
        rel="noopener noreferrer"
        variant="outline"
        class="flex gap-2 items-center rounded-md border-white/20 bg-transparent hover:bg-white/5 hover:border-white text-white text-xs font-ui h-9 px-5 touch-manipulation transition-colors duration-200"
      >
        <span aria-hidden="true" class="size-4 inline-block bg-current" :style="iconMask('/icons/telegram.svg')" />
        Связаться со мной
      </Button>
    </div>
  </section>
</template>
