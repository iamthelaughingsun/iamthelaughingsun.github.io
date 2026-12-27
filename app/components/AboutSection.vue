<script setup lang="ts">
const { data: weather, status } = useWeather()
</script>

<template>
  <section id="about" class="spread">
    <div class="chapter">
      <h2>Обо мне<span>.</span></h2>
      <p v-if="weather">Москва / {{ weather.condition }}, {{ weather.temp }} °C · Влажность {{ weather.humidity }}% · УФ {{ weather.uvIndex }}</p>
      <p v-else>Москва / {{ status === 'error' ? 'Погода недоступна' : 'Загружаю погоду…' }}</p>
    </div>
    <div class="bio">
      <p>Мне 20, я Аки. В сети — LZVRPR или iamthelaughingsun. Начинал с Python в Яндекс Лицее, потом писал бэкенд. Теперь сам делаю и кнопки, которые вызывают мои API.</p>
      <p>С ноября 2025 года мы с <a class="ink-link" href="https://github.com/crssr">командой CRSSR</a> делаем свои продукты, берём заказы и участвуем в хакатонах.</p>
      <p>Пишу скиллы для AI-агентов и автоматизирую разработку. Если не могу объяснить, что делает сгенерированный код, в прод ему рано.</p>
      <p>Слушаю брейккор, играю в MLBB и Доту. Из манги люблю «Спокойной ночи, Пунпун», «Токийский гуль» и «Человек-бензопилу».</p>
    </div>
  </section>
  <blockquote class="frame">«Запрограммировать можно что угодно.<br><em>Придумать — не всегда».</em></blockquote>
</template>
