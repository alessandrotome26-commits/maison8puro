'use client'

import { useEffect, useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { fadeUp, staggerContainer } from '@/lib/animations'

const TESTIMONIALS = [
  { name: 'Giulia Ferretti', role: 'Titolare', city: 'Milano', quote: 'I capelli delle mie clienti non erano mai stati così sani. Maison8Puro è diventato il prodotto di punta del mio salone.', stars: 5 },
  { name: 'Marco Ricci', role: 'Hair Stylist', city: 'Roma', quote: 'Finalmente una linea professionale che mantiene ciò che promette: ingredienti puri, risultati straordinari.', stars: 5 },
  { name: 'Sara Conti', role: 'Colorista', city: 'Firenze', quote: 'La Linea Rigenerante ha trasformato il mio approccio al trattamento post-colore. Zero compromessi sulla qualità.', stars: 5 },
  { name: 'Luca Bianchi', role: 'Direttore', city: 'Torino', quote: 'Le clienti vengono specificatamente per i prodotti Maison8Puro. È diventato un elemento di fidelizzazione.', stars: 5 },
]

export function Testimonials() {
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)
  const sectionRef = useRef(null)
  const inView = useInView(sectionRef, { once: true, amount: 0.15 })

  useEffect(() => {
    if (paused) return
    const id = setInterval(() => {
      setActive((prev) => (prev + 1) % TESTIMONIALS.length)
    }, 4000)
    return () => clearInterval(id)
  }, [paused])

  const visible = [
    TESTIMONIALS[active % TESTIMONIALS.length],
    TESTIMONIALS[(active + 1) % TESTIMONIALS.length],
    TESTIMONIALS[(active + 2) % TESTIMONIALS.length],
  ]

  return (
    <section
      ref={sectionRef}
      style={{ background: 'linear-gradient(180deg, #F5EEE6 0%, #FAF6F0 100%)', overflow: 'hidden' }}
    >
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 py-24 md:py-28">

        {/* Header */}
        <motion.div
          className="text-center mb-14"
          variants={staggerContainer}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
        >
          <motion.p className="eyebrow mb-3" variants={fadeUp}>La Voce dei Professionisti</motion.p>
          <motion.h2
            variants={fadeUp}
            style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 'clamp(2rem, 4vw, 3.2rem)', fontWeight: 300, lineHeight: 1.1, color: '#0B2545' }}
          >
            Cosa dicono i saloni
          </motion.h2>
        </motion.div>

        {/* Cards */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-10"
          variants={staggerContainer}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          {visible.map((t, i) => (
            <motion.div
              key={`${active}-${i}`}
              variants={fadeUp}
              style={{
                background: '#FFFFFF',
                border: '1px solid rgba(11,37,69,0.07)',
                borderRadius: '2px',
                padding: '2rem',
                boxShadow: i === 0 ? '0 8px 40px rgba(11,37,69,0.08)' : '0 2px 16px rgba(11,37,69,0.05)',
                opacity: i === 0 ? 1 : i === 1 ? 0.88 : 0.7,
                transition: 'opacity 0.4s ease',
              }}
            >
              {/* Stars */}
              <div style={{ display: 'flex', gap: '3px', marginBottom: '1rem' }}>
                {Array.from({ length: t.stars }).map((_, s) => (
                  <span key={s} style={{ color: '#C9A96E', fontSize: '0.75rem' }}>★</span>
                ))}
              </div>

              {/* Quote */}
              <blockquote style={{ margin: '0 0 1.5rem' }}>
                <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: '1.1rem', fontStyle: 'italic', fontWeight: 300, lineHeight: 1.6, color: '#2A2A2A' }}>
                  "{t.quote}"
                </p>
              </blockquote>

              {/* Author */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: 'linear-gradient(135deg, #C9A96E 0%, #0B2545 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <span style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: '0.75rem', color: '#FAF6F0', fontWeight: 400 }}>
                    {t.name[0]}
                  </span>
                </div>
                <div>
                  <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '0.78rem', fontWeight: 500, color: '#0B2545', lineHeight: 1.2 }}>{t.name}</p>
                  <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '0.68rem', color: 'rgba(11,37,69,0.4)', lineHeight: 1.2 }}>{t.role} · {t.city}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Dots */}
        <motion.div
          className="flex justify-center gap-2"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ delay: 0.5 }}
        >
          {TESTIMONIALS.map((_, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              aria-label={`Vai al testimonial ${i + 1}`}
              style={{
                width: active === i ? '20px' : '6px',
                height: '6px',
                borderRadius: '3px',
                background: active === i ? '#C9A96E' : 'rgba(11,37,69,0.15)',
                border: 'none',
                cursor: 'pointer',
                transition: 'all 0.3s cubic-bezier(0.34,1.56,0.64,1)',
                padding: 0,
              }}
            />
          ))}
        </motion.div>

      </div>
    </section>
  )
}
