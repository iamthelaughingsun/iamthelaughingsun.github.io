<script setup lang="ts">
import { Card, CardContent } from '@/components/ui/card'
import { services } from '@/data/services'
</script>

<template>
  <section id="services" class="relative flex flex-col px-6 lg:px-24 py-12 lg:py-16 scroll-mt-24">
    <div class="relative z-10 flex flex-col gap-10 lg:gap-14">
      <!-- Section heading -->
      <div class="flex flex-col gap-6 lg:gap-10">
        <h2 class="text-white font-raleway font-bold text-[42px] lg:text-6xl leading-tight text-balance">
          Что я <span class="text-red-500 italic tracking-tight">делаю</span>.
        </h2>
        <p class="text-[13px] lg:text-[14px] font-ui text-white/80 max-w-3xl text-pretty">
          Могу взять отдельную задачу или собрать команду CRSSR под проект.
        </p>
      </div>

      <div class="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        <Card
          v-for="service in services"
          :key="service.title"
          class="relative overflow-hidden rounded-md border border-white/10 bg-stone-950/60 transition-colors hover:border-red-500/40"
        >
          <GlowBlob />
          <CardContent class="relative z-10 p-5 flex flex-col gap-3">
            <span aria-hidden="true" class="size-5 inline-block bg-red-500" :style="iconMask(service.icon)" />

            <h3 class="font-raleway font-bold text-white text-lg lg:text-xl leading-tight">
              <span class="italic tracking-tight text-red-500">{{ service.title }}</span>{{ ' ' }}<span>{{ service.titleItalic }}</span>
            </h3>

            <p class="font-ui text-white/70 text-[13px] leading-relaxed text-pretty">{{ service.desc }}</p>
          </CardContent>
        </Card>
      </div>
    </div>
  </section>
</template>
