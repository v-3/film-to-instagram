import { motion, useInView, AnimatePresence } from 'framer-motion'
import { useRef, useState, useEffect } from 'react'

const TOTAL = 24

export default function SectionScarcity() {
  const ref = useRef(null)
  const gridRef = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-15%' })
  const gridInView = useInView(gridRef, { once: true, margin: '-10%' })

  // Interactive film roll state
  const [clicked, setClicked] = useState(new Set())
  const [flashing, setFlashing] = useState(null)
  const [exhausted, setExhausted] = useState(false)
  const [contentVisible, setContentVisible] = useState(false)
  const [gridVisible, setGridVisible] = useState(false)

  // Fade grid in fast when scrolled into view
  useEffect(() => {
    if (gridInView) setTimeout(() => setGridVisible(true), 100)
  }, [gridInView])

  const handleSquareClick = (index) => {
    if (clicked.has(index) || exhausted) return

    // Flash
    setFlashing(index)
    setTimeout(() => setFlashing(null), 280)

    const next = new Set([...clicked, index])
    setClicked(next)

    if (next.size >= TOTAL) {
      setTimeout(() => setExhausted(true), 300)
      setTimeout(() => setContentVisible(true), 1400)
    }
  }

  const shotsTaken = clicked.size
  const shotsLeft = TOTAL - shotsTaken

  return (
    <section className="section" ref={ref}>
      <div className="container">
        {/* Section label */}
        <motion.div
          style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '4rem' }}
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 1 }}
        >
          <div className="hanko">一</div>
          <span className="section-num">The World of Scarcity — Film Era</span>
          <div className="vertical-text" style={{ marginLeft: 'auto' }}>希少性</div>
        </motion.div>

        {/* Film grid — interactive */}
        <div ref={gridRef} style={{ marginBottom: '4rem' }}>
          <AnimatePresence>
            {gridVisible && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                <div style={{ marginBottom: '1.2rem', display: 'flex', alignItems: 'center', gap: '1rem', justifyContent: 'space-between' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <span className="font-mono" style={{ fontSize: '0.75rem', letterSpacing: '0.18em', color: 'var(--aged)' }}>
                      24 FRAMES
                    </span>
                    <div className="ink-rule" style={{ width: '80px' }} />
                  </div>
                  <motion.span
                    className="font-mono"
                    style={{ fontSize: '0.75rem', letterSpacing: '0.15em', color: exhausted ? 'var(--red)' : 'var(--aged)' }}
                    animate={{ opacity: 1 }}
                  >
                    {exhausted
                      ? 'FILM EXHAUSTED'
                      : shotsTaken === 0
                      ? 'CLICK TO PHOTOGRAPH'
                      : `${shotsTaken} / ${TOTAL} SHOTS TAKEN · ${shotsLeft} LEFT`}
                  </motion.span>
                </div>

                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(12, 1fr)',
                    gap: '6px',
                    maxWidth: '700px',
                    cursor: exhausted ? 'default' : 'crosshair',
                  }}
                >
                  {Array.from({ length: TOTAL }).map((_, i) => {
                    const isTaken = clicked.has(i)
                    const isFlash = flashing === i

                    return (
                      <motion.div
                        key={i}
                        onClick={() => handleSquareClick(i)}
                        className="film-square"
                        initial={{ opacity: 0, scale: 0.7 }}
                        animate={{
                          opacity: 1,
                          scale: isTaken ? 0.85 : isFlash ? 1.1 : 1,
                          backgroundColor: isFlash
                            ? 'rgba(255,255,255,0.9)'
                            : isTaken
                            ? 'var(--ink)'
                            : 'transparent',
                        }}
                        transition={{
                          opacity: { duration: 0.3, delay: i * 0.025 },
                          scale: { duration: isFlash ? 0.08 : 0.3, ease: 'easeOut' },
                          backgroundColor: { duration: isFlash ? 0.06 : 0.4 },
                        }}
                        style={{ width: '100%', cursor: isTaken || exhausted ? 'default' : 'crosshair' }}
                        whileHover={!isTaken && !exhausted ? { scale: 1.08, borderColor: 'rgba(26,26,26,0.5)' } : {}}
                      />
                    )
                  })}
                </div>

                {/* Exhausted message */}
                <AnimatePresence>
                  {exhausted && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.8, delay: 0.2 }}
                      style={{ marginTop: '1.5rem' }}
                    >
                      <p
                        className="font-mono"
                        style={{ fontSize: '0.7rem', letterSpacing: '0.2em', color: 'var(--red)', marginBottom: '0.4rem' }}
                      >
                        FILM EXHAUSTED · 24 / 24
                      </p>
                      <p
                        className="font-body"
                        style={{ fontSize: '0.95rem', color: 'var(--aged)', fontStyle: 'italic' }}
                      >
                        Every frame mattered. You had no more.
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Essay text — revealed only after film is exhausted */}
        <AnimatePresence>
          {contentVisible && (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            >
              <p className="font-body" style={{ fontSize: '1.45rem', lineHeight: 2, color: 'var(--ink)', marginBottom: '1.5rem' }}>
                In 90s Ranchi, personal cameras were rare. Every few months, my family would visit the photographer for portraits. Each roll had{' '}
                <strong style={{ fontWeight: 600 }}>24</strong> shots. You did not waste shots. Every picture was neatly preserved in albums.
              </p>
              <p className="font-body" style={{ fontSize: '1.45rem', lineHeight: 2, color: 'var(--aged)', fontStyle: 'italic' }}>
                That's why a terrible picture of mine has survived 20+ years. Not because it was good — but because it was the only picture taken that day.
              </p>

              <motion.div
                className="lesson-callout"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 1, delay: 0.4 }}
              >
                When something is scarce, it is valuable. Scarcity creates space for middlemen — skilled professionals who provide access to that resource.
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Hint when not yet exhausted */}
        <AnimatePresence>
          {!contentVisible && gridVisible && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: shotsTaken > 0 ? 0.5 : 0.35 }}
              exit={{ opacity: 0 }}
              style={{ marginTop: '2rem' }}
            >
              <p
                className="font-body"
                style={{ fontSize: '1.1rem', color: 'var(--ink)', fontStyle: 'italic', letterSpacing: '0.02em', opacity: 0.65 }}
              >
                {shotsTaken === 0
                  ? 'You have 24 shots. Make them count.'
                  : shotsTaken < 12
                  ? `${shotsLeft} frames remaining.`
                  : `Only ${shotsLeft} left.`}
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}
