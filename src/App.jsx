import { useRef } from 'react'
import { motion, useScroll, useSpring } from 'framer-motion'
import './index.css'
import Cursor from './components/Cursor'
import Hero from './components/Hero'
import SectionScarcity from './components/SectionScarcity'
import SectionDigital from './components/SectionDigital'
import SectionSmartphone from './components/SectionSmartphone'
import SectionUpstream from './components/SectionUpstream'
import SectionAbundance from './components/SectionAbundance'
import SectionBridge from './components/SectionBridge'
import SectionForm from './components/SectionForm'
import Footer from './components/Footer'

export default function App() {
  const { scrollYProgress } = useScroll()
  const scaleY = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 })

  return (
    <>
      <Cursor />
      <motion.div
        style={{
          position: 'fixed',
          left: 0,
          top: 0,
          bottom: 0,
          width: '2px',
          background: 'var(--red)',
          scaleY,
          transformOrigin: 'top',
          zIndex: 1001,
          opacity: 0.7,
        }}
      />
      <main>
        <Hero />
        <SectionScarcity />
        <SectionDigital />
        <SectionSmartphone />
        <SectionUpstream />
        <SectionAbundance />
        <SectionBridge />
        <SectionForm />
        <Footer />
      </main>
    </>
  )
}
