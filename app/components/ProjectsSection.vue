<script setup lang="ts">
import { projects } from '@/data/projects'
</script>

<template>
  <section id="projects" class="projects glass">
    <div>
      <h2>Проекты</h2>
      <p v-if="!projects.length">Скоро здесь появятся мои работы.</p>
      <a v-for="project in projects" :key="project.id" :href="project.url" class="text-link">{{ project.name }}</a>
    </div>
    <a href="https://t.me/crssrcode" class="text-link">Новости CRSSR ↗</a>
  </section>
</template>
