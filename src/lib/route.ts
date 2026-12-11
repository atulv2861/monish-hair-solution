import { useSyncExternalStore } from 'react'

export type Route = 'home' | 'privacy' | 'terms'

const subscribe = (cb: () => void) => {
  window.addEventListener('hashchange', cb)
  return () => window.removeEventListener('hashchange', cb)
}

/** Tiny hash router: `#/privacy` and `#/terms` are pages, anything else is the one-page home. */
export function routeFromHash(hash: string): Route {
  if (hash === '#/privacy') return 'privacy'
  if (hash === '#/terms') return 'terms'
  return 'home'
}

export function useRoute(): Route {
  return useSyncExternalStore(
    subscribe,
    () => routeFromHash(window.location.hash),
    () => 'home',
  )
}
