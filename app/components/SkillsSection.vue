<script setup lang="ts">
import { skillGroups, alsoSkills } from '@/data/skills'
</script>

<template>
  <section id="skills" class="spread glass">
    <div class="stack-title">
      <h2>Стек</h2>
      <p>В основе моих проектов</p>
      <strong>Nuxt + Go</strong>
    </div>
    <dl>
      <div v-for="group in skillGroups" :key="group.id">
        <dt>{{ group.label }}</dt>
        <dd>{{ group.skills.map(skill => skill.name).join(', ') }}</dd>
      </div>
      <div><dt>Инструменты</dt><dd>{{ alsoSkills.map(skill => skill.name).join(', ') }}</dd></div>
    </dl>
  </section>
</template>
