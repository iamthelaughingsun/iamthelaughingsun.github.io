<template>
  <section class="cover" aria-label="Обложка">
    <div class="portrait">
      <img :src="withBase('/ink/gaze.svg')" width="940" height="780" fetchpriority="high" alt="Глаз с алой радужкой под прядями чёрных волос">
      <svg class="seal" viewBox="0 0 70 148" aria-hidden="true">
        <rect width="70" height="148" fill="currentColor" />
        <path stroke="black" stroke-width="7" fill="none" d="M10 15H59Q56 30 39 40M32 26Q33 49 15 61M27 81L38 137M12 101L56 93M9 123L61 112" />
      </svg>
    </div>
    <div class="byline">
      <p class="caption">Открыт для найма</p>
      <h1><img :src="withBase('/ink/aki.svg')" width="590" height="283" alt="Аки">Full-stack &amp; Mobile</h1>
      <p>Пишу веб и мобильные приложения. В <a class="ink-link" href="https://crssr.ru">CRSSR</a> веду разработку и управляю проектами.</p>
      <div class="actions">
        <a class="cta" href="https://t.me/lzvrpr">Написать в Telegram ↗</a>
        <a class="ink-link" href="https://github.com/iamthelaughingsun">GitHub ↗</a>
      </div>
    </div>
  </section>
</template>
