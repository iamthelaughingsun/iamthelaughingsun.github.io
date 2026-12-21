<script setup lang="ts">
import { Card, CardContent } from '@/components/ui/card'
import { skillGroups, alsoSkills } from '@/data/skills'
</script>

<template>
  <section id="skills" class="relative flex flex-col px-6 lg:px-24 py-12 lg:py-16 scroll-mt-24">
    <div class="relative z-10 flex flex-col gap-10 lg:gap-14">
      <!-- Section heading -->
      <div class="flex flex-col gap-6 lg:gap-10">
        <div class="flex flex-col gap-3">
          <h2 class="text-white font-raleway font-bold text-[42px] lg:text-6xl leading-tight text-balance">
            Мои <span class="text-red-500 italic tracking-tight">навыки</span>.
          </h2>
        </div>
        <p class="text-[13px] lg:text-[14px] font-ui text-white/80 max-w-3xl text-pretty">
          Работаю с современным стеком на вебе и мобайле. Фронтенд на Vue/Nuxt и React/Next.js,
          бэкенд на Python и Go, мобайл — Flutter и нативные Swift/Kotlin.
          Сам довожу продукты до прода — Docker, CI/CD, мониторинг — и встраиваю LLM в интерфейсы и бэкенд.
        </p>
      </div>

      <div class="flex flex-col gap-6">
        <!-- Frontend + Backend side by side -->
        <div class="grid lg:grid-cols-2 gap-6">
          <SkillGroupCard
            v-for="group in skillGroups.slice(0, 2)"
            :key="group.id"
            :group="group"
          />
        </div>

        <!-- Mobile card: wide -->
        <Card
          v-if="skillGroups[2]"
          class="relative overflow-hidden rounded-md border border-white/10 bg-stone-950/60"
        >
          <GlowBlob />
          <CardContent class="relative z-10 p-7 flex flex-col lg:flex-row gap-6 lg:gap-16">
            <div class="flex flex-col gap-3 lg:min-w-64">
              <span aria-hidden="true" class="size-5 inline-block bg-red-500" :style="iconMask(skillGroups[2].icon)" />
              <h3 class="font-raleway font-bold text-white text-3xl lg:text-4xl leading-tight">
                <span class="italic tracking-tight" :class="skillGroups[2].colorClass">{{ skillGroups[2].label }}</span>
                <br>
                <span>{{ skillGroups[2].labelItalic }}</span>
              </h3>
              <p class="font-ui text-white/60 text-xs leading-relaxed max-w-xs text-pretty">{{ skillGroups[2].desc }}</p>
            </div>

            <ul class="flex flex-wrap gap-2.5 content-start">
              <li
                v-for="skill in skillGroups[2].skills"
                :key="skill.name"
                class="flex gap-2 items-center pl-3 pr-4 py-2 rounded-md border border-red-500/15 bg-red-500/[0.04]"
              >
                <span aria-hidden="true" class="size-4 shrink-0 inline-block bg-red-500" :style="iconMask(skill.icon)" />
                <span class="font-mono text-[12px] text-red-500">{{ skill.name }}</span>
              </li>
            </ul>
          </CardContent>
        </Card>

        <!-- DevOps + AI side by side -->
        <div class="grid lg:grid-cols-2 gap-6">
          <SkillGroupCard
            v-for="group in skillGroups.slice(3, 5)"
            :key="group.id"
            :group="group"
          />
        </div>

        <!-- Secondary stack -->
        <div class="flex flex-wrap items-center gap-x-3 gap-y-2 pt-1">
          <span class="font-ui text-[11px] text-white/55">Также в арсенале:</span>
          <span
            v-for="s in alsoSkills"
            :key="s.name"
            class="flex gap-1.5 items-center px-2.5 py-1 rounded-md border border-white/10 font-mono text-[11px] text-white/55"
          >
            <span aria-hidden="true" class="size-3.5 shrink-0 inline-block bg-white/55" :style="iconMask(s.icon)" />
            {{ s.name }}
          </span>
        </div>
      </div>
    </div>
  </section>
</template>
