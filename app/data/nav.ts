export interface NavItem {
  id: string
  label: string
  icon: string
}

export const navItems: NavItem[] = [
  { id: 'projects', label: 'Проекты', icon: '/icons/box.svg' },
  { id: 'services', label: 'Услуги', icon: '/icons/briefcase.svg' },
  { id: 'skills', label: 'Навыки', icon: '/icons/wrench.svg' },
  { id: 'about', label: 'Обо мне', icon: '/icons/star.svg' },
]
