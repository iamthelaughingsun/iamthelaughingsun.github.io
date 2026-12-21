<script setup lang="ts">
import { Card, CardContent } from '@/components/ui/card'
import type { SkillGroup } from '@/data/skills'

defineProps<{ group: SkillGroup }>()
</script>

<template>
  <Card class="relative overflow-hidden rounded-md border border-white/10 bg-stone-950/60">
    <GlowBlob />
    <CardContent class="relative z-10 p-7 flex flex-col gap-5">
      <span aria-hidden="true" class="size-5 inline-block bg-red-500" :style="iconMask(group.icon)" />

      <h3 class="font-raleway font-bold text-white text-3xl lg:text-4xl leading-tight">
        <span class="italic tracking-tight" :class="group.colorClass">{{ group.label }}</span>
        <br>
        <span>{{ group.labelItalic }}</span>
      </h3>

      <p class="font-ui text-white/60 text-xs leading-relaxed text-pretty">{{ group.desc }}</p>

      <ul class="flex flex-wrap gap-2.5 mt-1">
        <li
          v-for="skill in group.skills"
          :key="skill.name"
          class="flex gap-2 items-center pl-3 pr-4 py-2 rounded-md border border-red-500/15 bg-red-500/[0.04]"
        >
          <span aria-hidden="true" class="size-4 shrink-0 inline-block bg-red-500" :style="iconMask(skill.icon)" />
          <span class="font-mono text-[12px] text-red-500">{{ skill.name }}</span>
        </li>
      </ul>
    </CardContent>
  </Card>
</template>
