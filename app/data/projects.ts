export interface Project {
  id: string
  name: string
  domain: string
  url: string
  years: string
  color: string
  logo: string
  bg: string
  type: string[]
  desc: string
  tech: string[]
  category: string
}

export interface Category {
  id: string
  label: string
  icon: string
}

export const categories: Category[] = [
  { id: 'all', label: 'Все проекты', icon: '/icons/all.svg' },
  { id: 'web', label: 'Веб', icon: '/icons/web.svg' },
  { id: 'mobile', label: 'Мобайл', icon: '/icons/mobile.svg' },
  { id: 'other', label: 'Другое', icon: '/icons/other.svg' },
]

export const projects: Project[] = [
  {
    id: 'coming-soon',
    name: 'Скоро',
    domain: 'в разработке...',
    url: '#',
    years: '2025',
    color: 'var(--blood)',
    logo: '',
    bg: '',
    type: ['Фронтенд', 'Бэкенд'],
    desc: 'Проект в разработке. Скоро появится в портфолио — следи за обновлениями.',
    tech: ['Python', 'FastAPI', 'Next.js'],
    category: 'web',
  },
]