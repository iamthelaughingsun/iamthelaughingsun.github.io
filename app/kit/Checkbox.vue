<script setup lang="ts">
import { CheckboxRoot, CheckboxIndicator } from "reka-ui";
defineProps<{ label: string }>();
const value = defineModel<boolean>({ required: true });
</script>
<template>
  <CheckboxRoot v-model="value" :aria-label="label" class="lc-check"
    ><CheckboxIndicator>✓</CheckboxIndicator></CheckboxRoot
  >
</template>
