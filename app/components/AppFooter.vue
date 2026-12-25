<script setup lang="ts">
const year = new Date().getFullYear()
</script>

<template>
  <footer class="flex flex-col items-center gap-3 py-8 px-6 border-t border-white/5">
    <div class="flex items-center gap-2">
      <img :src="withBase('/favicon.svg')" width="16" height="16" class="size-4 opacity-60" alt="">
      <span class="font-raleway text-white/60 text-sm font-medium">iamthelaughingsun<span class="opacity-50">.github.io</span></span>
    </div>
    <p class="font-ui text-white/55 text-[11px] text-center max-w-lg">
      Copyright © {{ year }} iamthelaughingsun. Все права защищены.
    </p>
  </footer>
</template>
