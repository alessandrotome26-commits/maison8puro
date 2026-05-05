'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1]

const col = (delay: number) => ({
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 1.2, delay, ease: EASE } },
})

const columns = [
  {
    letter: 'M',
    letterStyle: { color: 'rgba(241,236,226,0.15)', letterSpacing: '0.05em' },
    title: 'Maison',
    titleStyle: { letterSpacing: '0.1em', textTransform: 'uppercase' as const },
    subtitle: 'Casa e azienda.',
    body: 'Maison8Puro è la nostra casa, la nostra azienda, un luogo nel quale riflettere, ponderare, dare forma e sostanza alle idee.',
    delay: 0.2,
  },
  {
    letter: '8',
    letterStyle: { color: '#C49858', fontStyle: 'italic' as const },
    title: 'Otto',
    titleStyle: { letterSpacing: '0' },
    subtitle: 'Perfezione, fecondità, infinito.',
    body: 'Nella cultura giapponese, 八 (hachi) è il numero della prosperità e della rinascita. Coricato, diventa ∞ — il ciclo infinito del capello che si rinnova.',
    delay: 0.4,
  },
  {
    letter: 'P',
    letterStyle: { color: 'rgba(241,236,226,0.15)', letterSpacing: '0.05em' },
    title: 'Puro',
    titleStyle: { letterSpacing: '0.1em', textTransform: 'uppercase' as const },
    subtitle: 'Purezza, sincerità, eleganza.',
    body: 'Purezza degli ingredienti utilizzati, sincerità nella comunicazione, eleganza delle creazioni, bellezza e salute dei capelli.',
    delay: 0.6,
  },
]

export function EightMeaning() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.15 })

  return (
    <section
      ref={ref}
      id="filosofia"
      style={{ background: 'linear-gradient(180deg, #071830 0%, #0B2545 100%)', padding: 'clamp(80px, 14vh, 140px) clamp(24px, 6vw, 80px)' }}
    >
      <div style={{ maxWidth: '1280px', margin: '0 auto', position: 'relative', zIndex: 2 }}>

        {/* Header */}
        <motion.div
          style={{ textAlign: 'center', marginBottom: 'clamp(60px, 10vh, 100px)' }}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, ease: EASE }}
        >
          <p style={{ fontFamily: "'Fraunces', serif", fontSize: '11px', fontWeight: 500, letterSpacing: '0.3em', color: '#C49858', marginBottom: '32px', fontVariantNumeric: 'tabular-nums' }}>
            — 06 / Il nome
          </p>
          <h2 style={{ fontFamily: "'Fraunces', serif", fontWeight: 300, fontSize: 'clamp(36px, 5vw, 72px)', lineHeight: 1.05, letterSpacing: '-0.02em', color: 'rgba(241,236,226,0.92)' }}>
            Ogni parola è una{' '}
            <em style={{ fontStyle: 'italic', color: '#C49858' }}>promessa.</em>
          </h2>
        </motion.div>

        {/* Three columns */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 'clamp(32px, 4vw, 64px)', alignItems: 'start' }}>
          {columns.map(({ letter, letterStyle, title, titleStyle, subtitle, body, delay }) => (
            <motion.div
              key={title}
              style={{ textAlign: 'center' }}
              variants={col(delay)}
              initial="hidden"
              animate={inView ? 'visible' : 'hidden'}
            >
              <div style={{ fontFamily: "'Fraunces', serif", fontSize: 'clamp(48px, 6vw, 88px)', fontWeight: 300, lineHeight: 1, marginBottom: '32px', ...letterStyle }}>
                {letter}
              </div>
              <h3 style={{ fontFamily: "'Fraunces', serif", fontWeight: 400, fontSize: 'clamp(20px, 2vw, 28px)', color: 'rgba(241,236,226,0.92)', marginBottom: '12px', ...titleStyle }}>
                {title}
              </h3>
              <p style={{ fontFamily: "'Fraunces', serif", fontStyle: 'italic', fontSize: 'clamp(14px, 1.2vw, 17px)', color: '#C49858', marginBottom: '20px', lineHeight: 1.5 }}>
                {subtitle}
              </p>
              <p style={{ fontFamily: "'Inter', sans-serif", fontSize: '12px', fontWeight: 300, lineHeight: 2, color: 'rgba(241,236,226,0.5)', maxWidth: '320px', margin: '0 auto' }}>
                {body}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Bottom separator */}
        <motion.div
          style={{ marginTop: 'clamp(60px, 10vh, 100px)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '24px' }}
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 1, delay: 0.8, ease: EASE }}
        >
          <div style={{ width: '40px', height: '0.5px', background: 'rgba(196,152,88,0.3)' }} />
          <span style={{ fontFamily: "'Fraunces', serif", fontStyle: 'italic', fontSize: '13px', color: 'rgba(241,236,226,0.4)', letterSpacing: '0.1em' }}>
            Maison · 8 · Puro
          </span>
          <div style={{ width: '40px', height: '0.5px', background: 'rgba(196,152,88,0.3)' }} />
        </motion.div>

      </div>
    </section>
  )
}
