<script setup lang="ts">
import { skillGroups, alsoSkills } from '@/data/skills'
</script>

<template>
  <section id="skills" class="arsenal frame">
    <div class="raven">
      <h2>Стек<span>.</span></h2>
      <img :src="withBase('/ink/crow.svg')" width="520" height="460" loading="lazy" alt="Ворон на фоне красного солнца">
      <div class="bubble">Nuxt + Go!</div>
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
