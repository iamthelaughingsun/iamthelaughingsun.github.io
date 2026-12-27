<script setup lang="ts">
import { useEventListener, useScrollLock } from '@vueuse/core'
import { navItems } from '@/data/nav'

const mobileMenuOpen = ref(false)
const menuPanel = ref<HTMLElement | null>(null)
const toggleButton = ref<HTMLButtonElement | null>(null)

const bodyLocked = useScrollLock(() => (import.meta.client ? document.body : null))
useEventListener(() => window, 'resize', () => {
  if (window.innerWidth > 900) closeMenu()
})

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
  <header class="mast glass">
    <a class="brand" href="#top" aria-label="Аки, наверх" @click="closeMenu">
      <img :src="withBase('/favicon.svg')" width="30" height="30" alt="">
    </a>
    <nav aria-label="Разделы" class="desktop">
      <a v-for="item in navItems" :key="item.id" :href="`#${item.id}`">{{ item.label }}</a>
    </nav>
    <a class="write" href="#contacts" @click="closeMenu">Контакты</a>
    <button ref="toggleButton" class="switch" type="button" aria-controls="mobile-menu"
      :aria-expanded="mobileMenuOpen" :aria-label="mobileMenuOpen ? 'Закрыть меню' : 'Открыть меню'"
      @click="mobileMenuOpen ? closeMenu() : mobileMenuOpen = true">
      <span aria-hidden="true" :style="iconMask(mobileMenuOpen ? '/icons/close.svg' : '/icons/menu.svg')" />
    </button>
    <nav v-if="mobileMenuOpen" id="mobile-menu" class="glass" ref="menuPanel" aria-label="Содержание" @keydown.tab="trapTab">
      <a v-for="item in navItems" :key="item.id" :href="`#${item.id}`" @click="closeMenu">{{ item.label }}</a>
      <a href="#contacts" @click="closeMenu">Контакты</a>
    </nav>
  </header>
</template>
