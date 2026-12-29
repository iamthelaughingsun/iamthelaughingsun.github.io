<script setup lang="ts">
defineProps<{ count?: number }>();
function wave(i: number) {
  return `M-30 ${40 + i * 6} C160 ${-100 + i * 13} 235 ${560 - i * 11} 520 ${230 + i * 5} S850 300 940 270`;
}
</script>
<template>
  <svg
    v-for="side in ['left', 'right']"
    :key="side"
    :class="['wave', side]"
    viewBox="0 0 940 460"
    preserveAspectRatio="none"
    aria-hidden="true"
  >
    <path v-for="i in count ?? 38" :key="i" :d="wave(i)" />
  </svg>
</template>
