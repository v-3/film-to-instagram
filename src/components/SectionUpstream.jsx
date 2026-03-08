import { motion, useInView } from 'framer-motion'
import { useRef, useState, useEffect } from 'react'

const UPSTREAM = [
  { label: 'Camera Maker', jp: 'メーカー', share: 34 },
  { label: 'iOS Developer', jp: '開発者', share: 33 },
  { label: 'ML Engineer', jp: 'エンジニア', share: 33 },
]

function ValueBar({ pct, color = 'var(--red)', delay = 0, inView }) {
  return (
    <div style={{ height: '3px', background: 'rgba(26,26,26,0.1)', borderRadius: '2px', marginTop: '0.75rem', overflow: 'hidden' }}>
      <motion.div
        initial={{ scaleX: 0, transformOrigin: 'left' }}
        animate={inView ? { scaleX: pct / 100 } : {}}
        transition={{ duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] }}
        style={{ height: '100%', background: color, borderRadius: '2px' }}
      />
    </div>
  )
}

export default function SectionUpstream() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-15%' })
  const [phase, setPhase] = useState(0) // 0 = THEN lit, 1 = transition, 2 = NOW lit

  useEffect(() => {
    if (!isInView) return
    const t1 = setTimeout(() => setPhase(1), 900)
    const t2 = setTimeout(() => setPhase(2), 1400)
    return () => { clearTimeout(t1); clearTimeout(t2) }
  }, [isInView])

  return (
    <section className="section" ref={ref} style={{ background: 'var(--paper-light)' }}>
      <div className="container">
        <motion.div
          style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '4rem' }}
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 1 }}
        >
          <div className="hanko">四</div>
          <span className="section-num">Value Migrates Upstream</span>
          <div className="vertical-text" style={{ marginLeft: 'auto' }}>上流へ</div>
        </motion.div>

        {/* Essay text */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, delay: 0.2 }}
          style={{ marginBottom: '5rem' }}
        >
          <p className="font-body" style={{ fontSize: '1.45rem', lineHeight: 2, marginBottom: '1.5rem' }}>
            The value didn't move to better photographers. It moved upstream.
          </p>
          <p className="font-body" style={{ fontSize: '1.45rem', lineHeight: 2, color: 'var(--aged)', marginBottom: '1.5rem' }}>
            From photography to camera. From photographers to hardware engineers, iOS developers, and ML teams.
          </p>
          <p className="font-body" style={{ fontSize: '1.45rem', lineHeight: 2, fontStyle: 'italic' }}>
            Most of us didn't get better at taking pictures. Our cameras got better.
          </p>
        </motion.div>

        {/* Value flow diagram — before / after */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.4 }}
          style={{ marginBottom: '4rem' }}
        >
          <div style={{ marginBottom: '2rem' }}>
            <span className="font-mono" style={{ fontSize: '0.75rem', letterSpacing: '0.18em', color: 'var(--aged)' }}>
              WHERE VALUE LIVES
            </span>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr auto 1fr', gap: '2rem', alignItems: 'center' }}>

            {/* THEN — Photographer holds all value */}
            <div>
              <div className="font-mono" style={{ fontSize: '0.65rem', letterSpacing: '0.2em', color: 'var(--aged)', marginBottom: '1.25rem', opacity: 0.6 }}>
                THEN
              </div>
              <motion.div
                animate={phase >= 1 ? { opacity: 0.22 } : { opacity: 1 }}
                transition={{ duration: 0.8 }}
                style={{
                  border: '1px solid var(--red)',
                  padding: '1.5rem 2rem',
                  background: phase === 0 ? 'rgba(139,26,26,0.07)' : 'transparent',
                  transition: 'background 0.8s ease',
                }}
              >
                <div className="font-mono" style={{ fontSize: '0.85rem', letterSpacing: '0.05em', color: 'var(--red)', marginBottom: '0.25rem' }}>
                  Photographer
                </div>
                <div style={{ fontSize: '0.6rem', fontFamily: 'Noto Serif JP', color: 'var(--aged)', opacity: 0.5 }}>写真家</div>
                <ValueBar pct={100} delay={0.6} inView={isInView} />
              </motion.div>
            </div>

            {/* Arrow */}
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem' }}>
              <motion.div
                animate={phase >= 1 ? { opacity: 1, x: [0, 4, 0] } : { opacity: 0.2 }}
                transition={{ duration: 0.6, repeat: phase === 1 ? 2 : 0 }}
                className="font-mono"
                style={{ fontSize: '1.8rem', color: 'var(--red)', lineHeight: 1 }}
              >
                →
              </motion.div>
              <div className="font-mono" style={{ fontSize: '0.55rem', letterSpacing: '0.12em', color: 'var(--aged)', opacity: 0.5, textAlign: 'center', lineHeight: 1.6 }}>
                VALUE<br />SHIFTS
              </div>
            </div>

            {/* NOW — split across 3 upstream nodes */}
            <div>
              <div className="font-mono" style={{ fontSize: '0.65rem', letterSpacing: '0.2em', color: 'var(--aged)', marginBottom: '1.25rem', opacity: 0.6 }}>
                NOW
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                {UPSTREAM.map((node, i) => (
                  <motion.div
                    key={i}
                    animate={phase >= 2 ? { opacity: 1 } : { opacity: 0.15 }}
                    transition={{ duration: 0.5, delay: i * 0.15 }}
                    style={{
                      border: '1px solid rgba(26,26,26,0.2)',
                      padding: '1rem 1.5rem',
                      background: 'rgba(26,26,26,0.03)',
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                      <div>
                        <div className="font-mono" style={{ fontSize: '0.8rem', letterSpacing: '0.05em', color: 'var(--ink)', marginBottom: '0.15rem' }}>
                          {node.label}
                        </div>
                        <div style={{ fontSize: '0.55rem', fontFamily: 'Noto Serif JP', color: 'var(--aged)', opacity: 0.45 }}>
                          {node.jp}
                        </div>
                      </div>
                    </div>
                    <ValueBar
                      pct={node.share}
                      color="var(--ink)"
                      delay={phase >= 2 ? 0.2 + i * 0.12 : 0}
                      inView={phase >= 2}
                    />
                  </motion.div>
                ))}
              </div>
            </div>

          </div>

          {/* Photographer ghosted out in the NOW context */}
          <motion.div
            animate={phase >= 2 ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            style={{ marginTop: '1.5rem' }}
          >
            <span className="font-mono" style={{ fontSize: '0.65rem', letterSpacing: '0.15em', color: 'var(--aged)', opacity: 0.5 }}>
              ↳ Photographer — value of skill compressed. Access is no longer scarce.
            </span>
          </motion.div>
        </motion.div>

        <motion.div
          className="lesson-callout"
          initial={{ opacity: 0, x: -20 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 1, delay: 0.7 }}
        >
          When a capability becomes ambient, value does not concentrate with the experts. It shifts upstream — to the infrastructure providers and enablers.
        </motion.div>
      </div>
    </section>
  )
}
