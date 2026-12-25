<template>
  <section id="about" class="split">
    <div>
      <h2>Обо мне</h2>
      <img :src="withBase('/favicon.svg')" alt="" width="84" height="84" class="hidden lg:block mt-10 -rotate-12">
    </div>
    <div class="space-y-5 leading-relaxed text-white/75">
      <p>
        Мне 20. Начинал с Python в Яндекс Лицее, потом писал бэкенд.
        Теперь сам же и делаю кнопки, которые вызывают мои API.
      </p>
      <p>
        С ноября 2025 года мы с <a class="inline-link" href="https://github.com/crssr">командой CRSSR</a>
        делаем свои продукты, берём заказы и участвуем в хакатонах.
        Пишу скиллы для AI-агентов. Если не могу объяснить, что делает сгенерированный код, в прод ему рано.
      </p>
      <blockquote class="py-3 text-white font-raleway font-semibold text-2xl sm:text-3xl leading-tight text-balance">
        «Запрограммировать можно что угодно. Придумать — не всегда».
      </blockquote>
      <p>
        В сети я LZVRPR или iamthelaughingsun. Второй ник взял из эскиза татуировки:
        солнце с широкой улыбкой и глазами черепа. Оттуда и логотип.
        Слушаю брейккор, читаю мангу, играю в MLBB и Доту.
      </p>
      <div class="flex flex-wrap gap-x-6 gap-y-3 pt-3 text-sm">
        <a class="inline-link" href="https://t.me/lzvrpr">@lzvrpr</a>
        <a class="inline-link" href="mailto:lzvrpr@gmail.com">lzvrpr@gmail.com</a>
        <a class="inline-link" href="https://discord.com/users/662613337288212496">Discord: iamthelaughingsun</a>
      </div>
    </div>
  </section>
</template>
