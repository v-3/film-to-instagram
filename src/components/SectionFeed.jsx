import { motion, useInView, AnimatePresence } from 'framer-motion'
import { useRef, useState, useEffect, forwardRef, useImperativeHandle } from 'react'
import { supabase } from '../supabase'

function formatDate(ts) {
  return new Date(ts).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })
}

function ExternalIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" style={{ opacity: 0.4 }}>
      <path d="M2 2h8v8M10 2L2 10" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  )
}

const PAGE_SIZE = 12

const SectionFeed = forwardRef(function SectionFeed(_, ref) {
  const sectionRef = useRef(null)
  const isInView = useInView(sectionRef, { once: true, margin: '-10%' })
  const [visions, setVisions] = useState([])
  const [page, setPage] = useState(0)
  const [hasMore, setHasMore] = useState(false)
  const [loading, setLoading] = useState(true)

  useImperativeHandle(ref, () => ({
    refresh: fetchVisions,
    scrollIntoView: () => sectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }))

  async function fetchVisions(reset = false) {
    if (!supabase) { setLoading(false); return }
    setLoading(true)
    const currentPage = reset ? 0 : page
    const { data, error } = await supabase
      .from('visions')
      .select('*')
      .order('created_at', { ascending: false })
      .range(currentPage * PAGE_SIZE, (currentPage + 1) * PAGE_SIZE)

    if (!error && data) {
      if (reset) {
        setVisions(data.slice(0, PAGE_SIZE))
        setPage(1)
      } else {
        setVisions(prev => [...prev, ...data.slice(0, PAGE_SIZE)])
        setPage(p => p + 1)
      }
      setHasMore(data.length > PAGE_SIZE)
    }
    setLoading(false)
  }

  useEffect(() => { fetchVisions(true) }, [])

  return (
    <section ref={sectionRef} className="section" id="feed-section" style={{ background: 'var(--washi)' }}>
      <div className="container-wide">
        <motion.div
          style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '4rem' }}
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 1 }}
        >
          <div className="hanko">八</div>
          <span className="section-num">What Others Are Imagining</span>
          <div className="vertical-text" style={{ marginLeft: 'auto' }}>声</div>
        </motion.div>

        {loading && visions.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            style={{ textAlign: 'center', padding: '5rem', color: 'var(--aged)', fontStyle: 'italic' }}
          >
            <div className="scroll-line" style={{ margin: '0 auto', width: '1px' }} />
          </motion.div>
        ) : visions.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            style={{ textAlign: 'center', padding: '5rem' }}
          >
            <p style={{ color: 'var(--aged)', fontStyle: 'italic', fontSize: '1.2rem' }}>
              Be the first to add your vision.
            </p>
          </motion.div>
        ) : (
          <>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
                gap: '1.5rem',
                marginBottom: '3rem',
              }}
            >
              <AnimatePresence>
                {visions.map((v, i) => (
                  <motion.div
                    key={v.id}
                    className="vision-card"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: i * 0.06, ease: 'easeOut' }}
                  >
                    <p
                      className="font-body"
                      style={{
                        fontSize: '1.1rem',
                        lineHeight: 1.8,
                        color: 'var(--ink)',
                        marginBottom: '1.5rem',
                        fontStyle: 'italic',
                      }}
                    >
                      "{v.vision}"
                    </p>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
                      <div>
                        <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '0.7rem', letterSpacing: '0.1em', color: 'var(--ink)', marginBottom: '0.2rem' }}>
                          {v.name}
                        </div>
                        {v.role && (
                          <div style={{ fontSize: '0.75rem', color: 'var(--aged)', fontStyle: 'italic' }}>
                            {v.role}
                          </div>
                        )}
                      </div>
                      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '0.25rem' }}>
                        {v.link && (
                          <a
                            href={v.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', color: 'var(--aged)', fontSize: '0.75rem' }}
                          >
                            <ExternalIcon />
                          </a>
                        )}
                        <span style={{ fontSize: '0.75rem', color: 'var(--aged)', fontFamily: 'JetBrains Mono, monospace' }}>
                          {formatDate(v.created_at)}
                        </span>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>

            {hasMore && (
              <motion.div
                style={{ textAlign: 'center' }}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
              >
                <button
                  className="substack-btn"
                  onClick={() => fetchVisions()}
                  disabled={loading}
                  style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '0.75rem', letterSpacing: '0.15em' }}
                >
                  {loading ? 'Loading...' : 'Load more →'}
                </button>
              </motion.div>
            )}
          </>
        )}
      </div>
    </section>
  )
})

export default SectionFeed
