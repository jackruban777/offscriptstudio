import { useCallback, useState } from 'react'
import About from './components/About'
import BackToTop from './components/BackToTop'
import Contact from './components/Contact'
import Footer from './components/Footer'
import Hero from './components/Hero'
import Individual from './components/Individual'
import Industries from './components/Industries'
import Nav from './components/Nav'
import Pricing from './components/Pricing'
import Process from './components/Process'
import Services from './components/Services'
import Why from './components/Why'
import Work from './components/Work'
import { scrollToId, type Prefill } from './components/ui'

export default function App() {
  const [prefill, setPrefill] = useState<Prefill>({ nonce: 0 })

  // Every "start an enquiry" button routes here: prefill the form, then scroll to it.
  const enquire = useCallback((p: { service?: string; note?: string } = {}) => {
    setPrefill((s) => ({ ...p, nonce: s.nonce + 1 }))
    requestAnimationFrame(() => {
      scrollToId('contact')
      setTimeout(() => document.getElementById(p.service || p.note ? 'f-description' : 'f-name')?.focus({ preventScroll: true }), 500)
    })
  }, [])

  return (
    <>
      <a href="#about" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-orange focus:px-4 focus:py-2 focus:text-ink">Skip to content</a>
      <Nav onStart={() => enquire()} />
      <main>
        <Hero />
        <About />
        <Services />
        <Work onEnquire={enquire} />
        <Pricing onEnquire={enquire} />
        <Individual onEnquire={enquire} />
        <Industries />
        <Process />
        <Why />
        <Contact prefill={prefill} />
      </main>
      <Footer />
      <BackToTop />
    </>
  )
}
