import { useEffect } from 'react'

/**
 * Keeps <title> and the meta description in sync during client-side
 * navigation. (The initial HTML for each page already contains the right
 * tags — they are written by the pre-render step.)
 */
export function usePageMeta(title: string, description: string) {
  useEffect(() => {
    document.title = title
    document.querySelector('meta[name="description"]')?.setAttribute('content', description)
  }, [title, description])
}
