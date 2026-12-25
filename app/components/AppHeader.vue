<script setup lang="ts">
import { useEventListener, useScrollLock } from '@vueuse/core'
import { navItems } from '@/data/nav'

const mobileMenuOpen = ref(false)
const menuPanel = ref<HTMLElement | null>(null)
const toggleButton = ref<HTMLButtonElement | null>(null)

const bodyLocked = useScrollLock(() => (import.meta.client ? document.body : null))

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
  <header class="fixed inset-x-0 top-0 z-sticky bg-base">
    <div class="wrap flex items-center justify-between h-20 gap-4">
      <a href="#main" class="flex items-center gap-2 text-sm font-medium" @click="closeMenu">
        <img :src="withBase('/favicon.svg')" width="26" height="26" alt="">
        <span>iamthelaughingsun</span>
      </a>
      <nav class="hidden lg:flex gap-7 text-sm text-white/75" aria-label="Разделы">
        <a v-for="item in navItems" :key="item.id" :href="`#${item.id}`" class="py-3 hover:text-white">
          {{ item.label }}
        </a>
      </nav>
      <HeaderClock class="hidden sm:flex ml-auto lg:ml-0" />
      <button
        ref="toggleButton"
        type="button"
        :aria-expanded="mobileMenuOpen"
        aria-controls="mobile-menu"
        :aria-label="mobileMenuOpen ? 'Закрыть меню' : 'Открыть меню'"
        class="lg:hidden flex gap-2 items-center h-11 text-sm"
        @click="mobileMenuOpen ? closeMenu() : (mobileMenuOpen = true)"
      >
        <span aria-hidden="true" class="size-4 bg-current" :style="iconMask(mobileMenuOpen ? '/icons/close.svg' : '/icons/menu.svg')" />
        {{ mobileMenuOpen ? 'Закрыть' : 'Меню' }}
      </button>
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
          class="flex items-center gap-3 w-full max-w-xs h-14 border-b border-white/15 text-lg"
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
