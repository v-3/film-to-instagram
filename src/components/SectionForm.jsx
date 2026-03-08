import { motion, useInView, AnimatePresence } from 'framer-motion'
import { useRef, useState, useEffect } from 'react'
import { supabase } from '../supabase'

const PAGE_SIZE = 12

function formatDate(ts) {
  return new Date(ts).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })
}

function ProfileLink({ name, link }) {
  if (!link) {
    return (
      <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '0.78rem', letterSpacing: '0.08em', color: 'var(--ink)' }}>
        {name}
      </span>
    )
  }

  const isLinkedIn = link.includes('linkedin.com')
  const platform = isLinkedIn ? 'LinkedIn' : 'Substack'

  return (
    <a
      href={link}
      target="_blank"
      rel="noopener noreferrer"
      title={`Open ${name}'s ${platform}`}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '0.3rem',
        fontFamily: 'JetBrains Mono, monospace',
        fontSize: '0.78rem',
        letterSpacing: '0.08em',
        color: 'var(--red)',
        textDecoration: 'underline',
        textDecorationColor: 'rgba(139,26,26,0.35)',
        textUnderlineOffset: '3px',
        cursor: 'pointer',
        transition: 'text-decoration-color 0.2s',
      }}
      onMouseEnter={e => e.currentTarget.style.textDecorationColor = 'var(--red)'}
      onMouseLeave={e => e.currentTarget.style.textDecorationColor = 'rgba(139,26,26,0.35)'}
    >
      {name}
      <svg width="10" height="10" viewBox="0 0 10 10" fill="none" style={{ flexShrink: 0, marginBottom: '1px' }}>
        <path d="M1.5 8.5L8.5 1.5M8.5 1.5H3.5M8.5 1.5V6.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    </a>
  )
}

function VisionFeed({ newEntry }) {
  const [visions, setVisions] = useState([])
  const [page, setPage] = useState(0)
  const [hasMore, setHasMore] = useState(false)
  const [loading, setLoading] = useState(true)

  async function fetchVisions(reset = false) {
    if (!supabase) { setLoading(false); return }
    const currentPage = reset ? 0 : page
    const { data } = await supabase
      .from('visions')
      .select('*')
      .order('created_at', { ascending: false })
      .range(currentPage * PAGE_SIZE, (currentPage + 1) * PAGE_SIZE)

    if (data) {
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
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
    >
      {/* Confirmation */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        style={{ marginBottom: '4rem', paddingBottom: '3rem', borderBottom: '1px solid rgba(26,26,26,0.08)' }}
      >
        <span className="font-mono" style={{ fontSize: '0.7rem', letterSpacing: '0.2em', color: 'var(--red)' }}>
          ✓ VISION ADDED
        </span>
        <p className="font-body" style={{ fontSize: '1.2rem', fontStyle: 'italic', color: 'var(--aged)', marginTop: '0.75rem' }}>
          Here is what others are building.
        </p>
      </motion.div>

      {/* Cards */}
      {loading && visions.length === 0 ? (
        <div style={{ padding: '3rem 0' }}>
          <div className="scroll-line" style={{ margin: '0 auto', width: '1px' }} />
        </div>
      ) : (
        <>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '1.5rem', marginBottom: '3rem' }}>
            <AnimatePresence>
              {visions.map((v, i) => (
                <motion.div
                  key={v.id}
                  className="vision-card"
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: i * 0.05 }}
                >
                  <p className="font-body" style={{ fontSize: '1.05rem', lineHeight: 1.85, color: 'var(--ink)', marginBottom: '1.5rem', fontStyle: 'italic' }}>
                    "{v.vision}"
                  </p>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
                    <div>
                      <ProfileLink name={v.name} link={v.link} />
                      {v.role && (
                        <div style={{ fontSize: '0.72rem', color: 'var(--aged)', fontStyle: 'italic', marginTop: '0.2rem' }}>
                          {v.role}
                        </div>
                      )}
                    </div>
                    <span style={{ fontSize: '0.65rem', color: 'var(--aged)', fontFamily: 'JetBrains Mono, monospace', opacity: 0.6 }}>
                      {formatDate(v.created_at)}
                    </span>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {hasMore && (
            <div style={{ textAlign: 'center' }}>
              <button
                className="substack-btn"
                onClick={() => fetchVisions()}
                disabled={loading}
                style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '0.75rem', letterSpacing: '0.15em' }}
              >
                {loading ? 'Loading...' : 'Load more →'}
              </button>
            </div>
          )}
        </>
      )}
    </motion.div>
  )
}

