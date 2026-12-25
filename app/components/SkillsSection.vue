<script setup lang="ts">
import { skillGroups } from '@/data/skills'
</script>

<template>
  <section id="skills" class="split">
    <h2>Стек</h2>
    <dl class="divide-y divide-white/10">
      <div v-for="group in skillGroups" :key="group.label" class="grid gap-1 py-4 first:pt-0 last:pb-0 sm:grid-cols-[9rem_1fr] leading-relaxed">
        <dt class="font-semibold">{{ group.label }}</dt>
        <dd class="text-white/70 text-pretty">
          <template v-for="(skill, index) in group.skills" :key="skill">
            <span :class="{ 'text-red-400 font-semibold': skill === 'Nuxt' || skill === 'Go' }">{{ skill }}</span>{{ index < group.skills.length - 1 ? ', ' : '' }}
          </template>
        </dd>
      </div>
    </dl>
  </section>
</template>
