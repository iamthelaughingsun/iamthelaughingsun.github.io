<script setup lang="ts">
import { useDateTime } from '@/composables/useDateTime'

const { date, time } = useDateTime()
</script>

<template>
  <div class="flex items-center gap-3 h-10 px-4 rounded-full border border-red-500/10 bg-black backdrop-blur-sm text-red-500 text-[11px] font-ui whitespace-nowrap shrink-0">
    <div class="flex gap-2 items-center">
      <span aria-hidden="true" class="size-4 inline-block bg-red-500 opacity-50" :style="iconMask('/icons/calendar.svg')" />
      <span>{{ date }}</span>
    </div>
    <div aria-hidden="true" class="h-4 bg-red-500/10 w-px rounded-full" />
    <div class="flex gap-2 items-center">
      <span aria-hidden="true" class="rounded-full size-1.5 bg-red-500 shrink-0" />
      <span aria-hidden="true" class="size-4 inline-block bg-red-500 opacity-50" :style="iconMask('/icons/clock.svg')" />
      <span class="tabular-nums">{{ time }} <span class="opacity-50">UTC+3</span></span>
    </div>
  </div>
</template>
