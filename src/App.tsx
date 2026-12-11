import { MotionConfig } from 'motion/react'
import { useEffect } from 'react'
import { legalDocs } from './data/legal-docs'
import { useRoute } from './lib/route'
import { About } from './components/About'
import { Booking } from './components/Booking'
import { Header, ScrollProgress } from './components/Chrome'
import { Contact } from './components/Contact'
import { Faq } from './components/Faq'
import { Feature } from './components/Feature'
import { Footer } from './components/Footer'
import { Gallery } from './components/Gallery'
import { Hero } from './components/Hero'
import { LegalPage } from './components/LegalPage'
import { Services } from './components/Services'

export default function App() {
  const route = useRoute()

  // Hash routes don't scroll on their own: legal pages open at the top, and
  // coming back to home (e.g. footer "#about") scrolls to that section once it has mounted.
  useEffect(() => {
    if (route !== 'home') {
      window.scrollTo(0, 0)
      return
    }
    const id = window.location.hash.slice(1)
    if (!id || id.startsWith('/')) return
    requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView())
  }, [route])

  return (
    // reducedMotion="user": honours the OS "reduce motion" setting by disabling
    // transform/layout animations app-wide. Do not remove.
    <MotionConfig reducedMotion="user">
      <ScrollProgress />
      <Header />
      {route === 'home' ? (
        <main>
          <Hero />
          <About />
          <Services />
          <Feature />
          <Gallery />
          <Faq />
          <Booking />
          <Contact />
        </main>
      ) : (
        <LegalPage doc={legalDocs[route]} />
      )}
      <Footer />
    </MotionConfig>
  )
}
