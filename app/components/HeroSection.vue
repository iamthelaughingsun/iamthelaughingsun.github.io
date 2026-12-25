<script setup lang="ts">
import { Button } from '@/components/ui/button'
</script>

<template>
  <section class="relative flex flex-col items-center text-center gap-10 pt-36 lg:pt-52 pb-20 lg:pb-32 px-6 lg:px-0 overflow-hidden">
    <!-- Grid background -->
    <div
      aria-hidden="true"
      class="absolute inset-0 z-0 mask-b-from-80"
      style="background-image: linear-gradient(to right, #80808012 1px, transparent 1px), linear-gradient(to bottom, #80808012 1px, transparent 1px); background-size: 24px 24px;"
    />
    <!-- Red ambient glow -->
    <div aria-hidden="true" class="absolute inset-0 z-0 pointer-events-none" style="background: radial-gradient(ellipse 80% 50% at 50% 20%, rgba(239,68,68,0.07), transparent)" />

    <div aria-hidden="true" class="interference absolute inset-0 pointer-events-none" />

    <!-- Heading -->
    <h1 class="relative z-10 text-white font-raleway font-bold text-[min(8.7vw,48px)] lg:text-[min(6.4vw,80px)] leading-[1.08] lg:leading-[1.05] text-balance animate-fade-in">
      Привет, я <span class="signal name text-red-500 italic tracking-tight">Аки<span aria-hidden="true" data-text="Аки" /></span>.
      <br>
      <span class="signal text-red-500 italic tracking-tight">Full-stack<span aria-hidden="true" data-text="Full-stack" /></span>
      <span> &amp; Mobile</span>
      <br class="lg:hidden">
      <span> разработчик.</span>
    </h1>

    <!-- Description -->
    <p class="relative z-10 text-[13px] lg:text-[15px] font-ui text-white/80 max-w-md lg:max-w-3xl leading-relaxed text-pretty animate-fade-in [animation-delay:100ms]">
      Живу в Москве, пишу веб-приложения и мобильные клиенты. Мой основной стек —
      <span class="text-white font-semibold whitespace-nowrap">Nuxt + Go</span>. В <a class="text-white underline underline-offset-4" href="https://crssr.ru">CRSSR</a>
      я главный разработчик и проджект. Открыт для найма.
    </p>

    <!-- CTA buttons -->
    <div class="relative z-10 flex flex-wrap gap-3 items-center justify-center animate-fade-in [animation-delay:200ms]">
      <Button
        as="a"
        href="https://t.me/lzvrpr"
        variant="outline"
        class="flex gap-2 items-center rounded-md border border-red-500/60 bg-red-500/[0.06] hover:bg-red-500/10 hover:border-red-500 text-white text-xs font-ui h-11 px-3 sm:px-5 touch-manipulation transition-colors duration-200"
      >
        <span aria-hidden="true" class="size-4 inline-block bg-current" :style="iconMask('/icons/telegram.svg')" />
        <span class="sm:hidden">Написать</span><span class="hidden sm:inline">Написать в Telegram</span>
      </Button>
      <Button
        as="a"
        href="https://github.com/iamthelaughingsun"
        target="_blank"
        rel="noopener noreferrer"
        variant="outline"
        class="flex gap-2 items-center rounded-md border-white/20 bg-transparent hover:bg-white/5 hover:border-white text-white text-xs font-ui h-11 px-3 sm:px-5 touch-manipulation transition-colors duration-200"
      >
        <span aria-hidden="true" class="size-4 inline-block bg-current" :style="iconMask('/icons/github.svg')" />
        GitHub
      </Button>
      <Button
        as="a"
        href="#skills"
        variant="outline"
        class="hidden sm:flex gap-2 items-center rounded-md border-white/20 bg-transparent hover:bg-white/5 hover:border-white text-white text-xs font-ui h-11 px-3 sm:px-5 touch-manipulation transition-colors duration-200"
      >
        <span aria-hidden="true" class="size-4 inline-block bg-current" :style="iconMask('/icons/arrow-down.svg')" />
        Навыки
      </Button>
    </div>
  </section>
</template>

<style scoped>
.signal { position: relative; display: inline-block; }
@media (prefers-reduced-motion: no-preference) {
  .signal > span::before,
  .signal > span::after {
    content: attr(data-text);
    position: absolute;
    inset: 0;
    opacity: 0;
    pointer-events: none;
    clip-path: inset(27% 0 57%);
    color: #ff2d45;
    text-shadow: 3px 0 #ffffffcc, -3px 0 #45ffab;
    animation: splice 6.2s steps(1) 2.6s infinite;
  }
  .signal > span::after {
    clip-path: inset(61% 0 28%);
    --shift: -.13em;
    animation-delay: 2.66s;
  }
  .name > span::before, .name > span::after {
    animation-duration: 4.2s;
    animation-delay: .85s;
  }
  .interference::before, .interference::after {
    content: '';
    position: absolute;
    opacity: 0;
    top: 28%;
    left: 3%;
    width: 9%;
    height: 3px;
    color: #ef4444;
    background: currentColor;
    box-shadow: 7vw 4px, 13vw -2px 0 1px, 21vw 34px, 4vw 70px, 10vw 110px 0 -1px, 16vw 142px;
    animation: noise 4.2s steps(1) .85s infinite;
  }
  .interference::after {
    left: auto;
    right: 3%;
    top: 70%;
    rotate: 180deg;
    animation-duration: 6.2s;
    animation-delay: 2.6s;
  }
  @keyframes splice {
    0% { opacity: 1; transform: translateX(var(--shift, .11em)); }
    1.4% { transform: translateX(calc(-.7 * var(--shift, .11em))); }
    3% { transform: translateX(calc(1.4 * var(--shift, .11em))); opacity: .85; }
    4.2% { transform: translateX(var(--shift, .11em)); opacity: .6; }
    5.6%, 100% { opacity: 0; transform: none; }
  }
  @keyframes noise {
    0% { transform: translateX(0); opacity: .8; }
    1.3% { transform: translate(2.5vw, 9px); opacity: .9; }
    2.7% { transform: translate(-1.5vw, -3px); opacity: .55; }
    4%, 100% { opacity: 0; transform: none; }
  }
}
</style>
