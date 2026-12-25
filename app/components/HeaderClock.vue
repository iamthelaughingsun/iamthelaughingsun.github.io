<script setup lang="ts">
const { time } = useDateTime()
</script>

<template>
  <div class="items-center gap-2 text-xs tabular-nums text-white/70">
    <span>Москва</span>
    <span>{{ time }}</span>
  </div>
</template>
