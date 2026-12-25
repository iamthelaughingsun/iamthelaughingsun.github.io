<script setup lang="ts">
import { Button } from '@/components/ui/button'
import { useWeather } from '@/composables/useWeather'

const { data: weather, status: weatherStatus } = useWeather()

const weatherPending = computed(() => weatherStatus.value === 'idle' || weatherStatus.value === 'pending')

// UV reads as a word, so the number does not have to carry meaning through colour.
const uvLabel = computed(() => {
  const uv = weather.value?.uvIndex
  if (uv == null) return null
  if (uv < 3) return 'низкий'
  if (uv < 6) return 'умеренный'
  if (uv < 8) return 'высокий'
  if (uv < 11) return 'очень высокий'
  return 'экстремальный'
})

const socials = [
  { label: '@lzvrpr', href: 'https://t.me/lzvrpr', icon: '/icons/telegram.svg', wide: false },
  { label: 'CRSSR', href: 'https://github.com/crssr', icon: '/icons/github.svg', wide: false },
  { label: 'Discord: iamthelaughingsun', href: 'https://discord.com/users/662613337288212496', icon: '/icons/discord.svg', wide: true },
  { label: 'GitHub', href: 'https://github.com/iamthelaughingsun', icon: '/icons/github.svg', wide: true },
  { label: 'lzvrpr@gmail.com', href: 'mailto:lzvrpr@gmail.com', icon: '/icons/mail.svg', wide: true },
]
</script>

<template>
  <section id="about" class="relative flex flex-col px-6 lg:px-24 py-12 lg:py-16 scroll-mt-24">
    <div class="relative z-10 grid lg:grid-cols-[2fr_1fr] gap-10 lg:gap-8 items-stretch">
      <!-- Section heading -->
      <div class="flex flex-col gap-6 lg:gap-10 min-w-0">
        <div class="flex flex-col gap-3">
          <h2 class="text-white font-raleway font-bold text-[42px] lg:text-6xl leading-tight text-balance">
            Немного обо <span class="text-red-500 italic tracking-tight">мне</span>.
          </h2>
        </div>

        <p class="text-[13px] lg:text-[14px] font-ui text-white/80 max-w-3xl leading-relaxed text-pretty">
          Мне 20, я Аки. В сети — LZVRPR или iamthelaughingsun. Начинал с Python в Яндекс Лицее, потом писал бэкенд.
          С ноября 2025 года мы с командой CRSSR делаем свои продукты, берём заказы и участвуем в хакатонах.
          Пишу скиллы для AI-агентов и автоматизирую разработку. Если не могу объяснить, что делает сгенерированный код, в прод ему рано.
          Ник iamthelaughingsun появился из эскиза татуировки: солнце с широкой улыбкой и глазами черепа.
          Вне работы читаю мангу, слушаю брейккор, играю в MLBB и Доту.
        </p>

        <blockquote class="font-raleway text-white italic text-xl border-l-2 border-red-500 pl-4">«Запрограммировать можно что угодно. Придумать — не всегда».</blockquote>

        <!-- Social links -->
        <div class="grid grid-cols-2 lg:flex lg:flex-wrap gap-2 lg:gap-3 items-center">
          <Button
            v-for="social in socials"
            :key="social.href"
            as="a"
            :href="social.href"
            :target="social.href.startsWith('mailto:') ? undefined : '_blank'"
            :rel="social.href.startsWith('mailto:') ? undefined : 'noopener noreferrer'"
            variant="outline"
            class="flex gap-2 items-center justify-center rounded-md border-white/20 bg-transparent hover:bg-white/5 hover:border-white text-white text-xs font-ui h-9 px-5 touch-manipulation transition-colors duration-200"
            :class="social.wide ? 'col-span-2 lg:col-span-1' : ''"
          >
            <span aria-hidden="true" class="size-3.5 inline-block bg-current" :style="iconMask(social.icon)" />
            {{ social.label }}
          </Button>
        </div>
      </div>

      <!-- Weather widget -->
      <div class="relative flex flex-col justify-between gap-4 bg-stone-950/60 px-7 pb-5 pt-6 border border-white/10 rounded-md overflow-hidden">
        <GlowBlob />
        <div class="relative z-10 flex justify-between items-center gap-3">
          <div class="flex gap-3 items-center">
            <span aria-hidden="true" class="size-4 inline-block bg-stone-400 opacity-80" :style="iconMask('/icons/sun.svg')" />
            <span class="font-ui text-stone-400 text-[12px]">Погода</span>
          </div>
          <div class="flex gap-2 items-center min-w-0">
            <span aria-hidden="true" class="size-4 shrink-0 inline-block bg-white/60" :style="iconMask('/icons/location.svg')" />
            <span class="font-ui text-white text-[12px] truncate">Москва, Россия</span>
          </div>
        </div>

        <div class="relative z-10 flex gap-5 items-center">
          <div class="relative flex justify-center items-center size-[4.5rem] rounded-md bg-neutral-900/50 shrink-0 overflow-hidden">
            <img
              v-if="weather"
              :src="withBase(`/icons/weather/${weather.weatherType}.svg`)"
              :alt="weather.condition"
              width="56"
              height="56"
              loading="lazy"
              decoding="async"
              class="size-14"
            >
            <span
              v-else-if="weatherPending"
              aria-hidden="true"
              class="size-5 inline-block bg-neutral-700 animate-spin"
              :style="iconMask('/icons/spinner.svg')"
            />
            <span v-else aria-hidden="true" class="size-6 inline-block bg-neutral-700" :style="iconMask('/icons/sun.svg')" />
          </div>
          <div class="flex flex-col gap-1.5 flex-1 min-w-0">
            <p class="font-raleway text-white text-[18px] font-semibold">
              {{ weather?.condition ?? (weatherPending ? 'Загрузка…' : 'Нет данных') }}
            </p>
            <span v-if="weather" class="font-ui text-white/70 text-[12px] tabular-nums">
              {{ weather.temp }} °C <span aria-hidden="true" class="text-[11px] opacity-40">•</span> {{ weather.tempF }} °F
            </span>
            <span v-else class="font-ui text-white/55 text-[12px]">
              {{ weatherPending ? 'Загрузка…' : 'Погода сейчас недоступна' }}
            </span>
          </div>
        </div>

        <div class="relative z-10 flex gap-6 items-center flex-wrap">
          <div class="flex gap-3 items-center">
            <span class="font-ui text-white/55 text-[12px]">УФ индекс:</span>
            <span class="font-ui text-[12px] text-white/70 tabular-nums">
              {{ weather ? `${weather.uvIndex} (${uvLabel})` : 'нет данных' }}
            </span>
          </div>
          <div class="flex gap-3 items-center">
            <span class="font-ui text-white/55 text-[12px]">Влажность:</span>
            <span class="font-ui text-white/70 text-[12px] tabular-nums">{{ weather ? `${weather.humidity}%` : 'нет данных' }}</span>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
