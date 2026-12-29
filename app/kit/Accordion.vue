<script setup lang="ts">
import {
  AccordionRoot,
  AccordionItem,
  AccordionTrigger,
  AccordionHeader,
  AccordionContent,
} from "reka-ui";
defineProps<{ items: { title: string; text: string }[] }>();
</script>
<template>
  <AccordionRoot type="single" collapsible class="lc-accordion"
    ><AccordionItem
      v-for="entry in items"
      :key="entry.title"
      :value="entry.title"
      ><AccordionHeader
        ><AccordionTrigger>{{ entry.title }}</AccordionTrigger></AccordionHeader
      ><AccordionContent>{{ entry.text }}</AccordionContent></AccordionItem
    ></AccordionRoot
  >
</template>
