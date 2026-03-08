import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

const draw = {
  hidden: { pathLength: 0, opacity: 0 },
  visible: {
    pathLength: 1,
    opacity: 1,
    transition: { duration: 2.2, ease: [0.43, 0.13, 0.23, 0.96] }
  }
}

export default function Hero() {
  const heroRef = useRef(null)
  const { scrollY } = useScroll()

  // Parallax: different layers move at different rates as user scrolls away
  const y1 = useTransform(scrollY, [0, 700], [0, -60])
  const y2 = useTransform(scrollY, [0, 700], [0, -110])
  const ySubtitle = useTransform(scrollY, [0, 700], [0, -160])
  const yBrush = useTransform(scrollY, [0, 700], [0, 40])
  const opacityHero = useTransform(scrollY, [0, 400], [1, 0])

  return (
    <section
      ref={heroRef}
      style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', position: 'relative', overflow: 'hidden' }}
    >
      {/* Substack CTA — top right */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 2.8, duration: 0.8 }}
        style={{ position: 'absolute', top: '2.5rem', right: '3rem', zIndex: 10 }}
      >
        <a href="https://open.substack.com/pub/naivebias/p/when-precious-becomes-disposable?r=3bojuo&utm_campaign=post&utm_medium=web&showWelcomeOnShare=true" target="_blank" rel="noopener noreferrer" className="substack-btn" style={{ fontSize: '0.85rem', padding: '0.6rem 1.25rem', letterSpacing: '0.08em' }}>
          Read the full essay →
        </a>
      </motion.div>

      {/* Vertical text left margin */}
      <motion.div
        className="vertical-text"
        style={{ position: 'absolute', left: '1.5rem', top: '50%', transform: 'translateY(-50%)', y: y1 }}
      >
        写真から豊かさへ
      </motion.div>

      {/* Brushstroke SVG hero — parallax slower */}
      <motion.div
        style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', pointerEvents: 'none', y: yBrush }}
      >
        <motion.svg
          viewBox="0 0 1200 600"
          style={{ width: '100%', height: '100%', position: 'absolute', opacity: 0.06 }}
          initial="hidden"
          animate="visible"
        >
          <motion.path
            d="M -50 300 Q 200 180 400 280 Q 600 380 800 240 Q 1000 100 1250 320"
            stroke="#1A1A1A"
            strokeWidth="80"
            fill="none"
            strokeLinecap="round"
            variants={draw}
          />
        </motion.svg>
      </motion.div>

      <motion.div
        className="container"
        style={{ position: 'relative', zIndex: 2, paddingTop: '6rem', paddingBottom: '6rem', opacity: opacityHero }}
      >
        {/* Section marker */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 1 }}
          style={{ marginBottom: '3rem', display: 'flex', alignItems: 'center', gap: '1rem' }}
        >
          <div className="hanko">一</div>
          <span className="section-num">A story</span>
        </motion.div>

        {/* Title line 1 — fastest parallax */}
        <div style={{ overflow: 'hidden' }}>
          <motion.h1
            className="font-display"
            style={{
              fontSize: 'clamp(3rem, 8vw, 7.5rem)',
              fontWeight: 600,
              lineHeight: 1.05,
              letterSpacing: '-0.02em',
              color: 'var(--ink)',
              marginBottom: '0.2em',
              y: y1,
            }}
            initial={{ y: '110%' }}
            animate={{ y: 0 }}
            transition={{ delay: 0.6, duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
          >
            From Film Rolls
          </motion.h1>
        </div>

        {/* Title line 2 — medium parallax */}
        <div style={{ overflow: 'hidden' }}>
          <motion.h1
            className="font-display"
            style={{
              fontSize: 'clamp(3rem, 8vw, 7.5rem)',
              fontWeight: 300,
              lineHeight: 1.05,
              letterSpacing: '-0.02em',
              color: 'var(--red)',
              marginBottom: '2rem',
              y: y2,
            }}
            initial={{ y: '110%' }}
            animate={{ y: 0 }}
            transition={{ delay: 0.85, duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
          >
            to Instagram
          </motion.h1>
        </div>

        {/* Ink stroke line */}
        <motion.div
          className="ink-rule"
          style={{ marginBottom: '2.5rem' }}
          initial={{ scaleX: 0, transformOrigin: 'left' }}
          animate={{ scaleX: 1 }}
          transition={{ delay: 1.6, duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        />

        {/* Subtitle — deepest parallax */}
        <motion.p
          className="font-body"
          style={{
            fontSize: 'clamp(1.1rem, 2vw, 1.4rem)',
            fontStyle: 'italic',
            color: 'var(--aged)',
            maxWidth: '560px',
            lineHeight: 1.8,
            marginBottom: '3rem',
            y: ySubtitle,
          }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.9, duration: 1 }}
        >
          A story of something rare becoming abundant —<br />
          and what it means for software
        </motion.p>

        {/* Author byline */}
        <motion.p
          style={{ fontSize: '0.9rem', letterSpacing: '0.2em', color: 'var(--aged)', fontFamily: 'JetBrains Mono, monospace' }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.2, duration: 1 }}
        >
          VISH
        </motion.p>
      </motion.div>

      {/* Scroll indicator — bottom center */}
      <motion.div
        style={{ position: 'absolute', bottom: '3rem', left: '50%', transform: 'translateX(-50%)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem' }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 3, duration: 1 }}
      >
        <span className="section-num" style={{ marginBottom: '0.5rem' }}>scroll</span>
        <div className="scroll-line" />
      </motion.div>
    </section>
  )
}
