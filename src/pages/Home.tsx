import { Hero } from '../components/hero/Hero'
import { About } from '../components/sections/About'
import { Contact } from '../components/sections/Contact'
import { Courses } from '../components/sections/Courses'
import { Education } from '../components/sections/Education'
import { Exploring } from '../components/sections/Exploring'
import { Method } from '../components/sections/Method'
import { Projects } from '../components/sections/Projects'
import { Skills } from '../components/sections/Skills'
import { TerminalSection } from '../components/sections/TerminalSection'
import { site } from '../content/site'
import { usePageMeta } from '../hooks/usePageMeta'

/** The home page: one long scroll, in pipeline order. */
export function Home() {
  usePageMeta(site.title, site.description)
  return (
    <>
      <Hero />
      <About />
      <Projects />
      <Method />
      <Skills />
      <Education />
      <Courses />
      <Exploring />
      <TerminalSection />
      <Contact />
    </>
  )
}
