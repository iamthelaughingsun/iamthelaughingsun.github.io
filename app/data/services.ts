export interface ServiceItem {
  title: string
  titleItalic: string
  icon: string
  desc: string
}

export const services: ServiceItem[] = [
  {
    title: 'Telegram',
    titleItalic: 'боты.',
    icon: '/icons/telegram.svg',
    desc: 'Пишу ботов для Telegram, подключаю внешние API и базы данных.',
  },
  {
    title: 'Веб',
    titleItalic: 'приложения.',
    icon: '/icons/web.svg',
    desc: 'Собираю интерфейс на Nuxt и серверную часть на Go.',
  },
  {
    title: 'Мобильные',
    titleItalic: 'приложения.',
    icon: '/icons/mobile.svg',
    desc: 'Пишу приложения на Flutter, а для нативной разработки использую Kotlin и Swift.',
  },
  {
    title: 'Парсеры',
    titleItalic: 'и автоматизация.',
    icon: '/icons/box.svg',
    desc: 'Собираю данные из открытых источников и автоматизирую повторяющиеся задачи.',
  },
  {
    title: 'AI',
    titleItalic: 'интеграции.',
    icon: '/icons/ai.svg',
    desc: 'Подключаю языковые модели к данным проекта, пишу скиллы и MCP-инструменты для агентов.',
  },
  {
    title: 'Бэкенд',
    titleItalic: 'и API.',
    icon: '/icons/backend.svg',
    desc: 'Проектирую API на Go и Python, работаю с PostgreSQL, WebSocket и gRPC.',
  },
  {
    title: 'DevOps',
    titleItalic: 'и сопровождение.',
    icon: '/icons/devops.svg',
    desc: 'Упаковываю приложения в Docker и настраиваю деплой через GitHub Actions и Coolify.',
  },
  {
    title: 'Ведение',
    titleItalic: 'проектов.',
    icon: '/icons/calendar.svg',
    desc: 'В CRSSR разбираю задачи с командой и слежу за разработкой до релиза.',
  },
]
