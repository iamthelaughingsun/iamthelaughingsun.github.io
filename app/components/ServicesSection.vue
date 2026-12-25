<script setup lang="ts">
import { services } from '@/data/services'
</script>

<template>
  <section id="services" class="split">
    <h2>Что я делаю</h2>
    <dl class="grid gap-x-10 gap-y-7 sm:grid-cols-2">
      <div v-for="service in services" :key="service.title">
        <dt class="text-lg font-semibold">{{ service.title }}</dt>
        <dd class="mt-2 leading-relaxed text-white/70">{{ service.desc }}</dd>
      </div>
    </dl>
  </section>
</template>
