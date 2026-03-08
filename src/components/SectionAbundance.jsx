import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

// Free photos from picsum.photos — each seed gives a consistent beautiful image
// Curated seeds for variety: landscapes, cities, food, nature, street, architecture
const PHOTOS = [
  { seed: '10',  w: 800, h: 600 },
  { seed: '15',  w: 800, h: 600 },
  { seed: '20',  w: 800, h: 600 },
  { seed: '28',  w: 800, h: 600 },
  { seed: '39',  w: 800, h: 600 },
  { seed: '42',  w: 800, h: 600 },
  { seed: '48',  w: 800, h: 600 },
  { seed: '57',  w: 800, h: 600 },
  { seed: '65',  w: 800, h: 600 },
  { seed: '76',  w: 800, h: 600 },
  { seed: '83',  w: 800, h: 600 },
  { seed: '91',  w: 800, h: 600 },
  { seed: '102', w: 800, h: 600 },
  { seed: '110', w: 800, h: 600 },
  { seed: '119', w: 800, h: 600 },
  { seed: '128', w: 800, h: 600 },
  { seed: '137', w: 800, h: 600 },
  { seed: '142', w: 800, h: 600 },
  { seed: '153', w: 800, h: 600 },
  { seed: '161', w: 800, h: 600 },
  { seed: '174', w: 800, h: 600 },
  { seed: '180', w: 800, h: 600 },
  { seed: '193', w: 800, h: 600 },
  { seed: '204', w: 800, h: 600 },
  { seed: '215', w: 800, h: 600 },
  { seed: '226', w: 800, h: 600 },
  { seed: '237', w: 800, h: 600 },
  { seed: '248', w: 800, h: 600 },
]

// Mosaic layout — 6-column grid, dense auto-flow fills gaps
const MOSAIC = [
  { col: 2, row: 2, p: 0  },
  { col: 1, row: 1, p: 1  },
  { col: 1, row: 2, p: 2  },
  { col: 1, row: 1, p: 3  },
  { col: 1, row: 1, p: 4  },
  { col: 1, row: 1, p: 5  },
  { col: 2, row: 1, p: 6  },
  { col: 1, row: 1, p: 7  },
  { col: 1, row: 2, p: 8  },
  { col: 2, row: 2, p: 9  },
  { col: 1, row: 1, p: 10 },
  { col: 1, row: 1, p: 11 },
  { col: 2, row: 1, p: 12 },
  { col: 1, row: 1, p: 13 },
  { col: 1, row: 2, p: 14 },
  { col: 1, row: 1, p: 15 },
  { col: 1, row: 1, p: 16 },
  { col: 2, row: 2, p: 17 },
  { col: 1, row: 1, p: 18 },
  { col: 1, row: 1, p: 19 },
  { col: 1, row: 1, p: 20 },
  { col: 2, row: 1, p: 21 },
  { col: 1, row: 1, p: 22 },
  { col: 1, row: 2, p: 23 },
  { col: 1, row: 1, p: 24 },
  { col: 1, row: 1, p: 25 },
  { col: 2, row: 1, p: 26 },
  { col: 1, row: 1, p: 27 },
]

export default function SectionAbundance() {
  const ref = useRef(null)
  const gridRef = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-15%' })
  const gridInView = useInView(gridRef, { once: true, margin: '-10%' })

  return (
    <section className="section" ref={ref} style={{ background: 'var(--washi)', overflow: 'hidden' }}>
      <div className="container">
        <motion.div
          style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '4rem' }}
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 1 }}
        >
          <div className="hanko">五</div>
          <span className="section-num">Abundance Creates New Worlds</span>
          <div className="vertical-text" style={{ marginLeft: 'auto' }}>豊かさ</div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, delay: 0.2 }}
          style={{ marginBottom: '4rem' }}
        >
          <p className="font-body" style={{ fontSize: '1.45rem', lineHeight: 2, marginBottom: '1.5rem' }}>
            Photos became expression. Then identity. Then business.
          </p>
          <p className="font-body" style={{ fontSize: '1.45rem', lineHeight: 2, color: 'var(--aged)', marginBottom: '1.5rem' }}>
            The creator economy was born.
          </p>
          <p className="font-body" style={{ fontSize: '1.45rem', lineHeight: 2, fontStyle: 'italic', color: 'var(--aged)' }}>
            Even the most imaginative photographer of the film era could not have foretold Instagram.
          </p>
        </motion.div>
      </div>

      {/* Photo mosaic */}
      <div ref={gridRef} style={{ padding: '0 3rem', marginBottom: '5rem' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto 1.5rem' }}>
          <span className="font-mono" style={{ fontSize: '0.75rem', letterSpacing: '0.18em', color: 'var(--aged)' }}>
            THE CREATOR ECONOMY · EVERY SQUARE A STORY
          </span>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(6, 1fr)',
            gridAutoRows: '140px',
            gridAutoFlow: 'row dense',
            gap: '5px',
            maxWidth: '1200px',
            margin: '0 auto',
          }}
        >
          {MOSAIC.map((tile, i) => {
            const photo = PHOTOS[tile.p % PHOTOS.length]
            const imgUrl = `https://picsum.photos/seed/${photo.seed}/${photo.w}/${photo.h}`
            const delay = (i % 6) * 0.05 + Math.floor(i / 6) * 0.065

            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={gridInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.55, delay, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ scale: 1.025, zIndex: 2, transition: { duration: 0.2 } }}
                style={{
                  gridColumn: `span ${tile.col}`,
                  gridRow: `span ${tile.row}`,
                  overflow: 'hidden',
                  position: 'relative',
                }}
              >
                <img
                  src={imgUrl}
                  alt=""
                  loading="lazy"
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    display: 'block',
                    filter: 'saturate(0.88) brightness(0.96)',
                  }}
                />
                {/* Subtle washi paper overlay — ties photos into page palette */}
                <div
                  style={{
                    position: 'absolute',
                    inset: 0,
                    background: 'rgba(245,240,232,0.07)',
                    mixBlendMode: 'multiply',
                    pointerEvents: 'none',
                  }}
                />
              </motion.div>
            )
          })}
        </div>
      </div>

      <div className="container">
        <motion.div
          className="lesson-callout"
          initial={{ opacity: 0, x: -20 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 1, delay: 0.8 }}
        >
          When something is abundant, it becomes an ingredient. This creates space for aggregators, curators, and alchemists.
        </motion.div>
      </div>
    </section>
  )
}
