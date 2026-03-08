import { motion, useInView } from 'framer-motion'
import { useRef, useEffect, useState } from 'react'

function CountUp({ from = 0, to, duration = 1.6, prefix = '', suffix = '' }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })
  const [count, setCount] = useState(from)

  useEffect(() => {
    if (!isInView) return
    let startTime = null
    const step = (ts) => {
      if (!startTime) startTime = ts
      const progress = Math.min((ts - startTime) / (duration * 1000), 1)
      // ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3)
      setCount(Math.round(from + (to - from) * eased))
      if (progress < 1) requestAnimationFrame(step)
    }
    requestAnimationFrame(step)
  }, [isInView, from, to, duration])

  return <span ref={ref}>{prefix}{count}{suffix}</span>
}

const TOTAL = 54
const FILLED_COUNT = 48

export default function SectionDigital() {
  const ref = useRef(null)
  const gridRef = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-15%' })
  const gridInView = useInView(gridRef, { once: true, margin: '-10%' })
  const [visible, setVisible] = useState(0)
  const [curveDrawn, setCurveDrawn] = useState(false)

  useEffect(() => {
    if (!gridInView) return
    let i = 0
    const interval = setInterval(() => {
      i += 2
      setVisible(Math.min(i, TOTAL))
      if (i >= TOTAL) { clearInterval(interval); setCurveDrawn(true) }
    }, 50)
    return () => clearInterval(interval)
  }, [gridInView])

  return (
    <section className="section" ref={ref} style={{ background: 'linear-gradient(180deg, var(--washi) 0%, #EEE8D8 100%)' }}>
      <div className="container">
        <motion.div
          style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '4rem' }}
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 1 }}
        >
          <div className="hanko">二</div>
          <span className="section-num">Digital Cameras Arrive</span>
          <div className="vertical-text" style={{ marginLeft: 'auto' }}>転換期</div>
        </motion.div>

        {/* Cost curve */}
        <motion.div
          style={{ marginBottom: '3rem' }}
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <div style={{ marginBottom: '0.75rem' }}>
            <span className="font-mono" style={{ fontSize: '0.75rem', letterSpacing: '0.18em', color: 'var(--aged)' }}>
              COST PER PHOTOGRAPH
            </span>
          </div>
          <svg viewBox="0 0 500 160" style={{ width: '100%', height: '280px' }}>
            {/* Axes */}
            <line x1="30" y1="10" x2="30" y2="128" stroke="rgba(26,26,26,0.15)" strokeWidth="1" />
            <line x1="30" y1="128" x2="490" y2="128" stroke="rgba(26,26,26,0.15)" strokeWidth="1" />

            {/* Axis labels */}
            <text x="25" y="134" fill="#4A4A3A" fontSize="11" fontFamily="JetBrains Mono" textAnchor="end">0</text>
            <text x="50" y="148" fill="#4A4A3A" fontSize="11" fontFamily="JetBrains Mono">Film</text>
            <text x="240" y="148" fill="#4A4A3A" fontSize="11" fontFamily="JetBrains Mono">Digital</text>
            <text x="390" y="148" fill="#4A4A3A" fontSize="11" fontFamily="JetBrains Mono">Smartphone</text>

            {/* Digital era vertical index line — drops from top to near-zero */}
            <motion.line
              x1="265" y1="12" x2="265" y2="120"
              stroke="rgba(139,26,26,0.3)"
              strokeWidth="1"
              strokeDasharray="4 3"
              initial={{ opacity: 0 }}
              animate={curveDrawn ? { opacity: 1 } : {}}
              transition={{ duration: 0.4, delay: 1.6 }}
            />

            {/* Digital era dot — sitting near zero on the curve */}
            <motion.circle
              cx="265" cy="120"
              r="4"
              fill="var(--washi)"
              stroke="var(--red)"
              strokeWidth="1.5"
              initial={{ opacity: 0, scale: 0 }}
              animate={curveDrawn ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.35, delay: 1.7 }}
            />

            {/* Digital index label — anchored at top of the index line */}
            <motion.text
              x="270" y="22"
              fill="#8B1A1A"
              fontSize="10"
              fontFamily="JetBrains Mono"
              letterSpacing="0.1em"
              initial={{ opacity: 0 }}
              animate={curveDrawn ? { opacity: 1 } : {}}
              transition={{ duration: 0.4, delay: 1.8 }}
            >
              DIGITAL
            </motion.text>

            {/* Cost curve — steep drop, nearly zero by digital era */}
            <motion.path
              d="M 50 20 Q 110 20 145 20 Q 175 20 210 70 Q 240 110 265 120 Q 310 124 490 124"
              stroke="var(--red)"
              strokeWidth="2"
              fill="none"
              strokeLinecap="round"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={curveDrawn ? { pathLength: 1, opacity: 1 } : {}}
              transition={{ duration: 1.5, ease: 'easeInOut' }}
            />
          </svg>
        </motion.div>

        {/* Expanding grid */}
        <div ref={gridRef} style={{ marginBottom: '4rem' }}>
          <motion.div
            initial={{ opacity: 0 }}
            animate={gridInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.5 }}
          >
            <div style={{ marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <span className="font-mono" style={{ fontSize: '0.75rem', letterSpacing: '0.18em', color: 'var(--aged)' }}>
                <CountUp from={24} to={54} duration={1.8} suffix=" FRAMES" /> · TAKE YOUR BEST SHOT
              </span>
              <div className="ink-rule" style={{ flex: 1 }} />
            </div>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(18, 1fr)',
                gap: '5px',
                maxWidth: '800px',
              }}
            >
              {Array.from({ length: TOTAL }).map((_, i) => {
                const isFilled = i < FILLED_COUNT
                return (
                  <motion.div
                    key={i}
                    className={`film-square ${i < visible && isFilled ? 'filled' : ''}`}
                    initial={{ opacity: 0, scale: 0.6 }}
                    animate={i < visible ? { opacity: 1, scale: i < visible && isFilled ? 0.85 : 1 } : { opacity: 0, scale: 0.6 }}
                    transition={{ duration: 0.25, ease: 'easeOut' }}
                    style={{ width: '100%' }}
                  />
                )
              })}
            </div>
          </motion.div>
        </div>

        {/* Essay text */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, delay: 0.3 }}
        >
          <p className="font-body" style={{ fontSize: '1.45rem', lineHeight: 2, color: 'var(--ink)', marginBottom: '1.5rem' }}>
            The marginal cost of a photograph collapsed. You could take <strong style={{ fontWeight: 600 }}><CountUp from={1} to={50} duration={1.4} /></strong> shots and choose the best one. Photography became personal. I don't remember a single film photograph of an inanimate everyday object. One of my first digital photographs was of a book.
          </p>
        </motion.div>

        <motion.div
          className="lesson-callout"
          initial={{ opacity: 0, x: -20 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 1, delay: 0.6 }}
        >
          When marginal cost collapses, behavior changes. Consumption increases. The cost of trying goes down. Skills redistribute.
        </motion.div>
      </div>
    </section>
  )
}