export default function SectionForm() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-15%' })
  const [form, setForm] = useState({ name: '', link: '', vision: '' })
  const [loading, setLoading] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState('')

  const handleChange = (e) => {
    const { name, value } = e.target
    if (name === 'vision' && value.length > 280) return
    setForm(prev => ({ ...prev, [name]: value }))
  }

  const validateLink = (url) => {
    if (!url.trim()) return 'A LinkedIn or Substack URL is required.'
    try {
      const { hostname, pathname } = new URL(url.trim())
      const isLinkedIn = hostname.includes('linkedin.com') && pathname.startsWith('/in/')
      const isSubstack = hostname.endsWith('substack.com') && hostname !== 'substack.com'
      if (!isLinkedIn && !isSubstack)
        return 'Please enter a valid LinkedIn (linkedin.com/in/...) or Substack (you.substack.com) URL.'
    } catch {
      return 'Please enter a valid URL.'
    }
    return null
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!form.name.trim()) { setError('Your name is required.'); return }
    if (!form.vision.trim()) { setError('Your vision is required.'); return }
    const linkError = validateLink(form.link)
    if (linkError) { setError(linkError); return }
    setError('')
    setLoading(true)
    try {
      if (!supabase) { setSubmitted(true); return }
      const { error: sbError } = await supabase.from('visions').insert([{
        name: form.name.trim(),
        link: form.link.trim() || null,
        vision: form.vision.trim(),
        role: null,
      }])
      if (sbError) throw sbError
      setSubmitted(true)
    } catch {
      setError('Something went wrong. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <section ref={ref} className="section" style={{ background: 'var(--paper-light)' }} id="form-section">
      <div className="container">
        <motion.div
          style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '4rem' }}
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 1 }}
        >
          <div className="hanko">七</div>
          <span className="section-num">Imagine the Future</span>
          <div className="vertical-text" style={{ marginLeft: 'auto' }}>未来を想像する</div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, delay: 0.2 }}
          style={{ marginBottom: '4rem' }}
        >
          <h2
            className="font-display"
            style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)', fontWeight: 400, lineHeight: 1.2, letterSpacing: '-0.01em', marginBottom: '1.5rem' }}
          >
            When software is free —<br />
            <span style={{ fontStyle: 'italic', fontWeight: 300, color: 'var(--aged)' }}>what will you make?</span>
          </h2>
          <p className="font-body" style={{ fontSize: '1.1rem', color: 'var(--aged)', fontStyle: 'italic' }}>
            We are at the beginning of something. Share what you're imagining.
          </p>
        </motion.div>

        <AnimatePresence mode="wait">
          {submitted ? (
            <motion.div
              key="feed"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
            >
              <VisionFeed />
            </motion.div>
          ) : (
            <motion.form
              key="form"
              onSubmit={handleSubmit}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.6 }}
              style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem' }}
            >
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.75rem', letterSpacing: '0.18em', color: 'var(--aged)', fontFamily: 'JetBrains Mono, monospace', marginBottom: '0.75rem' }}>
                    YOUR NAME *
                  </label>
                  <input className="ink-input" type="text" name="name" value={form.name}
                    onChange={handleChange} placeholder="How shall we call you" required />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '0.75rem', letterSpacing: '0.18em', color: 'var(--aged)', fontFamily: 'JetBrains Mono, monospace', marginBottom: '0.75rem' }}>
                    LINKEDIN OR SUBSTACK *
                  </label>
                  <input className="ink-input" type="url" name="link" value={form.link}
                    onChange={handleChange} placeholder="linkedin.com/in/you  or  you.substack.com" required />
                </div>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.75rem', letterSpacing: '0.18em', color: 'var(--aged)', fontFamily: 'JetBrains Mono, monospace', marginBottom: '0.75rem' }}>
                  WITH SOFTWARE, I WILL... *
                </label>
                <textarea className="ink-input" name="vision" value={form.vision}
                  onChange={handleChange} placeholder="With software, I will ..."
                  rows={4} style={{ resize: 'none', lineHeight: 1.8 }} required />
                <div style={{ textAlign: 'right', fontSize: '0.7rem', fontFamily: 'JetBrains Mono, monospace', color: form.vision.length > 250 ? 'var(--red)' : 'var(--aged)', opacity: 0.6, marginTop: '0.5rem' }}>
                  {form.vision.length} / 280
                </div>
              </div>

              {error && (
                <p style={{ color: 'var(--red)', fontSize: '0.9rem', fontStyle: 'italic' }}>{error}</p>
              )}

              <div style={{ display: 'flex', alignItems: 'center', gap: '2.5rem', flexWrap: 'wrap' }}>
                <button type="submit" className="hanko-btn" disabled={loading} style={{ opacity: loading ? 0.6 : 1 }}>
                  {loading ? 'Adding...' : 'Add my vision'}
                  <span style={{ fontSize: '1.2rem', opacity: 0.6 }}>判</span>
                </button>
                <p className="font-body" style={{ fontSize: '1rem', fontStyle: 'italic', color: 'var(--aged)', opacity: 0.7 }}>
                  Submit to see what others will make →
                </p>
              </div>
            </motion.form>
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}
