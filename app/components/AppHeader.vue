<script setup lang="ts">
import { useEventListener, useScrollLock } from '@vueuse/core'
import { navItems } from '@/data/nav'

const mobileMenuOpen = ref(false)
const menuPanel = ref<HTMLElement | null>(null)
const toggleButton = ref<HTMLButtonElement | null>(null)

const bodyLocked = useScrollLock(() => (import.meta.client ? document.body : null))

const navLinkClass
  = 'inline-flex items-center gap-2 whitespace-nowrap h-8 px-3 xl:px-4 rounded-full text-white/70 text-[13px] font-ui '
    + 'touch-manipulation transition-colors hover:text-white hover:bg-white/[0.06] '
    + 'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring '
    + 'focus-visible:ring-offset-2 focus-visible:ring-offset-base'

useEventListener(() => window, 'keydown', (e: KeyboardEvent) => {
  if (e.key === 'Escape') closeMenu()
})

watch(mobileMenuOpen, async (open) => {
  bodyLocked.value = open
  if (!open) return
  await nextTick()
  menuPanel.value?.querySelector<HTMLElement>('a[href]')?.focus()
})

function closeMenu() {
  if (!mobileMenuOpen.value) return
  mobileMenuOpen.value = false
  nextTick(() => toggleButton.value?.focus())
}

// Keeps Tab inside the open menu plus its toggle, instead of walking the page behind it.
function trapTab(e: KeyboardEvent) {
  const links = Array.from(menuPanel.value?.querySelectorAll<HTMLElement>('a[href]') ?? [])
  const focusables = toggleButton.value ? [...links, toggleButton.value] : links
  if (!focusables.length) return
  const first = focusables[0]!
  const last = focusables[focusables.length - 1]!
  if (e.shiftKey && document.activeElement === first) {
    e.preventDefault()
    last.focus()
  }
  else if (!e.shiftKey && document.activeElement === last) {
    e.preventDefault()
    first.focus()
  }
}
</script>

<template>
  <header class="fixed inset-x-0 top-0 z-sticky">
    <!-- Same horizontal padding as the sections, so the pills line up with the content -->
    <div class="flex items-center h-20 gap-3 px-6 lg:px-24">
      <!-- Mobile: menu toggle -->
      <button
        ref="toggleButton"
        type="button"
        :aria-expanded="mobileMenuOpen"
        aria-controls="mobile-menu"
        :aria-label="mobileMenuOpen ? 'Закрыть меню' : 'Открыть меню'"
        class="lg:hidden flex gap-2 items-center h-10 px-3 rounded-full border border-white/10 bg-stone-950/90 backdrop-blur-sm text-stone-300 hover:text-white text-xs font-ui touch-manipulation transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-base"
        @click="mobileMenuOpen ? closeMenu() : (mobileMenuOpen = true)"
      >
        <span
          aria-hidden="true"
          class="size-4 inline-block bg-current opacity-70"
          :style="iconMask(mobileMenuOpen ? '/icons/close.svg' : '/icons/menu.svg')"
        />
        {{ mobileMenuOpen ? 'Закрыть' : 'Меню' }}
      </button>

      <!-- Logo pill -->
      <NuxtLink
        to="/"
        class="flex gap-2 lg:gap-3 items-center h-10 px-4 shrink-0 rounded-full border border-white/10 bg-stone-950/90 backdrop-blur-sm absolute left-1/2 -translate-x-1/2 lg:static lg:left-auto lg:translate-x-0"
      >
        <img :src="withBase('/favicon.svg')" width="20" height="20" class="size-5" alt="">
        <span class="sr-only sm:not-sr-only text-white font-raleway text-sm font-medium whitespace-nowrap">iamthelaughingsun<span class="opacity-50">.github.io</span></span>
      </NuxtLink>

      <!-- Nav desktop pill -->
      <nav class="hidden lg:flex items-center gap-0.5 p-1 rounded-full border border-white/10 bg-stone-950/90 backdrop-blur-sm shrink-0">
        <a
          v-for="item in navItems"
          :key="item.id"
          :href="`#${item.id}`"
          :class="navLinkClass"
        >
          <span aria-hidden="true" class="size-4 shrink-0 inline-block bg-current opacity-70" :style="iconMask(item.icon)" />
          {{ item.label }}
        </a>
      </nav>

      <!-- Right controls -->
      <div class="flex items-center gap-3 ml-auto">
        <HeaderClock class="hidden xl:flex" />
        <div class="flex gap-2 items-center h-10 px-4 rounded-full border border-white/10 bg-stone-950/90 backdrop-blur-sm text-stone-300 text-[11px] font-ui whitespace-nowrap">
          <span aria-hidden="true" class="size-4 inline-block bg-stone-300 opacity-50" :style="iconMask('/icons/globe.svg')" />
          <span>RU</span>
        </div>
      </div>
    </div>

    <!-- Mobile menu -->
    <Transition name="fade">
      <div
        v-if="mobileMenuOpen"
        id="mobile-menu"
        ref="menuPanel"
        role="dialog"
        aria-modal="true"
        aria-label="Навигация"
        class="lg:hidden fixed inset-x-0 top-20 bottom-0 z-modal flex flex-col items-center justify-center gap-3 bg-base overscroll-contain px-6"
        @keydown.tab="trapTab"
      >
        <a
          v-for="item in navItems"
          :key="item.id"
          :href="`#${item.id}`"
          class="inline-flex items-center gap-3 w-full max-w-xs h-12 px-6 rounded-full border border-white/10 bg-white/[0.02] text-white/70 hover:text-white hover:bg-white/[0.06] text-sm font-ui touch-manipulation transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-base"
          @click="closeMenu"
        >
          <span aria-hidden="true" class="size-4 shrink-0 inline-block bg-current opacity-70" :style="iconMask(item.icon)" />
          {{ item.label }}
        </a>
      </div>
    </Transition>
  </header>
</template>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
