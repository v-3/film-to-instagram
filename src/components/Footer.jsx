import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

export default function Footer() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-10%' })

  return (
    <footer
      ref={ref}
      style={{
        background: 'var(--ink)',
        color: 'var(--washi)',
        padding: '8rem 0 4rem',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Large background character */}
      <div
        className="font-display"
        style={{
          position: 'absolute',
          left: '50%',
          top: '50%',
          transform: 'translate(-50%, -50%)',
          fontSize: '40vw',
          color: 'rgba(245,240,232,0.02)',
          lineHeight: 1,
          pointerEvents: 'none',
          userSelect: 'none',
          fontWeight: 800,
        }}
      >
        終
      </div>

      <div className="container" style={{ position: 'relative', zIndex: 2, textAlign: 'center' }}>
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 1 }}
          style={{ marginBottom: '2rem' }}
        >
          <div className="hanko" style={{ borderColor: 'rgba(245,240,232,0.6)', color: 'rgba(245,240,232,0.6)', margin: '0 auto' }}>九</div>
        </motion.div>

        <motion.h2
          className="font-display"
          style={{
            fontSize: 'clamp(2rem, 5vw, 3.5rem)',
            fontWeight: 400,
            color: 'var(--washi)',
            marginBottom: '2rem',
            lineHeight: 1.2,
          }}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, delay: 0.2 }}
        >
          This is part of a longer exploration
        </motion.h2>

        <motion.div
          className="ink-rule"
          style={{ background: 'linear-gradient(90deg, transparent 0%, rgba(245,240,232,0.15) 50%, transparent 100%)', marginBottom: '3rem' }}
          initial={{ scaleX: 0, transformOrigin: 'center' }}
          animate={isInView ? { scaleX: 1 } : {}}
          transition={{ duration: 1.2, delay: 0.5 }}
        />

        <motion.p
          className="font-body"
          style={{
            fontSize: '1.15rem',
            lineHeight: 1.9,
            color: 'rgba(245,240,232,0.6)',
            maxWidth: '560px',
            margin: '0 auto 3rem',
            fontStyle: 'italic',
          }}
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, delay: 0.5 }}
        >
          nAIve bias is a monthly newsletter on AI and the future of work — written for people who want to think clearly, not just keep up.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, delay: 0.7 }}
          style={{ marginBottom: '5rem' }}
        >
          <a href="https://naivebias.substack.com" target="_blank" rel="noopener noreferrer" className="substack-btn substack-btn-primary">
            Subscribe on Substack →
          </a>
        </motion.div>

        <motion.div
          className="ink-rule"
          style={{ background: 'linear-gradient(90deg, transparent 0%, rgba(245,240,232,0.08) 50%, transparent 100%)', marginBottom: '3rem' }}
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 1, delay: 0.9 }}
        />

        <motion.div
          style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.75rem' }}
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 1, delay: 1 }}
        >
          <span
            className="font-display"
            style={{ fontSize: '1.2rem', letterSpacing: '0.1em', color: 'rgba(245,240,232,0.5)' }}
          >
            Vish
          </span>
          <span
            style={{ fontSize: '0.75rem', fontFamily: 'JetBrains Mono, monospace', letterSpacing: '0.18em', color: 'rgba(245,240,232,0.55)' }}
          >
            © {new Date().getFullYear()} · nAIve bias
          </span>
        </motion.div>
      </div>
    </footer>
  )
}
