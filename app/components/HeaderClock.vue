<script setup lang="ts">
const { time } = useDateTime()
</script>

<template>
  <span class="caption">Москва / {{ time }}</span>
</template>
