<script setup lang="ts">
import { Primitive } from "reka-ui";
defineProps<{
  variant?: "solid" | "soft" | "outline" | "ghost";
  href?: string;
}>();
</script>
<template>
  <Primitive
    :as="href ? 'a' : 'button'"
    :type="href ? undefined : 'button'"
    :href="href"
    class="lc-button"
    :data-kind="variant || 'solid'"
    ><slot
  /></Primitive>
</template>
