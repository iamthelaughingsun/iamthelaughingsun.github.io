<script setup lang="ts">
import { projects } from '@/data/projects'
</script>

<template>
  <section id="projects" class="panels">
    <div class="city frame">
      <img :src="withBase('/ink/moscow.svg')" width="1200" height="460" alt="Городские крыши и линии электропередач на фоне красного неба">
      <HeaderClock />
    </div>
    <div class="next frame">
      <h2>Проекты</h2>
      <p v-if="!projects.length">Скоро здесь появятся мои работы.</p>
      <a v-for="project in projects" :key="project.id" :href="project.url" class="ink-link">{{ project.name }}</a>
      <a href="https://t.me/crssrcode" class="ink-link">Новости CRSSR ↗</a>
    </div>
  </section>
</template>
