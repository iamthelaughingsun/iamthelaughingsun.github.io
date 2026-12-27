<script setup lang="ts">
const { time } = useDateTime()
</script>

<template>
  <span class="clock">Москва, {{ time }}</span>
</template>
