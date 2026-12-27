<script setup lang="ts">
import { projects } from '@/data/projects'
</script>

<template>
  <section id="projects" class="next frame">
    <h2>Проекты</h2>
    <div>
      <p v-if="!projects.length">Скоро здесь появятся мои работы.</p>
      <a v-for="project in projects" :key="project.id" :href="project.url" class="ink-link">{{ project.name }}</a>
      <a href="https://t.me/crssrcode" class="ink-link">Новости CRSSR ↗</a>
    </div>
  </section>
</template>
