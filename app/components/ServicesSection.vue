<script setup lang="ts">
import { services } from '@/data/services'
</script>

<template>
  <section id="services" class="spread">
    <div class="chapter">
      <h2>Что я <br>делаю<span>.</span></h2>
      <p>Подключусь к отдельной задаче или соберу команду CRSSR под проект.</p>
    </div>
    <div class="index">
      <details v-for="(service, i) in services" :key="service.title" :open="i === 0">
        <summary>{{ service.title }}</summary>
        <p>{{ service.desc }}</p>
      </details>
    </div>
  </section>
</template>
