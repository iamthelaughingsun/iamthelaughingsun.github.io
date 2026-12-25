<script setup lang="ts">
import { Button } from '@/components/ui/button'
</script>

<template>
  <section class="cover relative grid items-center overflow-hidden px-6 lg:px-24">
    <GhoulMark />
    <div class="relative flex flex-col items-start gap-7">
      <span class="volume" aria-hidden="true">VOL. 01　/　AKI</span>
      <h1 class="relative z-10 text-red-500 font-raleway font-bold leading-[1.02] tracking-tight animate-fade-in">
        Привет, я
        <span class="text-red-500 italic tracking-tight"> Аки</span>.
        <br>
        <span class="italic">Full-stack</span>
        <span> &amp; Mobile</span>
        <br>
        <span> разработчик.</span>
      </h1>

      <!-- Description -->
      <p class="relative z-10 text-[13px] lg:text-[15px] font-ui text-red-500 max-w-md lg:max-w-xl leading-relaxed text-pretty animate-fade-in [animation-delay:100ms]">
        Я Full-stack и Mobile разработчик из Москвы. На фронте работаю с
        <span class="text-red-500">Vue</span>, <span class="text-red-500">Nuxt</span>,
        <span class="text-red-500">React</span> и <span class="text-red-500">Next.js</span>.
        На бэке пишу на <span class="text-red-500">Python</span> (FastAPI/Django) и
        <span class="text-red-500">Go</span>. В мобайле использую
        <span class="text-red-500">Flutter</span> и нативные
        <span class="text-red-500">Swift</span>/<span class="text-red-500">Kotlin</span>.
        Также работаю как Project Manager.
      </p>

      <!-- CTA buttons -->
      <div class="relative z-10 flex flex-wrap gap-2 items-center animate-fade-in [animation-delay:200ms]">
        <Button
          as="a"
          href="#projects"
          variant="outline"
          class="flex gap-2 items-center rounded-md border border-red-500 bg-red-500 hover:underline text-black font-bold text-xs font-ui h-9 px-3 sm:px-5 touch-manipulation transition-colors duration-200"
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
          class="flex gap-2 items-center rounded-md border-red-500/20 bg-transparent hover:bg-red-500/5 hover:border-red-500 text-red-500 text-xs font-ui h-9 px-3 sm:px-5 touch-manipulation transition-colors duration-200"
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
          class="flex gap-2 items-center rounded-md border-red-500/20 bg-transparent hover:bg-red-500/5 hover:border-red-500 text-red-500 text-xs font-ui h-9 px-3 sm:px-5 touch-manipulation transition-colors duration-200"
        >
          <span aria-hidden="true" class="size-4 inline-block bg-current" :style="iconMask('/icons/telegram.svg')" />
          Связаться со мной
        </Button>
      </div>
    </div>
  </section>
</template>

<style scoped>
.cover { padding-block: 5rem 4rem; }
h1 { font-size: clamp(1.75rem, 8.6vw, 4rem); }
@media (min-width: 1024px) {
  .cover { grid-template-columns: 56% 44%; padding-block: 10rem 7rem; }
  .cover > :last-child { grid-area: 1 / 1; }
  h1 { font-size: clamp(2.5rem, 4.7vw, 6rem); }
}
</style>
