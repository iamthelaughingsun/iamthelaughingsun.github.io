<script setup lang="ts">
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent } from '@/components/ui/card'
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs'
import { projects, categories } from '@/data/projects'

const route = useRoute()
const router = useRouter()

// Filter lives in the URL so refresh, share and back-button all keep the tab.
const activeCategory = computed({
  get: () => {
    const cat = route.query.cat
    return typeof cat === 'string' && categories.some(c => c.id === cat) ? cat : 'all'
  },
  set: (value: string) => {
    router.replace({ query: { ...route.query, cat: value === 'all' ? undefined : value } })
  },
})

const filtered = computed(() =>
  activeCategory.value === 'all'
    ? projects
    : projects.filter(p => p.category === activeCategory.value)
)

function typeIcon(type: string) {
  return type === 'Фронтенд' ? '/icons/frontend.svg' : '/icons/backend.svg'
}
</script>

<template>
  <section id="projects" class="relative flex flex-col px-6 lg:px-24 pt-12 lg:pt-16 pb-12 lg:pb-16 scroll-mt-24">
    <!-- Dot background -->
    <div
      aria-hidden="true"
      class="absolute inset-0 z-0 mask-y-from-80"
      style="background-image: radial-gradient(rgb(var(--ink-red) / .16) 1.5px, transparent 1.5px); background-size: 16px 16px;"
    />

    <div class="relative z-10 flex flex-col gap-10 lg:gap-14">
      <!-- Section heading -->
      <div class="flex flex-col gap-6 lg:gap-10">
        <div class="flex flex-col gap-3">
          <h2 class="text-red-500 font-raleway font-bold text-[42px] lg:text-6xl leading-tight text-balance">
            Мои <span class="text-red-500 italic tracking-tight">проекты</span>.
          </h2>
        </div>
        <p class="text-[13px] lg:text-[14px] font-ui text-red-500 max-w-3xl text-pretty">
          Здесь будут мои работы: веб-приложения, мобайл и другие проекты.
          Пишу на Vue, React, Python, Go и Flutter. Проекты скоро появятся — следи за обновлениями.
        </p>
      </div>

      <!-- Category tabs -->
      <Tabs v-model="activeCategory">
        <TabsList class="flex flex-col lg:flex-row gap-2 lg:gap-3 h-auto bg-transparent p-0 items-start lg:items-center">
          <TabsTrigger
            v-for="cat in categories"
            :key="cat.id"
            :value="cat.id"
            class="group px-3.5 py-2 border rounded-md text-[12px] font-ui touch-manipulation transition-colors duration-200 data-[state=active]:border-red-500/60 data-[state=active]:bg-red-500/[0.06] data-[state=active]:text-red-500 data-[state=inactive]:border-red-500/15 data-[state=inactive]:text-red-500 data-[state=inactive]:hover:border-red-500/30 data-[state=inactive]:hover:text-red-500 bg-transparent"
          >
            <span
              aria-hidden="true"
              class="size-4 inline-block bg-red-500/55 group-data-[state=active]:bg-red-500 group-hover:bg-red-500/80 transition-colors"
              :style="iconMask(cat.icon)"
            />
            {{ cat.label }}
          </TabsTrigger>
        </TabsList>

        <TabsContent
          v-for="cat in categories"
          :key="cat.id"
          :value="cat.id"
          class="mt-10"
        >
          <div v-if="filtered.length" class="grid lg:grid-cols-2 gap-6">
            <Card
              v-for="project in filtered"
              :key="project.id"
              class="group relative overflow-hidden rounded-md border-2 border-red-500/10 bg-black hover:border-red-500/20 transition-colors duration-300"
            >
              <!-- Background image -->
              <img
                v-if="project.bg"
                :src="project.bg"
                alt=""
                loading="lazy"
                decoding="async"
                class="absolute inset-0 w-full h-full object-cover object-top opacity-10 mask-b-from-20 pointer-events-none"
              >

              <CardContent class="relative z-10 flex flex-col p-7 gap-0">
                <!-- Top row -->
                <div class="flex items-start justify-between gap-4">
                  <div class="flex flex-col gap-2 min-w-0">
                    <!-- Logo + name + year -->
                    <div class="flex gap-3 items-center min-w-0">
                      <div class="relative shrink-0">
                        <img
                          v-if="project.logo"
                          :src="project.logo"
                          :alt="project.name"
                          width="24"
                          height="24"
                          loading="lazy"
                          decoding="async"
                          class="h-6 w-auto rounded-full"
                        >
                        <div v-else class="size-6 rounded-full flex items-center justify-center" :style="{ backgroundColor: `color-mix(in srgb, ${project.color} 20%, transparent)` }">
                          <span aria-hidden="true" class="size-3.5 inline-block" :style="{ backgroundColor: project.color, ...iconMask('/icons/code.svg') }" />
                        </div>
                        <GlowBlob />
                      </div>
                      <span class="font-raleway font-semibold text-red-500 text-xl truncate">{{ project.name }}</span>
                      <Badge
                        class="rounded-md px-2.5 py-0.5 text-[11px] font-ui font-bold border-0 shrink-0"
                        :style="{
                          backgroundColor: `color-mix(in srgb, ${project.color} 8%, transparent)`,
                          color: project.color,
                        }"
                      >
                        {{ project.years }}
                      </Badge>
                    </div>
                    <!-- Domain -->
                    <p class="font-ui font-bold text-red-500 text-sm">
                      <template v-if="project.domain.includes('.')">
                        {{ project.domain.split('.')[0] }}<span class="text-red-500 text-xs font-medium">.{{ project.domain.split('.').slice(1).join('.') }}</span>
                      </template>
                      <span v-else class="text-red-500 text-xs font-medium italic">{{ project.domain }}</span>
                    </p>
                  </div>

                  <!-- View link (desktop) -->
                  <Button
                    v-if="project.url !== '#'"
                    as="a"
                    :href="project.url"
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="outline"
                    class="hidden lg:flex gap-2 items-center shrink-0 rounded-md border-red-500/20 bg-transparent hover:bg-red-500/5 hover:border-red-500 text-red-500 text-xs font-ui h-9 px-4 touch-manipulation transition-colors duration-200"
                  >
                    <span aria-hidden="true" class="size-3.5 inline-block bg-current" :style="iconMask('/icons/arrow-right.svg')" />
                    Посмотреть
                  </Button>
                  <span
                    v-else
                    class="hidden lg:flex items-center shrink-0 rounded-md border border-red-500/10 text-red-500 text-xs font-ui h-9 px-4"
                  >
                    Скоро
                  </span>
                </div>

                <!-- Type tags -->
                <div class="flex gap-3 items-center mt-7">
                  <div
                    v-for="(type, i) in project.type"
                    :key="type"
                    class="flex items-center gap-2"
                  >
                    <span v-if="i > 0" aria-hidden="true" class="text-red-500 text-xs">•</span>
                    <div class="flex gap-2 items-center">
                      <div
                        class="flex p-1.5 rounded-md"
                        :style="{ backgroundColor: `color-mix(in srgb, ${project.color} 12%, transparent)` }"
                      >
                        <span
                          aria-hidden="true"
                          class="size-[1.125rem] inline-block"
                          :style="{ backgroundColor: project.color, ...iconMask(typeIcon(type)) }"
                        />
                      </div>
                      <span class="font-ui text-red-500 text-[12px] font-semibold">{{ type }}</span>
                    </div>
                  </div>
                </div>

                <!-- Description -->
                <p class="font-ui text-red-500 text-[11px] mt-3 max-w-xl text-pretty">{{ project.desc }}</p>

                <!-- Tech stack -->
                <div class="flex flex-wrap gap-4 items-center mt-3">
                  <span
                    v-for="(tech, i) in project.tech"
                    :key="tech"
                    class="flex gap-2 items-center"
                  >
                    <span class="font-ui text-red-500 text-[12px]">{{ tech }}</span>
                    <span
                      v-if="i < project.tech.length - 1"
                      aria-hidden="true"
                      class="hidden lg:inline text-red-500 text-[10px]"
                    >•</span>
                  </span>
                </div>

                <!-- View link (mobile) -->
                <Button
                  v-if="project.url !== '#'"
                  as="a"
                  :href="project.url"
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="outline"
                  class="lg:hidden flex gap-2 items-center rounded-md border-red-500/20 bg-transparent hover:bg-red-500/5 hover:border-red-500 text-red-500 text-xs font-ui h-9 px-4 mt-4 w-fit touch-manipulation transition-colors duration-200"
                >
                  <span aria-hidden="true" class="size-3.5 inline-block bg-current" :style="iconMask('/icons/arrow-right.svg')" />
                  Посмотреть
                </Button>
                <span
                  v-else
                  class="lg:hidden flex items-center rounded-md border border-red-500/10 text-red-500 text-xs font-ui h-9 px-4 mt-4 w-fit"
                >
                  Скоро
                </span>
              </CardContent>
            </Card>
            <svg v-if="filtered.length === 1" aria-hidden="true" viewBox="0 0 640 300" preserveAspectRatio="xMidYMid slice" class="w-full h-full min-h-44 rounded-2xl border-2 border-red-500">
              <defs>
                <pattern id="hatch" width="4" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(38)">
                  <path stroke="black" d="M0 0V4" stroke-width="2" />
                </pattern>
                <clipPath id="lid"><path d="M90 105Q320 95 566 173Q183 308 90 105" /></clipPath>
              </defs>
              <path fill="var(--blood)" d="M0 0H640V300H0Z" />
              <path fill="url(#hatch)" d="M0 0H640V190L163 238 0 290Z" />
              <path d="M0 15L162 86 91 45Q262 118 628 159L541 162 617 180 527 185Q225 322 91 135L20 84 89 109Z" />
              <g clip-path="url(#lid)">
                <circle cx="299" cy="125" r="92" fill="var(--blood)" />
                <circle cx="299" cy="125" r="84" fill="none" stroke="black" stroke-width="5" />
                <circle cx="299" cy="125" r="57" />
                <circle cx="299" cy="125" r="33" fill="none" stroke="var(--blood)" stroke-width="4" />
                <path fill="var(--blood)" d="M241 137l47-13-7 11-49 14ZM312 153l12-4-4 9-10 2Z" />
              </g>
              <path d="M0 0H220L115 54 164 12 0 82ZM270 0L175 92 212 19 188 42 204 0ZM414 0L344 111 370 34 321 74 352 0ZM640 0V260L574 300 613 218 563 258 635 85 514 171 556 87 470 132 581 0ZM0 138L131 300H0ZM106 273Q392 267 565 196Q371 281 106 273M8 106L125 153 38 126Z" />
              <path fill="var(--blood)" d="M436 211L451 206 422 298 428 242 412 266Z" />
            </svg>
          </div>

          <!-- Empty state -->
          <div v-else class="flex flex-col items-center gap-4 py-20 text-red-500">
            <span aria-hidden="true" class="size-10 inline-block bg-current" :style="iconMask('/icons/box.svg')" />
            <p class="font-ui text-sm">Нет проектов в этой категории</p>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  </section>
</template>
