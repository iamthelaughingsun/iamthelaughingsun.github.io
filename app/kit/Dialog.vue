<script setup lang="ts">
import {
  DialogRoot,
  DialogTrigger,
  DialogPortal,
  DialogOverlay,
  DialogContent,
  DialogTitle,
  DialogDescription,
  DialogClose,
} from "reka-ui";
defineProps<{ title: string; description: string }>();
</script>
<template>
  <DialogRoot
    ><DialogTrigger as-child><slot name="trigger" /></DialogTrigger
    ><DialogPortal
      ><DialogOverlay class="lc-overlay" /><DialogContent
        class="lc-card lc-dialog"
        ><DialogTitle>{{ title }}</DialogTitle
        ><DialogDescription>{{ description }}</DialogDescription
        ><slot /><DialogClose class="lc-button" data-kind="outline"
          >Закрыть</DialogClose
        ></DialogContent
      ></DialogPortal
    ></DialogRoot
  >
</template>
