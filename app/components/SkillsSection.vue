<script setup lang="ts">
import { skillGroups, alsoSkills } from '@/data/skills'
</script>

<template>
  <section id="skills" class="arsenal frame">
    <div class="stack-title">
      <h2>Стек<span>.</span></h2>
      <p>Основной стек: Nuxt + Go</p>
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