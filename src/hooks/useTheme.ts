import { useCallback, useSyncExternalStore } from 'react'

export type Theme = 'dark' | 'light'

/*
 * The initial theme is applied by a tiny inline script in index.html before
 * the page paints (so there is no flash of the wrong theme). This hook reads
 * and updates the `data-theme` attribute on <html>.
 */

const listeners = new Set<() => void>()

function read(): Theme {
  return document.documentElement.dataset.theme === 'light' ? 'light' : 'dark'
}

function subscribe(cb: () => void) {
  listeners.add(cb)
  return () => listeners.delete(cb)
}

export function useTheme() {
  const theme = useSyncExternalStore(subscribe, read, () => 'dark' as Theme)

  const toggle = useCallback(() => {
    const next: Theme = read() === 'dark' ? 'light' : 'dark'
    document.documentElement.dataset.theme = next
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute('content', next === 'dark' ? '#111318' : '#f2f4f8')
    try {
      localStorage.setItem('theme', next)
    } catch {
      /* storage can be unavailable (private mode) — theme still switches */
    }
    listeners.forEach((l) => l())
  }, [])

  return { theme, toggle }
}
