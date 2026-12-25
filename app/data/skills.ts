export interface SkillItem {
  name: string
  icon: string
}

export interface SkillGroup {
  id: string
  label: string
  labelItalic: string
  icon: string
  colorClass: string
  desc: string
  skills: SkillItem[]
}

export const skillGroups: SkillGroup[] = [
  {
    id: 'frontend',
    label: 'Фронтенд',
    labelItalic: 'разработка.',
    icon: '/icons/frontend.svg',
    colorClass: 'text-red-500',
    desc: 'Собираю интерфейсы на Vue и React. Для анимаций использую GSAP и Three.js.',
    skills: [
      { name: 'Vue', icon: '/icons/vue.svg' },
      { name: 'Nuxt', icon: '/icons/nuxt.svg' },
      { name: 'React', icon: '/icons/react.svg' },
      { name: 'Next.js', icon: '/icons/nextjs.svg' },
      { name: 'TypeScript', icon: '/icons/typescript.svg' },
      { name: 'Tailwind CSS', icon: '/icons/tailwindcss.svg' },
      { name: 'Three.js', icon: '/icons/threejs.svg' },
      { name: 'GSAP', icon: '/icons/gsap.svg' },
    ],
  },
  {
    id: 'backend',
    label: 'Бэкенд',
    labelItalic: 'разработка.',
    icon: '/icons/backend.svg',
    colorClass: 'text-red-500',
    desc: 'Начинал с Python. Сейчас чаще пишу на Go, также работаю с Rust и Node.js.',
    skills: [
      { name: 'Go', icon: '/icons/go.svg' },
      { name: 'Gin', icon: '/icons/backend.svg' },
      { name: 'GORM', icon: '/icons/database.svg' },
      { name: 'Python', icon: '/icons/python.svg' },
      { name: 'FastAPI', icon: '/icons/fastapi.svg' },
      { name: 'Django', icon: '/icons/django.svg' },
      { name: 'Rust', icon: '/icons/rust.svg' },
      { name: 'Tokio', icon: '/icons/code.svg' },
      { name: 'Node.js', icon: '/icons/javascript.svg' },
      { name: 'gRPC', icon: '/icons/grpc.svg' },
      { name: 'WebSocket', icon: '/icons/websocket.svg' },
      { name: 'PostgreSQL', icon: '/icons/postgresql.svg' },
      { name: 'MongoDB', icon: '/icons/mongodb.svg' },
      { name: 'Redis', icon: '/icons/redis.svg' },
      { name: 'ClickHouse', icon: '/icons/clickhouse.svg' },
    ],
  },
  {
    id: 'mobile',
    label: 'Мобайл',
    labelItalic: 'разработка.',
    icon: '/icons/mobile.svg',
    colorClass: 'text-red-500',
    desc: 'Пишу на Flutter, Kotlin и Swift.',
    skills: [
      { name: 'Flutter', icon: '/icons/flutter.svg' },
      { name: 'Dart', icon: '/icons/dart.svg' },
      { name: 'Kotlin', icon: '/icons/kotlin.svg' },
      { name: 'Swift', icon: '/icons/swift.svg' },
    ],
  },
  {
    id: 'devops',
    label: 'DevOps',
    labelItalic: 'и надёжность.',
    icon: '/icons/devops.svg',
    colorClass: 'text-red-500',
    desc: 'Настраиваю сборку и деплой приложений на Linux.',
    skills: [
      { name: 'Linux', icon: '/icons/linux.svg' },
      { name: 'Docker', icon: '/icons/docker.svg' },
      { name: 'GitHub Actions', icon: '/icons/github-actions.svg' },
      { name: 'Caddy', icon: '/icons/web.svg' },
      { name: 'Traefik', icon: '/icons/traefik.svg' },
      { name: 'Coolify', icon: '/icons/devops.svg' },
    ],
  },
  {
    id: 'ai',
    label: 'AI',
    labelItalic: 'интеграции.',
    icon: '/icons/ai.svg',
    colorClass: 'text-red-500',
    desc: 'Пишу скиллы для агентов и подключаю поиск по документам через RAG.',
    skills: [
      { name: 'LLM-агенты', icon: '/icons/ai.svg' },
      { name: 'MCP', icon: '/icons/mcp.svg' },
      { name: 'Ollama', icon: '/icons/ollama.svg' },
      { name: 'RAG', icon: '/icons/rag.svg' },
      { name: 'Embeddings', icon: '/icons/embeddings.svg' },
      { name: 'Векторные БД', icon: '/icons/database.svg' },
    ],
  },
]

export const alsoSkills: SkillItem[] = [
  { name: 'Git', icon: '/icons/code.svg' },
  { name: 'Figma', icon: '/icons/frontend.svg' },
  { name: 'Postman', icon: '/icons/backend.svg' },
  { name: 'Obsidian', icon: '/icons/box.svg' },
]
