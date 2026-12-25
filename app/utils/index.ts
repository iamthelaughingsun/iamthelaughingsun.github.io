import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

// Public assets are referenced by absolute path ('/icons/x.svg'), which breaks
// once the site is deployed under a sub-path (GitHub Pages project site) —
// route them through Nuxt's configured baseURL.
export function withBase(path: string) {
  const base = useRuntimeConfig().app.baseURL
  return base === '/' ? path : base.replace(/\/$/, '') + path
}

export function iconMask(path: string) {
  const url = withBase(path)
  return {
    maskImage: `url("${url}")`,
    WebkitMaskImage: `url("${url}")`,
    maskSize: 'contain',
    WebkitMaskSize: 'contain',
    maskRepeat: 'no-repeat',
    WebkitMaskRepeat: 'no-repeat',
    maskPosition: 'center',
    WebkitMaskPosition: 'center',
  }
}
