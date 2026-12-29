<script setup lang="ts">
import { SwitchRoot, SwitchThumb } from "reka-ui";
defineProps<{ label: string }>();
const value = defineModel<boolean>({ required: true });
</script>
<template>
  <SwitchRoot v-model="value" :aria-label="label" class="lc-switch"
    ><SwitchThumb
  /></SwitchRoot>
</template>
