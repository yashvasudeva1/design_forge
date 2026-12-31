import { useSyncExternalStore } from 'react'

export const useMediaQuery = (query) =>
  useSyncExternalStore(
    (notify) => {
      const mq = window.matchMedia(query)
      mq.addEventListener('change', notify)
      return () => mq.removeEventListener('change', notify)
    },
    () => window.matchMedia(query).matches,
    () => false,
  )

// Pinned, scroll-driven layouts need room and a visitor who is fine with motion.
export const PIN_QUERY =
  '(min-width: 1024px) and (min-height: 640px) and (prefers-reduced-motion: no-preference)'
