import { LazyMotion, MotionConfig } from 'motion/react'
import { Outlet, useLocation } from 'react-router-dom'
import { useReveal } from '../../hooks/useReveal'
import { BackToTop } from './BackToTop'
import { Footer } from './Footer'
import { Header } from './Header'
import { PipelineRail } from './PipelineRail'
import { ScrollManager } from './ScrollManager'
import { ScrollProgress } from './ScrollProgress'

// Animation features load in the background after first paint.
const loadMotionFeatures = () => import('../../lib/motion-features').then((mod) => mod.default)

export function Layout() {
  const { pathname } = useLocation()
  const onHome = pathname === '/'
  useReveal()

  return (
    // reducedMotion="user": Motion animations respect the OS reduced-motion setting.
    <MotionConfig reducedMotion="user">
      <LazyMotion features={loadMotionFeatures} strict>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <ScrollManager />
      <Header />
      {/* Home: pipeline rail on wide screens, progress bar elsewhere. Other pages: progress bar. */}
      <ScrollProgress className={onHome ? 'xl:hidden' : ''} />
      {onHome && <PipelineRail />}
      <main id="main" tabIndex={-1} className="outline-none">
        <Outlet />
      </main>
      <Footer />
      <BackToTop />
      </LazyMotion>
    </MotionConfig>
  )
}
