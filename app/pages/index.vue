<script setup lang="ts">
import {
  Github,
  ArrowUpRight,
  Copy,
  Check,
  RotateCcw,
  SlidersHorizontal,
  MousePointer2,
  Type,
  Layers,
  ChevronDown,
  ArrowRight,
} from "lucide-vue-next";
import {
  Button,
  Badge,
  Card,
  Switch,
  Slider,
  Checkbox,
  Dialog,
  Tabs,
  Input,
  Accordion,
} from "../kit";
const repo = "https://github.com/iamthelaughingsun/iamthelaughingsun.github.io";
const accent = ref(""),
  original = ref(""),
  copied = ref(""),
  grid = ref(true),
  lines = ref(true),
  density = ref<number[]>([38]),
  name = ref("SNRSUI"),
  tab = ref("Кнопки");
const css = computed(() => `:root { --accent: ${accent.value}; }`);
onMounted(() => {
  original.value = getComputedStyle(document.documentElement)
    .getPropertyValue("--accent")
    .trim();
  accent.value = original.value;
  try {
    const saved = localStorage.getItem("snrsui-accent") ?? localStorage.getItem("lowco-accent");
    if (saved && /^#[0-9a-f]{6}$/i.test(saved)) accent.value = saved;
  } catch {}
});
watch(accent, (color) => {
  document.documentElement.style.setProperty("--accent", color);
  try {
    localStorage.setItem("snrsui-accent", color);
  } catch {}
});
async function copy(text: string, id: string) {
  try {
    await navigator.clipboard.writeText(text);
    copied.value = id;
    setTimeout(() => {
      if (copied.value === id) copied.value = "";
    }, 1800);
  } catch {
    copied.value = "error";
  }
}
function wave(i: number) {
  return `M-30 ${40 + i * 6} C160 ${-100 + i * 13} 235 ${560 - i * 11} 520 ${230 + i * 5} S850 300 940 270`;
}
useSeoMeta({
  description:
    "SNRSUI — тёмный набор компонентов Vue на Reka UI. Выберите акцент и скопируйте CSS для своего проекта.",
});
</script>
<template>
  <header>
    <a class="brand" href="#top"><span class="mark" />SNRSUI</a>
    <nav><a href="#kit">Компоненты</a><a href="#start">Подключение</a></nav>
    <Button :href="repo" variant="outline"
      ><Github />GitHub <ArrowUpRight
    /></Button>
  </header>
  <main id="top">
    <section class="hero" :class="{ grid }">
      <svg
        v-for="side in ['left', 'right']"
        v-show="lines"
        :key="side"
        :class="['wave', side]"
        viewBox="0 0 940 460"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path v-for="i in density[0] ?? 38" :key="i" :d="wave(i)" />
      </svg>
      <h1>SNRS<i>UI</i></h1>
      <p>
        Компоненты для Vue на базе Reka UI.<br />Один цвет задаёт стиль всему
        интерфейсу.
      </p>
      <div class="picker">
        <label
          ><span class="swatch" /><input
            v-if="accent"
            v-model="accent"
            aria-label="Акцентный цвет"
            type="color" /><code>{{ accent.toUpperCase() }}</code
          ><ChevronDown /></label
        ><button
          aria-label="Скопировать CSS"
          title="Скопировать CSS"
          @click="copy(css, 'css')"
        >
          <Check v-if="copied === 'css'" /><Copy v-else /></button
        ><button
          aria-label="Сбросить цвет"
          title="Сбросить цвет"
          @click="accent = original"
        >
          <RotateCcw />
        </button>
      </div>
      <span role="status">{{
        copied === "css"
          ? "CSS скопирован"
          : copied === "error"
            ? "Нет доступа к буферу"
            : "Нажмите на цвет, чтобы изменить"
      }}</span>
    </section>
    <div class="wrap" id="kit">
      <h2>Компоненты<span>.</span></h2>
      <div class="cards">
        <Card
          ><h3><MousePointer2 />Действия</h3>
          <Tabs
            label="Варианты действий"
            v-model="tab"
            :items="['Кнопки', 'Метки']"
            ><template #default="{ item }"
              ><div v-if="item === 'Кнопки'" class="actions">
                <Dialog
                  title="Акцент темы"
                  description="Скопируйте переменную в глобальные стили после подключения SNRSUI."
                  ><template #trigger
                    ><Button>Открыть окно <ArrowUpRight /></Button
                  ></template>
                  <pre>{{ css }}</pre>
                </Dialog>
                <Button variant="outline" @click="copy(accent, 'hex')"
                  ><Copy />{{
                    copied === "hex" ? "Скопировано" : "Копировать"
                  }}</Button
                ><Button variant="soft" href="#start"
                  >Начать <ArrowRight /></Button
                ><Button disabled>Недоступно</Button>
              </div>
              <div v-else class="actions">
                <Badge><Check />Готово</Badge><Badge>Vue</Badge
                ><Badge>Reka UI</Badge>
              </div></template
            ></Tabs
          ></Card
        >
        <Card
          ><h3><SlidersHorizontal />Оформление</h3>
          <div class="row">Сетка <Switch v-model="grid" label="Сетка" /></div>
          <div class="row">
            Волны <Checkbox v-model="lines" label="Волны" />
          </div>
          <div class="row">
            Число линий <output>{{ density[0] }}</output>
          </div>
          <Slider
            label="Число линий"
            v-model="density"
            :min="6"
            :max="60"
            @update:model-value="lines = true"
        /></Card>
        <Card class="poster"
          ><div class="art" :class="{ grid }">
            <svg
              viewBox="0 0 360 160"
              preserveAspectRatio="xMidYMid slice"
              aria-hidden="true"
            >
              <circle cx="180" cy="92" r="68" fill="var(--accent)" />
              <path
                v-for="i in 28"
                :key="i"
                :d="`M-5 ${65 + i * 4} Q60 ${150 + i * 3} 142 ${107 + i * 3} T365 ${75 + i * 5} V190H-5Z`"
                fill="var(--lc-panel)"
                stroke="var(--lc-ink)"
                :stroke-opacity="1 - i / 30"
                stroke-width=".8"
              />
            </svg>
          </div>
          <div class="by">
            <span class="mark" />
            <div>
              <strong>{{ name.trim() || "Без имени" }}</strong><small
                >@iamthelaughingsun</small
              >
            </div>
          </div>
          <Input
            label="Имя на карточке"
            v-model="name"
            maxlength="32"
            placeholder="Введите имя"
        /></Card>
        <Card
          ><h3><Type />Типографика</h3>
          <div class="sample">Аа <i>Бб</i></div>
          <div class="row">Raleway <small>Заголовки</small></div>
          <div class="row">Inter <small>Интерфейс</small></div></Card
        >
        <Card class="start" id="start"
          ><h3><Layers />Подключение</h3>
          <Accordion
            :items="[
              {
                title: 'Как использовать в Vue?',
                text: 'Скопируйте папку app/kit в src/kit. Установите зависимости командой ниже. В компоненте импортируйте нужные элементы из папки kit — стили подключатся автоматически.',
              },
              {
                title: 'Где поменять цвет?',
                text: 'Задайте --accent в :root после импорта стилей или измените его в snrsui.css. Выбор на этой странице сохраняется только в вашем браузере.',
              },
            ]" />
          <pre>
npm i reka-ui @fontsource-variable/inter @fontsource-variable/raleway
import { Button, Dialog } from './kit'</pre>
          <Button variant="soft" :href="repo + '/tree/main/app/kit'"
            >Исходники <ArrowUpRight /></Button
        ></Card>
      </div>
      <footer>
        <a href="https://github.com/iamthelaughingsun">@iamthelaughingsun</a
        ><a href="#top">Наверх ↑</a>
      </footer>
    </div>
  </main>
</template>
