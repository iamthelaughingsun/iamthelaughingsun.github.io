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
    desc: 'Создаю адаптивные и производительные веб-интерфейсы с упором на чистый код и отличный UX.',
    skills: [
      { name: 'Vue', icon: '/icons/vue.svg' },
      { name: 'Nuxt', icon: '/icons/nuxt.svg' },
      { name: 'React', icon: '/icons/react.svg' },
      { name: 'Next.js', icon: '/icons/nextjs.svg' },
      { name: 'TypeScript', icon: '/icons/typescript.svg' },
      { name: 'Tailwind CSS', icon: '/icons/tailwindcss.svg' },
      { name: 'Three.js', icon: '/icons/threejs.svg' },
      { name: 'GSAP', icon: '/icons/gsap.svg' },
      { name: 'Pinia', icon: '/icons/pinia.svg' },
      { name: 'VueUse', icon: '/icons/vueuse.svg' },
    ],
  },
  {
    id: 'backend',
    label: 'Бэкенд',
    labelItalic: 'разработка.',
    icon: '/icons/backend.svg',
    colorClass: 'text-red-500',
    desc: 'Проектирую надёжные API и серверную логику. Работаю с Python и Go, строю микросервисные системы под нагрузку.',
    skills: [
      { name: 'Python', icon: '/icons/python.svg' },
      { name: 'FastAPI', icon: '/icons/fastapi.svg' },
      { name: 'Django', icon: '/icons/django.svg' },
      { name: 'Flask', icon: '/icons/flask.svg' },
      { name: 'Go', icon: '/icons/go.svg' },
      { name: 'Kafka', icon: '/icons/kafka.svg' },
      { name: 'RabbitMQ', icon: '/icons/rabbitmq.svg' },
      { name: 'gRPC', icon: '/icons/grpc.svg' },
      { name: 'WebSocket', icon: '/icons/websocket.svg' },
      { name: 'PostgreSQL', icon: '/icons/postgresql.svg' },
      { name: 'MongoDB', icon: '/icons/mongodb.svg' },
      { name: 'Redis', icon: '/icons/redis.svg' },
      { name: 'ClickHouse', icon: '/icons/clickhouse.svg' },
      { name: 'Neo4j', icon: '/icons/neo4j.svg' },
      { name: 'GORM / sqlx / pgx', icon: '/icons/database.svg' },
      { name: 'golang-migrate', icon: '/icons/migrate.svg' },
      { name: 'Alembic', icon: '/icons/alembic.svg' },
      { name: 'Celery / Arq', icon: '/icons/celery.svg' },
      { name: 'Платёжные интеграции', icon: '/icons/payment.svg' },
    ],
  },
  {
    id: 'mobile',
    label: 'Мобайл',
    labelItalic: 'разработка.',
    icon: '/icons/mobile.svg',
    colorClass: 'text-red-500',
    desc: 'Разрабатываю кросс-платформенные приложения на Flutter и нативные Swift/Kotlin.',
    skills: [
      { name: 'Flutter', icon: '/icons/flutter.svg' },
      { name: 'React Native', icon: '/icons/react.svg' },
      { name: 'Dart', icon: '/icons/dart.svg' },
      { name: 'Swift', icon: '/icons/swift.svg' },
      { name: 'Kotlin', icon: '/icons/kotlin.svg' },
      { name: 'iOS', icon: '/icons/apple.svg' },
      { name: 'Android', icon: '/icons/android.svg' },
    ],
  },
  {
    id: 'devops',
    label: 'DevOps',
    labelItalic: 'и надёжность.',
    icon: '/icons/devops.svg',
    colorClass: 'text-red-500',
    desc: 'Довожу продукты до прода сам: контейнеры, CI/CD-пайплайны, деплой на VPS, мониторинг ошибок и автотесты.',
    skills: [
      { name: 'Docker', icon: '/icons/docker.svg' },
      { name: 'GitHub Actions', icon: '/icons/github-actions.svg' },
      { name: 'Nginx', icon: '/icons/nginx.svg' },
      { name: 'Sentry', icon: '/icons/sentry.svg' },
      { name: 'pytest', icon: '/icons/pytest.svg' },
      { name: 'Playwright', icon: '/icons/playwright.svg' },
      { name: 'Linux', icon: '/icons/linux.svg' },
      { name: 'Prometheus', icon: '/icons/prometheus.svg' },
      { name: 'Grafana', icon: '/icons/grafana.svg' },
      { name: 'Traefik', icon: '/icons/traefik.svg' },
      { name: 'MinIO', icon: '/icons/minio.svg' },
    ],
  },
  {
    id: 'ai',
    label: 'AI',
    labelItalic: 'интеграции.',
    icon: '/icons/ai.svg',
    colorClass: 'text-red-500',
    desc: 'Встраиваю LLM в продукты: API моделей, RAG поверх векторных БД, self-hosted эмбеддинги и распознавание речи, MCP-инструменты.',
    skills: [
      { name: 'Claude API', icon: '/icons/anthropic.svg' },
      { name: 'OpenAI API', icon: '/icons/openai.svg' },
      { name: 'Whisper', icon: '/icons/whisper.svg' },
      { name: 'MCP', icon: '/icons/mcp.svg' },
      { name: 'Ollama', icon: '/icons/ollama.svg' },
      { name: 'n8n', icon: '/icons/n8n.svg' },
      { name: 'RAG', icon: '/icons/rag.svg' },
      { name: 'Embeddings', icon: '/icons/embeddings.svg' },
      { name: 'Qdrant', icon: '/icons/qdrant.svg' },
      { name: 'pgvector', icon: '/icons/postgresql.svg' },
    ],
  },
]

export const alsoSkills: SkillItem[] = [
  { name: 'Rust', icon: '/icons/rust.svg' },
  { name: 'C# / .NET', icon: '/icons/csharp.svg' },
  { name: 'C++', icon: '/icons/cplusplus.svg' },
  { name: 'Java / Spring', icon: '/icons/java.svg' },
  { name: 'PHP', icon: '/icons/php.svg' },
  { name: 'JavaScript', icon: '/icons/javascript.svg' },
]
