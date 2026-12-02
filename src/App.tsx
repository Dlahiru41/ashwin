import { About } from './components/About'
import { Contact } from './components/Contact'
import { Fleet } from './components/Fleet'
import { FloatingWhatsApp } from './components/FloatingWhatsApp'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { Rates } from './components/Rates'
import { WhyUs } from './components/WhyUs'

export default function App() {
  return (
    <>
      <a
        href="#fleet"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:bg-gold focus:px-4 focus:py-2 focus:text-ink"
      >
        Skip to fleet
      </a>
      <Header />
      <main>
        <Hero />
        <Fleet />
        <Rates />
        <WhyUs />
        <About />
        <Contact />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  )
}
