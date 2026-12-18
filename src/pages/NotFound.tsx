import { ArrowLeft } from 'lucide-react'
import { ButtonLink } from '../components/ui/Button'
import { notFoundMeta } from '../content/site'
import { usePageMeta } from '../hooks/usePageMeta'

export function NotFound() {
  usePageMeta(notFoundMeta.title, notFoundMeta.description)
  return (
    <section className="bg-grid flex min-h-[80vh] items-center pt-16">
      <div className="mx-auto w-full max-w-[1200px] px-5 sm:px-8">
        <p className="trace mb-4">
          <span className="text-warn">[404]</span> retrieval.no_match
        </p>
        <h1 className="text-5xl font-semibold sm:text-7xl">Nothing retrieved.</h1>
        <p className="mt-5 max-w-xl text-lg text-muted">
          This page doesn’t exist. Rather than guess what you were looking for, here’s the way back.
        </p>
        <ButtonLink href="/" className="mt-8">
          <ArrowLeft className="size-4" aria-hidden="true" /> Back to the homepage
        </ButtonLink>
      </div>
    </section>
  )
}
