<script setup lang="ts">
import { Button } from '@/components/ui/button'
</script>

<template>
  <section class="intro text-center">
    <h1 class="font-raleway font-bold tracking-tight">
      Привет, я <em class="name text-red-500">Аки</em>.<br>
      Full-stack &amp; Mobile<br>разработчик.
    </h1>
    <p class="mx-auto mt-7 max-w-xl text-pretty leading-relaxed text-white/75">
      Живу в Москве. В <a class="inline-link" href="https://crssr.ru">CRSSR</a> я главный разработчик и проджект.
      Для веба чаще всего выбираю <strong class="text-white whitespace-nowrap">Nuxt + Go</strong>,
      для мобильных приложений — Flutter. Открыт для найма.
    </p>
    <div class="mt-8 flex justify-center items-center gap-3">
      <Button as="a" href="https://t.me/lzvrpr" class="h-11 bg-red-500 text-black hover:bg-red-400 px-4 font-semibold">
        <span aria-hidden="true" class="size-4 bg-current" :style="iconMask('/icons/telegram.svg')" />
        Написать<span class="hidden sm:inline -ml-1">в Telegram</span>
      </Button>
      <Button as="a" href="https://github.com/iamthelaughingsun" variant="outline" class="h-11 border-white/20 bg-transparent">
        <span aria-hidden="true" class="size-4 bg-current" :style="iconMask('/icons/github.svg')" />
        GitHub
      </Button>
    </div>
  </section>
</template>

<style scoped>
.intro { padding: clamp(8.5rem, 14vw, 12rem) 0 clamp(5rem, 9vw, 8rem); }
h1 { font-size: clamp(1.7rem, min(9vw, 6vw + 1rem), 5rem); line-height: 1.06; }
.name { position: relative; display: inline-block; }
@media (prefers-reduced-motion: no-preference) {
  .name::after {
    content: 'Аки';
    position: absolute;
    inset: 0;
    clip-path: inset(44% 0 34%);
    animation: slip 7s steps(1) infinite;
  }
  @keyframes slip {
    0%, 96%, 100% { transform: none; opacity: 0; }
    97% { transform: translateX(5px); opacity: 1; }
    99% { transform: translateX(-3px); opacity: 1; }
  }
}
</style>
