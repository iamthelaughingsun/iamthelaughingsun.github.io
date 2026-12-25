<script setup lang="ts">
import { Card, CardContent } from '@/components/ui/card'
import type { SkillGroup } from '@/data/skills'

defineProps<{ group: SkillGroup }>()
</script>

<template>
  <Card class="relative overflow-hidden rounded-md border border-white/10 bg-stone-950/60">
    <GlowBlob />
    <CardContent class="relative z-10 p-5 sm:p-7 flex flex-col gap-4">
      <span aria-hidden="true" class="size-5 inline-block bg-red-500" :style="iconMask(group.icon)" />

      <h3 class="font-raleway font-bold text-white text-3xl lg:text-4xl leading-tight">
        <span class="italic tracking-tight" :class="group.colorClass">{{ group.label }}</span>
        {{ ' ' }}
        <span>{{ group.labelItalic }}</span>
      </h3>

      <p class="font-ui text-white/60 text-xs leading-relaxed text-pretty">{{ group.desc }}</p>

      <ul class="flex flex-wrap gap-2 mt-1">
        <li
          v-for="skill in group.skills"
          :key="skill.name"
          class="flex gap-2 items-center px-2.5 py-1.5 rounded-md border"
          :class="skill.name === 'Nuxt' || skill.name === 'Go' ? 'bg-red-500/15 border-red-500/50 text-red-400 font-semibold' : 'border-white/10 text-white/80'"
        >
          <span aria-hidden="true" class="size-4 shrink-0 inline-block bg-current" :style="iconMask(skill.icon)" />
          <span class="font-mono text-xs">{{ skill.name }}</span>
        </li>
      </ul>
    </CardContent>
  </Card>
</template>
