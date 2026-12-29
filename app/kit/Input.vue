<script setup lang="ts">
import { Primitive } from "reka-ui";
defineProps<{ label: string }>();
const value = defineModel<string>({ required: true });
</script>
<template>
  <Primitive
    as="input"
    class="lc-input"
    :aria-label="label"
    :value="value"
    @input="value = ($event.target as HTMLInputElement).value"
  />
</template>
