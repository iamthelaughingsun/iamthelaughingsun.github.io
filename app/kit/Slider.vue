<script setup lang="ts">
import { SliderRoot, SliderTrack, SliderRange, SliderThumb } from "reka-ui";
defineProps<{ label: string; min?: number; max?: number }>();
const value = defineModel<number[]>({ required: true });
</script>
<template>
  <SliderRoot class="lc-slider" v-model="value" :min="min" :max="max"
    ><SliderTrack><SliderRange /></SliderTrack><SliderThumb :aria-label="label"
  /></SliderRoot>
</template>
