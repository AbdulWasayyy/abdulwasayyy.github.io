import { ArrowUpRight, Check, Copy, Mail } from 'lucide-react'
import { useState } from 'react'
import { profile } from '../../content/profile'
import { GitHubIcon, LinkedInIcon } from '../ui/BrandIcons'
import { Section } from '../ui/Container'

export function Contact() {
  const [copied, setCopied] = useState(false)

  async function copy() {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      /* clipboard can be blocked; the mailto link still works */
    }
  }

  const links = [
    { href: profile.github.url, label: 'GitHub', handle: `@${profile.github.handle}`, Icon: GitHubIcon },
    { href: profile.linkedin.url, label: 'LinkedIn', handle: profile.name, Icon: LinkedInIcon },
  ]

  return (
    <Section id="contact" labelledBy="contact-title" className="overflow-hidden">
      <div aria-hidden="true" className="bg-grid absolute inset-0 -z-10 [mask-image:linear-gradient(to_bottom,transparent,black_40%)]" />
      <p className="trace mb-6 flex items-center gap-3" data-reveal>
        <span className="text-accent">[09]</span> output.contact
        <span aria-hidden="true" className="h-px w-12 bg-line-strong" />
      </p>
      <h2 id="contact-title" className="max-w-4xl text-5xl font-semibold sm:text-7xl lg:text-8xl" data-reveal>
        Let’s build something <span className="text-accent">useful</span>.
      </h2>
      <p className="mt-6 max-w-2xl text-lg text-muted sm:text-xl" data-reveal>
        I’m looking for internship and early-career opportunities in Machine Learning and AI. The best way to reach me is
        by email — I’m also happy to connect on LinkedIn.
      </p>

      <div className="mt-12 flex flex-col gap-4 sm:flex-row sm:items-center" data-reveal>
        <a
          href={`mailto:${profile.email}`}
          className="group inline-flex min-w-0 items-center gap-3 rounded-xl border border-line-strong bg-surface px-5 py-4 transition-colors hover:border-accent"
        >
          <Mail aria-hidden="true" className="size-5 shrink-0 text-accent" />
          <span className="truncate font-display text-lg font-medium text-text sm:text-2xl">{profile.email}</span>
          <ArrowUpRight aria-hidden="true" className="size-5 shrink-0 text-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent" />
        </a>
        <button
          type="button"
          onClick={copy}
          className="inline-flex items-center justify-center gap-2 rounded-xl border border-line px-4 py-4 text-sm text-muted transition-colors hover:border-line-strong hover:text-text"
        >
          {copied ? <Check aria-hidden="true" className="size-4 text-signal" /> : <Copy aria-hidden="true" className="size-4" />}
          <span aria-live="polite">{copied ? 'Copied' : 'Copy email'}</span>
        </button>
      </div>

      <ul className="mt-16 grid border-t border-line sm:grid-cols-2" data-reveal>
        {links.map(({ href, label, handle, Icon }) => (
          <li key={label} className="border-b border-line sm:[&:first-child]:border-r">
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between gap-4 py-6 sm:px-6 sm:first:pl-0"
            >
              <span className="flex items-center gap-4">
                <Icon className="size-6 text-muted transition-colors group-hover:text-text" />
                <span>
                  <span className="block font-display text-2xl font-semibold text-text">{label}</span>
                  <span className="block font-mono text-xs text-muted">{handle}</span>
                </span>
              </span>
              <ArrowUpRight aria-hidden="true" className="size-5 text-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent" />
              <span className="sr-only">(opens in new tab)</span>
            </a>
          </li>
        ))}
      </ul>
    </Section>
  )
}
