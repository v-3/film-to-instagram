import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef, useEffect, useState } from 'react'

// Split into segments for more dramatic control
const LINE1 = ['Software', 'was', 'hard', 'to', 'make.', 'Therefore', 'rare.', 'Therefore', 'precious.']
const LINE2 = ['We', 'are', 'entering', 'the', 'era', 'of', 'abundant', '—', 'and', 'therefore', 'disposable', '—', 'software.']
const ALL_WORDS = [...LINE1, '__break__', ...LINE2]

function WordReveal({ words, scrollYProgress, startProgress, endProgress, color = 'var(--ink)' }) {
  const [visibleCount, setVisibleCount] = useState(0)
  const wordCount = useTransform(scrollYProgress, [startProgress, endProgress], [0, words.length])

  useEffect(() => {
    const unsub = wordCount.on('change', v => setVisibleCount(Math.floor(v)))
    return unsub
  }, [wordCount])

  return (
    <>
      {words.map((word, i) =>
        word === '__break__' ? (
          <br key={`br-${i}`} style={{ display: 'block', marginTop: '1.2em' }} />
        ) : (
          <motion.span
            key={i}
            animate={
              i < visibleCount
                ? { opacity: 1, y: 0, filter: 'blur(0px)' }
                : { opacity: 0, y: 12, filter: 'blur(4px)' }
            }
            transition={{ duration: 0.4, ease: 'easeOut' }}
            style={{
              display: 'inline-block',
              marginRight: '0.32em',
              color,
              willChange: 'transform, opacity',
            }}
          >
            {word}
          </motion.span>
        )
      )}
    </>
  )
}

export default function SectionBridge() {
  const sectionRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  })

  return (
    <section
      ref={sectionRef}
      style={{
        minHeight: '80vh',
        display: 'flex',
        alignItems: 'center',
        background: 'linear-gradient(180deg, #EDE6D6 0%, var(--ink) 100%)',
        position: 'relative',
        overflow: 'hidden',
        padding: '10rem 0',
      }}
    >
      {/* Large background character */}
      <div
        className="font-display"
        style={{
          position: 'absolute',
          right: '5%',
          top: '50%',
          transform: 'translateY(-50%)',
          fontSize: '30vw',
          color: 'rgba(26,26,26,0.04)',
          lineHeight: 1,
          pointerEvents: 'none',
          userSelect: 'none',
          fontWeight: 800,
        }}
      >
        軟
      </div>

      <div className="container" style={{ position: 'relative', zIndex: 2 }}>
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          style={{ marginBottom: '3rem' }}
        >
          <div className="hanko" style={{ borderColor: 'var(--red)', color: 'var(--red)' }}>六</div>
        </motion.div>

        {/* Word-by-word quote */}
        <blockquote
          className="pull-quote"
          style={{
            color: 'var(--ink)',
            marginBottom: '4rem',
            lineHeight: 1.6,
          }}
        >
          {/* Line 1 — ink colored */}
          <WordReveal
            words={LINE1}
            scrollYProgress={scrollYProgress}
            startProgress={0.1}
            endProgress={0.42}
            color="var(--ink)"
          />

          {/* Line break between lines */}
          <br style={{ display: 'block', marginTop: '1.2em' }} />

          {/* Line 2 — red colored */}
          <WordReveal
            words={LINE2}
            scrollYProgress={scrollYProgress}
            startProgress={0.38}
            endProgress={0.65}
            color="var(--red)"
          />
        </blockquote>

        <motion.div
          className="ink-rule"
          style={{ marginBottom: '3rem' }}
          initial={{ scaleX: 0, transformOrigin: 'left' }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, delay: 0.3 }}
        />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.5 }}
        >
          <a href="https://open.substack.com/pub/naivebias/p/when-precious-becomes-disposable?r=3bojuo&utm_campaign=post&utm_medium=web&showWelcomeOnShare=true" target="_blank" rel="noopener noreferrer" className="substack-btn substack-btn-primary">
            Read the full essay on Substack →
          </a>
        </motion.div>
      </div>
    </section>
  )
}
