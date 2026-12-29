<script setup lang="ts">
import { Button, Badge, Card, Tabs } from "../../vendor/SNRSUI/app/kit";
import {
  Github,
  ArrowUpRight,
  Send,
  CloudSun,
  Mail,
  MessageCircle,
  MapPin,
  ArrowDown,
} from "lucide-vue-next";
import { services, skills } from "../data/profile";
const { date, time } = useDateTime();
const { data: weather, status } = useWeather();
const { accent } = useAccent();
const group = ref("Фронтенд");
const github = "https://github.com/iamthelaughingsun";
const telegram = "https://t.me/lzvrpr";
const kit = "https://iamthelaughingsun.github.io/SNRSUI/";
useSeoMeta({
  description:
    "Аки (LZVRPR) — full-stack и мобильный разработчик из Москвы. Nuxt + Go. Главный разработчик и проджект в CRSSR.",
  ogTitle: "Аки — full-stack и мобильный разработчик",
  ogUrl: "https://iamthelaughingsun.github.io/",
});
</script>
<template>
  <header>
    <a class="brand" href="#top" aria-label="Аки — в начало"
      ><span class="mark" />Аки</a
    >
    <nav>
      <a href="#projects">Проекты</a><a href="#services">Услуги</a
      ><a href="#skills">Навыки</a><a href="#about">Обо мне</a>
    </nav>
    <Button :href="github" variant="outline"
      ><Github />GitHub <ArrowUpRight
    /></Button>
  </header>
  <main id="top" class="portfolio">
    <section class="hero grid">
      <Waves />
      <div class="location">
        <MapPin /> Москва <span>·</span>
        <ClientOnly
          ><time>{{ time }}</time
          ><template #fallback>МСК</template></ClientOnly
        >
      </div>
      <h1>
        Привет, я <i>Аки</i>.<br /><i>Full-stack</i> и мобильный<br />разработчик.
      </h1>
      <p>
        Делаю веб-приложения на <b>Nuxt + Go</b> и мобильные клиенты. <br />В
        <a href="https://crssr.ru">CRSSR</a> я главный разработчик и проджект.
        Открыт для найма.
      </p>
      <div class="cta">
        <Button :href="telegram"><Send />Написать мне</Button
        ><Button href="#projects" variant="outline"
          >Проекты <ArrowDown
        /></Button>
      </div>
    </section>
    <div class="wrap">
      <section id="projects">
        <h2>Мои <i>проекты</i>.</h2>
        <Card class="showcase"
          ><div>
            <h3>SNRS<i>UI</i></h3>
            <p>
              Набор компонентов для Vue на базе Reka UI. Вся тема строится на
              одном акцентном цвете. Этот сайт собран на нём.
            </p>
            <div class="actions">
              <Button :href="kit" variant="soft"
                >Витрина <ArrowUpRight /></Button
              ><Button :href="github + '/SNRSUI'" variant="outline"
                ><Github />Код</Button
              >
            </div>
          </div>
          <div class="preview grid">
            <Waves :count="24" /><label
              ><span class="swatch" /><input
                v-if="accent"
                type="color"
                aria-label="Акцент сайта"
                v-model="accent"
              /><code>{{ accent.toUpperCase() }}</code></label
            ><small>Изменить цвет сайта</small>
          </div></Card
        >
      </section>
      <section id="services">
        <h2>Чем могу <i>помочь</i>.</h2>
        <div class="cards">
          <Card v-for="service in services" :key="service.title"
            ><h3><component :is="service.icon" />{{ service.title }}</h3>
            <p>{{ service.text }}</p></Card
          >
        </div>
      </section>
      <section id="skills">
        <h2>Мой <i>стек</i>.</h2>
        <Card
          ><Tabs
            label="Направление"
            :items="Object.keys(skills)"
            v-model="group"
            ><template #default="{ item }"
              ><div class="actions">
                <Badge v-for="skill in skills[item]" :key="skill">{{
                  skill
                }}</Badge>
              </div></template
            ></Tabs
          ></Card
        >
      </section>
      <section id="about">
        <h2>Немного обо <i>мне</i>.</h2>
        <div class="bio">
          <div>
            <p>
              В сети я LZVRPR или iamthelaughingsun. Начинал с Python в Яндекс
              Лицее, потом писал бэкенд. С ноября 2025 года мы с командой
              <a href="https://github.com/CRSSR">CRSSR</a> делаем свои продукты,
              берём заказы и участвуем в хакатонах.
            </p>
            <p>
              Пишу скиллы для AI-агентов и автоматизирую разработку. Если не
              могу объяснить, что делает сгенерированный код, в прод ему рано.
            </p>
            <p>Вне работы читаю мангу, слушаю брейккор, играю в MLBB и Доту.</p>
          </div>
          <Card
            ><h3><CloudSun />Москва</h3>
            <ClientOnly>{{ date }}</ClientOnly>
            <div v-if="weather" class="forecast">
              <strong>{{ weather.temp }} °C</strong>{{ weather.condition
              }}<small
                >Влажность {{ weather.humidity }}% · УФ-индекс
                {{ weather.uvIndex }}</small
              >
            </div>
            <p v-else>
              {{
                status === "error"
                  ? "Погода сейчас недоступна"
                  : "Загружаю погоду…"
              }}
            </p>
            <a href="https://open-meteo.com/"
              ><small>Open-Meteo ↗</small></a
            ></Card
          >
        </div>
        <div class="actions">
          <Button :href="telegram"><Send />@lzvrpr</Button
          ><Button variant="outline" href="mailto:lzvrpr@gmail.com"
            ><Mail />lzvrpr@gmail.com</Button
          ><Button
            variant="outline"
            href="https://discord.com/users/662613337288212496"
            ><MessageCircle />Discord</Button
          >
        </div>
      </section>
      <footer>
        <a :href="github">@iamthelaughingsun</a><a href="#top">Наверх ↑</a>
      </footer>
    </div>
  </main>
</template>
