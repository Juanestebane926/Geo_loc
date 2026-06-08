import { Nav } from './components/Nav'
import { Hero } from './components/Hero'
import { Philosophy } from './components/Philosophy'
import { Values } from './components/Values'
import { Process } from './components/Process'
import { Properties } from './components/Properties'
import { MapExplorer } from './components/MapExplorer'
import { About } from './components/About'
import { Testimonial } from './components/Testimonial'
import { Onboarding } from './components/Onboarding'
import { Footer } from './components/Footer'
import { WhatsAppFloat } from './components/WhatsAppFloat'
import { useScrollState } from './hooks/useScrollState'

function App() {
  const { scrolled, pastHero } = useScrollState()

  return (
    <>
      <Nav scrolled={scrolled} />
      <Hero />
      <Philosophy />
      <Values />
      <Process />
      <Properties />
      <MapExplorer />
      <About />
      <Testimonial />
      <Onboarding />
      <Footer />
      <WhatsAppFloat visible={pastHero} />
    </>
  )
}

export default App
