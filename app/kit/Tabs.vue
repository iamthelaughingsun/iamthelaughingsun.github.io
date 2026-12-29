<script setup lang="ts">
import { TabsRoot, TabsList, TabsTrigger, TabsContent } from "reka-ui";
defineProps<{ label: string; items: string[] }>();
const value = defineModel<string>({ required: true });
</script>
<template>
  <TabsRoot v-model="value"
    ><TabsList class="lc-tabs" :aria-label="label"
      ><TabsTrigger v-for="item in items" :key="item" :value="item">{{
        item
      }}</TabsTrigger></TabsList
    ><TabsContent v-for="item in items" :key="item" :value="item"
      ><slot :item="item" /></TabsContent
  ></TabsRoot>
</template>
