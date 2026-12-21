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
    desc: 'На aiogram и pyrofork: интеграции с внешними API и базами данных, деплой и сопровождение.',
  },
  {
    title: 'Веб',
    titleItalic: 'приложения.',
    icon: '/icons/web.svg',
    desc: 'На Nuxt и Go или любом стеке на ваш вкус — с продуманным дизайном, готовые к высоким нагрузкам.',
  },
  {
    title: 'Мобильные',
    titleItalic: 'приложения.',
    icon: '/icons/mobile.svg',
    desc: 'Flutter и нативные Swift/Kotlin: уведомления, качественная бизнес-логика, производительность.',
  },
  {
    title: 'Парсеры',
    titleItalic: 'и автоматизация.',
    icon: '/icons/box.svg',
    desc: 'Selenium, Playwright, headless Chrome на Go, обход антибот-защит, прокси — под любые задачи.',
  },
  {
    title: 'AI',
    titleItalic: 'интеграции.',
    icon: '/icons/ai.svg',
    desc: 'LLM в вашем продукте: чат-боты с RAG, распознавание речи, self-hosted эмбеддинги и агенты.',
  },
  {
    title: 'Бэкенд',
    titleItalic: 'и API.',
    icon: '/icons/backend.svg',
    desc: 'Микросервисы на Go и Python: Kafka, gRPC, PostgreSQL — системы, готовые к высоким нагрузкам.',
  },
  {
    title: 'DevOps',
    titleItalic: 'и сопровождение.',
    icon: '/icons/devops.svg',
    desc: 'Докеризация, CI/CD, деплой, мониторинг на Prometheus и Grafana — выведу проект в прод и присмотрю за ним.',
  },
  {
    title: 'Ведение',
    titleItalic: 'проектов.',
    icon: '/icons/calendar.svg',
    desc: 'Работаю и как PM: команды, процессы, сроки — от постановки задач до релиза.',
  },
]
