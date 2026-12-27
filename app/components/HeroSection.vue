<template>
  <section class="cover" aria-label="Знакомство">
    <div class="availability"><HeaderClock /> <span>Открыт для найма</span></div>
    <h1>Привет, я Аки.<br><span>Full-stack &amp; Mobile</span></h1>
    <p>Пишу веб и мобильные приложения. В <a class="text-link" href="https://crssr.ru">CRSSR</a> веду разработку и управляю проектами.</p>
    <div class="actions">
      <a class="primary" href="https://t.me/lzvrpr">
        <span aria-hidden="true" :style="iconMask('/icons/telegram.svg')" />Написать в Telegram
      </a>
      <a class="glass" href="https://github.com/iamthelaughingsun">
        <span aria-hidden="true" :style="iconMask('/icons/github.svg')" />GitHub
      </a>
    </div>
  </section>
</template>
