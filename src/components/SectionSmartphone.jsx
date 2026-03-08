import { motion, useInView, AnimatePresence } from 'framer-motion'
import { useRef, useEffect, useState } from 'react'

function CountUp({ from = 0, to, duration = 1.8, prefix = '', suffix = '' }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })
  const [count, setCount] = useState(from)

  useEffect(() => {
    if (!isInView) return
    let startTime = null
    const step = (ts) => {
      if (!startTime) startTime = ts
      const progress = Math.min((ts - startTime) / (duration * 1000), 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setCount(Math.round(from + (to - from) * eased))
      if (progress < 1) requestAnimationFrame(step)
    }
    requestAnimationFrame(step)
  }, [isInView, from, to, duration])

  return <span ref={ref}>{prefix}{count}{suffix}</span>
}

const TOTAL = 200
const KODAK_INDEX = 87
// Neighbors of KODAK for the "bleed" effect
const KODAK_NEIGHBORS = [KODAK_INDEX - 1, KODAK_INDEX + 1, KODAK_INDEX - 20, KODAK_INDEX + 20, KODAK_INDEX - 21, KODAK_INDEX - 19, KODAK_INDEX + 19, KODAK_INDEX + 21]

export default function SectionSmartphone() {
  const ref = useRef(null)
  const gridRef = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-15%' })
  const gridInView = useInView(gridRef, { once: true, margin: '-10%' })
  const [visible, setVisible] = useState(0)
  const [kodakCollapsing, setKodakCollapsing] = useState(false)
  const [kodakGone, setKodakGone] = useState(false)
  const [neighborBleed, setNeighborBleed] = useState(false)
  const [pulseRing, setPulseRing] = useState(false)
  const kodakRef = useRef(null)
  const [kodakPos, setKodakPos] = useState(null)

  useEffect(() => {
    if (!gridInView) return
    let i = 0
    const interval = setInterval(() => {
      i += 5
      setVisible(Math.min(i, TOTAL))
      if (i >= TOTAL) {
        clearInterval(interval)
        // Phase 1: neighbors briefly bleed red
        setTimeout(() => setNeighborBleed(true), 600)
        // Phase 2: KODAK starts collapsing
        setTimeout(() => {
          setKodakCollapsing(true)
          setPulseRing(true)
        }, 900)
        // Phase 3: KODAK gone, neighbors reset
        setTimeout(() => {
          setKodakGone(true)
          setNeighborBleed(false)
        }, 1800)
      }
    }, 30)
    return () => clearInterval(interval)
  }, [gridInView])

  return (
    <section className="section" ref={ref} style={{ background: 'var(--ink)', color: 'var(--washi)' }}>
      <div className="container-wide" style={{ padding: '8rem 3rem' }}>
        <motion.div
          style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '4rem' }}
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 1 }}
        >
          <div className="hanko" style={{ borderColor: 'var(--washi)', color: 'var(--washi)' }}>三</div>
          <span className="section-num" style={{ color: 'rgba(245,240,232,0.7)' }}>The Smartphone Revolution</span>
          <div className="vertical-text" style={{ marginLeft: 'auto', color: 'rgba(245,240,232,0.2)' }}>爆発的増加</div>
        </motion.div>

        {/* Exploding grid */}
        <div ref={gridRef} style={{ marginBottom: '5rem', position: 'relative' }}>
          <motion.div
            initial={{ opacity: 0 }}
            animate={gridInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.5 }}
          >
            <div style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <span className="font-mono" style={{ fontSize: '0.75rem', letterSpacing: '0.18em', color: 'rgba(245,240,232,0.65)' }}>
                ∞ FRAMES
              </span>
              <div className="ink-rule" style={{ flex: 1, background: 'linear-gradient(90deg, transparent 0%, rgba(245,240,232,0.15) 50%, transparent 100%)' }} />
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(20, 1fr)',
                gap: '2px',
                position: 'relative',
              }}
            >
              {Array.from({ length: TOTAL }).map((_, i) => {
                const isKodak = i === KODAK_INDEX
                const isNeighbor = KODAK_NEIGHBORS.includes(i)

                return (
                  <motion.div
                    key={i}
                    ref={isKodak ? kodakRef : undefined}
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={
                      i < visible
                        ? isKodak
                          ? kodakGone
                            ? { opacity: 0, scale: 0, backgroundColor: 'var(--red)' }
                            : kodakCollapsing
                            ? { opacity: [1, 1, 0], scale: [1, 1.4, 0], backgroundColor: 'var(--red)' }
                            : { opacity: 1, scale: 0.85, backgroundColor: 'var(--red)' }
                          : isNeighbor && neighborBleed && !kodakGone
                          ? { opacity: 1, scale: 0.85, backgroundColor: 'rgba(139,26,26,0.7)' }
                          : { opacity: 1, scale: 0.85, backgroundColor: 'rgba(245,240,232,0.25)' }
                        : { opacity: 0, scale: 0.5 }
                    }
                    transition={
                      isKodak && kodakCollapsing
                        ? { duration: 0.9, ease: [0.6, 0, 0.4, 1] }
                        : isNeighbor
                        ? { duration: 0.4, ease: 'easeOut' }
                        : { duration: 0.2, ease: 'easeOut' }
                    }
                    style={{
                      aspectRatio: '1',
                      width: '100%',
                      border: isKodak ? '1px solid var(--red)' : 'none',
                      position: 'relative',
                    }}
                  >
                    {isKodak && !kodakGone && (
                      <motion.span
                        style={{
                          position: 'absolute',
                          inset: 0,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontSize: '0.35rem',
                          fontFamily: 'JetBrains Mono, monospace',
                          color: 'var(--washi)',
                          letterSpacing: '0.05em',
                        }}
                      >
                        KODAK
                      </motion.span>
                    )}
                  </motion.div>
                )
              })}
            </div>

            {/* Pulse ring radiating from KODAK position */}
            <AnimatePresence>
              {pulseRing && !kodakGone && (
                <>
                  {[0, 0.15, 0.3].map((delay, di) => (
                    <motion.div
                      key={di}
                      initial={{ opacity: 0.7, scale: 1 }}
                      animate={{ opacity: 0, scale: 6 }}
                      exit={{}}
                      transition={{ duration: 1.2, delay, ease: 'easeOut' }}
                      style={{
                        position: 'absolute',
                        // Approximate KODAK position: row 4-5, col 7-8 in 20-col grid
                        top: `${Math.floor(KODAK_INDEX / 20) * 5.5}%`,
                        left: `${(KODAK_INDEX % 20) * 5}%`,
                        width: '5%',
                        aspectRatio: '1',
                        border: '2px solid var(--red)',
                        borderRadius: '50%',
                        pointerEvents: 'none',
                        zIndex: 10,
                      }}
                    />
                  ))}
                </>
              )}
            </AnimatePresence>
          </motion.div>
        </div>

        {/* Essay text */}
        <motion.div
          style={{ maxWidth: '860px' }}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, delay: 0.3 }}
        >
          <p className="font-body" style={{ fontSize: '1.45rem', lineHeight: 2, color: 'rgba(245,240,232,0.85)', marginBottom: '1.5rem' }}>
            No separate device. No occasion required. Photography stopped being an event and became a reflex. People photographed food, streets, sunsets, strangers.
          </p>
          <p className="font-body" style={{ fontSize: '1.45rem', lineHeight: 2, color: 'rgba(245,240,232,0.6)', fontStyle: 'italic' }}>
            Photo studios got hit. Run-of-the-mill photographers disappeared. Kodak — a{' '}
            <strong style={{ fontWeight: 600, color: 'var(--red)', fontStyle: 'normal' }}><CountUp from={0} to={30} duration={2} prefix="$" suffix=" billion" /></strong> giant — collapsed.
          </p>
        </motion.div>

        <motion.div
          className="lesson-callout"
          style={{ borderLeftColor: 'var(--red)', color: 'rgba(245,240,232,0.55)', background: 'rgba(139,26,26,0.08)' }}
          initial={{ opacity: 0, x: -20 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 1, delay: 0.6 }}
        >
          When something becomes easy for everyone to do, it becomes very hard for the average person to make money doing it.
        </motion.div>
      </div>
    </section>
  )
}
